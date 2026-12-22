import type { WorkspaceStatus } from "./types.js";

export function buildCodeGraphPrompt({
  runtime,
  cwd,
  status,
}: {
  runtime: "pi" | "omp";
  cwd: string;
  status: WorkspaceStatus;
}): string {
  const projectRule =
    runtime === "omp"
      ? `OMP binds omitted projectPath to the trusted session cwd "${cwd}"; pass it explicitly when querying a different trusted sibling worktree.`
      : `The extension automatically binds omitted projectPath to "${cwd}".`;
  const state =
    status.identityMatches === false ? "identity-mismatch" : status.state;
  return [
    "CodeGraph structural tools are available for this workspace.",
    `Active project: ${cwd}`,
    // Hosts cache the prompt prefix, so volatile values such as the last sync
    // time must stay out of this text.
    `Index state: ${state}`,
    projectRule,
    "Use codegraph_explore first for broad architecture and flow questions, codegraph_search for symbol locations, and codegraph_files for project structure.",
    "Use codegraph_node with file to read indexed source and see dependents; use symbol with file or line to disambiguate definitions.",
    "Use codegraph_callers and codegraph_impact before shared API changes. Use grep/read for literal text, unindexed files, or when CodeGraph is insufficient.",
  ].join("\n");
}
