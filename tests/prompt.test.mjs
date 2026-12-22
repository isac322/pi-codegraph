import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdir, mkdtemp, realpath, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import {
  discoverAndLoadExtensions,
  ExtensionRunner,
} from "@earendil-works/pi-coding-agent";
import { gitIdentity } from "../dist/lib/codegraph.js";
import { buildCodeGraphPrompt } from "../dist/lib/prompt.js";

const extensionPath = fileURLToPath(
  new URL("../dist/extensions/pi.js", import.meta.url),
);
const guidancePattern = /CodeGraph structural tools are available/g;

function setEnv(t, values) {
  for (const [name, value] of Object.entries(values)) {
    const previous = process.env[name];
    process.env[name] = value;
    t.after(() => {
      if (previous === undefined) delete process.env[name];
      else process.env[name] = previous;
    });
  }
}

async function piFixture(t, env = {}) {
  const root = await realpath(
    await mkdtemp(path.join(os.tmpdir(), "pi-codegraph-prompt-")),
  );
  t.after(() => rm(root, { recursive: true, force: true }));
  const project = path.join(root, "project");
  await mkdir(path.join(project, ".codegraph"), { recursive: true });
  execFileSync("git", ["init", "--quiet", project]);
  await writeFile(path.join(project, ".codegraph", "codegraph.db"), "");
  const identity = await gitIdentity(project);
  const recordSync = (lastSyncAt) =>
    writeFile(
      path.join(project, ".codegraph", ".pi-codegraph.json"),
      JSON.stringify({ ...identity, lastSyncAt }),
    );
  await recordSync(1_000);
  setEnv(t, {
    PI_CODEGRAPH_CONFIG: path.join(root, "config.json"),
    PI_CODEGRAPH_EXCLUDED_ROOTS: "",
    PI_CODEGRAPH_PROMPT_INJECTION: "true",
    ...(typeof env === "function" ? env(project) : env),
  });
  const loaded = await discoverAndLoadExtensions(
    [extensionPath],
    project,
    path.join(root, "agent"),
  );
  assert.deepEqual(loaded.errors, []);
  const runner = new ExtensionRunner(
    loaded.extensions,
    loaded.runtime,
    project,
    {},
    {},
  );
  const [handler] = loaded.extensions[0].handlers.get("before_agent_start");
  const start = async (options = {}) => {
    const { systemPromptOptions } = await runner.emitBeforeAgentStart(
      { messageType: "user", prompt: "hello" },
      { cwd: project, ...options },
    );
    return systemPromptOptions;
  };
  return { handler, project, recordSync, start };
}

test("keeps guidance identical when only the sync time changes", () => {
  for (const runtime of ["pi", "omp"]) {
    const prompt = (status = {}) =>
      buildCodeGraphPrompt({
        runtime,
        cwd: "/workspace",
        status: {
          state: "ready",
          sourcePath: "/workspace",
          indexPath: "/index",
          lastSyncAt: null,
          identityMatches: true,
          ...status,
        },
      });
    assert.equal(prompt({ lastSyncAt: 1_000 }), prompt());
    assert.equal(prompt({ lastSyncAt: 2_000 }), prompt());
    assert.notEqual(prompt({ state: "missing" }), prompt());
    assert.notEqual(prompt({ identityMatches: false }), prompt());
  }
});

test("adds a stable Pi prompt section without forcing the whole prompt", async (t) => {
  const { recordSync, start } = await piFixture(t);
  const first = await start({ sections: { other: "kept" } });
  assert.equal(first.forceSystemPrompt, undefined);
  assert.equal(first.sections.other, "kept");
  assert.match(first.sections.codegraph, /Index state: ready/);

  await recordSync(2_000);
  const second = await start({ sections: { other: "kept" } });
  assert.equal(second.forceSystemPrompt, undefined);
  assert.deepEqual(second.sections, first.sections);
});

test("appends guidance when another source already forces the Pi prompt", async (t) => {
  const { start } = await piFixture(t);
  for (const forceSystemPrompt of ["Forced prompt", ""]) {
    const options = await start({ forceSystemPrompt });
    assert.ok(options.forceSystemPrompt.startsWith(forceSystemPrompt));
    assert.equal(options.forceSystemPrompt.match(guidancePattern)?.length, 1);
  }
});

test("returns the full prompt to Pi hosts without prompt sections", async (t) => {
  const { handler, project } = await piFixture(t);
  for (const host of [{}, { systemPromptOptions: {} }]) {
    const result = await handler(
      { type: "before_agent_start", systemPrompt: "Base prompt", ...host },
      { cwd: project },
    );
    assert.ok(result.systemPrompt.startsWith("Base prompt\n\n"));
    assert.equal(result.systemPrompt.match(guidancePattern)?.length, 1);
  }
});

test("injects nothing into untrusted, excluded, or opted-out Pi sessions", async (t) => {
  for (const { env, trusted } of [
    { env: {}, trusted: false },
    {
      env: (project) => ({ PI_CODEGRAPH_EXCLUDED_ROOTS: project }),
      trusted: true,
    },
    { env: { PI_CODEGRAPH_PROMPT_INJECTION: "false" }, trusted: true },
  ]) {
    const { handler, project } = await piFixture(t, env);
    const sections = {};
    const result = await handler(
      {
        type: "before_agent_start",
        systemPrompt: "Base prompt",
        systemPromptOptions: { sections },
      },
      { cwd: project, isProjectTrusted: () => trusted },
    );
    assert.equal(result, undefined);
    assert.deepEqual(sections, {});
  }
});
