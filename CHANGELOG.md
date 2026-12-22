# Changelog

## [0.5.3](https://github.com/isac322/pi-codegraph/compare/pi-codegraph-v0.5.2...pi-codegraph-v0.5.3) (2026-12-22)


### Bug Fixes

* keep the prompt cache stable and update CodeGraph to 1.6.7 ([#34](https://github.com/isac322/pi-codegraph/issues/34)) ([0e72b96](https://github.com/isac322/pi-codegraph/commit/0e72b9611c3d4a034504a1edcc9823cdf312f8a1))

## [0.5.2](https://github.com/isac322/pi-codegraph/compare/pi-codegraph-v0.5.1...pi-codegraph-v0.5.2) (2026-10-30)


### Bug Fixes

* harden CodeGraph lifecycle and integrations ([41299ea](https://github.com/isac322/pi-codegraph/commit/41299eae7b625bb302cebd7b1b9555274437d16c))

## [0.5.1](https://github.com/isac322/pi-codegraph/compare/pi-codegraph-v0.5.0...pi-codegraph-v0.5.1) (2026-10-29)


### Bug Fixes

* drop host-specific tool prefix assertion and update dependencies to latest ([#26](https://github.com/isac322/pi-codegraph/issues/26)) ([dd89a88](https://github.com/isac322/pi-codegraph/commit/dd89a883ecc8061d29075c834e06b4c2bcc11792))

## [0.5.0](https://github.com/isac322/pi-codegraph/compare/pi-codegraph-v0.4.0...pi-codegraph-v0.5.0) (2026-10-23)


### Features

* configurable indexing exclusions and index disk reclamation ([#24](https://github.com/isac322/pi-codegraph/issues/24)) ([67b4586](https://github.com/isac322/pi-codegraph/commit/67b4586f9ee943a864429c1b5d8f591cdac36ef4))

## [0.4.0](https://github.com/isac322/pi-codegraph/compare/pi-codegraph-v0.3.1...pi-codegraph-v0.4.0) (2026-09-14)


### Features

* update CodeGraph to 1.6.0 ([#15](https://github.com/isac322/pi-codegraph/issues/15)) ([1ec6920](https://github.com/isac322/pi-codegraph/commit/1ec69205b3d68d12b0e7c9c9ac4f3eba5b5dda1e))


### Bug Fixes

* safely repair dangling managed symlinks ([#13](https://github.com/isac322/pi-codegraph/issues/13)) ([35d640d](https://github.com/isac322/pi-codegraph/commit/35d640d0aafaf778b80ebf2038c028cdeb535be5))

## [0.3.1](https://github.com/isac322/pi-codegraph/compare/pi-codegraph-v0.3.0...pi-codegraph-v0.3.1) (2026-07-19)


### Bug Fixes

* reuse matching CodeGraph symlinks ([#8](https://github.com/isac322/pi-codegraph/issues/8)) ([1bde4c0](https://github.com/isac322/pi-codegraph/commit/1bde4c05c35c4285e1f347c9302429f86b5b331d))

## [0.3.0](https://github.com/isac322/pi-codegraph/compare/pi-codegraph-v0.2.0...pi-codegraph-v0.3.0) (2026-07-19)


### Features

* migrate runtime source to TypeScript ([bae7f04](https://github.com/isac322/pi-codegraph/commit/bae7f043d89770383a530fea8b4814c123aa4ca0))
* share one CodeGraph daemon across sessions ([#7](https://github.com/isac322/pi-codegraph/issues/7)) ([c19615c](https://github.com/isac322/pi-codegraph/commit/c19615cf1cc8adffe341f8205250bbeb33d57cfa))


### Bug Fixes

* **build:** publish compiled TypeScript distribution ([742d362](https://github.com/isac322/pi-codegraph/commit/742d3620cf0b197878e85c91d539291e9b824167))
* **deps:** update CodeGraph to 1.4.1 ([5cec769](https://github.com/isac322/pi-codegraph/commit/5cec7691edce8363e2a882262903a384c7d3b979))
* make OMP plugin startup portable ([#6](https://github.com/isac322/pi-codegraph/issues/6)) ([234fd23](https://github.com/isac322/pi-codegraph/commit/234fd23cfb07a0adbd0f7482703d2d5bfef1b91c))
