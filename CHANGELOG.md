# Changelog

## [0.4.0] - 2026-12-28

### Changed

- **Breaking for copied Dependabot configurations:** Replace `eslint-tooling` with `routine-tooling`, narrow `@eslint/*` to `@eslint/js`, and group eligible Prettier and selected parser version updates. Review open Dependabot proposals during issue triage and before release preparation ([#63](https://github.com/jamesreimer/html-skeleton/pull/63)).

## [0.3.1] - 2026-12-28

### Changed

- Update Marked to 18.4.4 for repository link validation and Prettier to 3.10.3 for formatting checks ([`336e394`](https://github.com/jamesreimer/html-skeleton/commit/336e394fde265a9078513bbdb6af071f61b9fb9d), [#51](https://github.com/jamesreimer/html-skeleton/pull/51), [`f8e6897`](https://github.com/jamesreimer/html-skeleton/commit/f8e6897065c29bea04489967e5165b16b050ebac), [#52](https://github.com/jamesreimer/html-skeleton/pull/52)).

### Fixed

- Resolve [GHSA-2xrw-5p2q-h55j](https://github.com/nodeca/js-yaml/security/advisories/GHSA-2xrw-5p2q-h55j) in Stylelint configuration discovery by updating Cosmiconfig’s locked js-yaml to 4.3.3 ([`05560dd`](https://github.com/jamesreimer/html-skeleton/commit/05560dd1fc5243fccedab62a17d13c36c96cf004), [#60](https://github.com/jamesreimer/html-skeleton/pull/60)).

## [0.3.0] - 2026-12-27

### Changed

- Check materially affected instructions during contribution and applicable review. Verify that the full repository source and curated site-only ZIP supply their promised contents during exact-commit release qualification ([`f6c3607`](https://github.com/jamesreimer/html-skeleton/commit/f6c36079f4eb0d2f36fbd2e5fe94e8ce92200652), [#58](https://github.com/jamesreimer/html-skeleton/pull/58)).

### Fixed

- Document how to make a supported `python3` executable available on PATH for repository validation, including on Windows ([`f6c3607`](https://github.com/jamesreimer/html-skeleton/commit/f6c36079f4eb0d2f36fbd2e5fe94e8ce92200652), [#58](https://github.com/jamesreimer/html-skeleton/pull/58)).
- Restore the validation, latest release, and license badges and document how to verify their targets when adapting the full template ([`f6c3607`](https://github.com/jamesreimer/html-skeleton/commit/f6c36079f4eb0d2f36fbd2e5fe94e8ce92200652), [#58](https://github.com/jamesreimer/html-skeleton/pull/58)).

## [0.2.1] - 2026-12-27

_The corrected [GHSA-c6wh-w8c3-cv3g](https://github.com/advisories/GHSA-c6wh-w8c3-cv3g) affected range excludes the unchanged `glob@13.0.7`._

### Changed

- Update the ESLint globals dataset to 17.15.0 ([#50](https://github.com/jamesreimer/html-skeleton/pull/50)).

### Fixed

- Resolve [GHSA-wp8c-jm64-5g84](https://github.com/advisories/GHSA-wp8c-jm64-5g84) in repository validation by refreshing the locked parser dependencies to use `parse5@8.1.1` ([#54](https://github.com/jamesreimer/html-skeleton/pull/54)).
- Resolve the six Domutils advisories in repository validation by updating to `domutils@4.1.0` ([#56](https://github.com/jamesreimer/html-skeleton/pull/56)).
- Resolve [GHSA-67xj-gfww-g738](https://github.com/advisories/GHSA-67xj-gfww-g738) in repository validation by updating to `postcss-selector-parser@7.1.8` ([#56](https://github.com/jamesreimer/html-skeleton/pull/56)).

## [0.2.0] - 2026-12-21

### Changed

- **Breaking:** Require Node.js `>=24.22.1 <25`, Python 3.12 or later, and pre-commit 4.7.0 for repository development. Refresh the local tooling environment and resolve stricter JavaScript diagnostics ([`65108bd`](https://github.com/jamesreimer/html-skeleton/commit/65108bd236302e6a288c73af605b7d72353b6048), [#27](https://github.com/jamesreimer/html-skeleton/pull/27), [#46](https://github.com/jamesreimer/html-skeleton/pull/46)).
- **Breaking:** Keep indexed website HTML, CSS, and manifests under `site/` with lowercase `.html`, `.css`, and `.webmanifest` extensions. Rename `.htm` and mixed-case extensions and stage the moves ([#12](https://github.com/jamesreimer/html-skeleton/pull/12), [`a71d365`](https://github.com/jamesreimer/html-skeleton/commit/a71d36507f63f8a08d5d0032d11ab434f8fba467), [#19](https://github.com/jamesreimer/html-skeleton/pull/19)).
- **Breaking:** Enforce lexical and physical link-target containment at the checkout and site roots. Move outside-resolving targets inside the applicable root or validate them separately ([`9889198`](https://github.com/jamesreimer/html-skeleton/commit/9889198b29e8f3d7337a2269ebbb9b4b517eeadd), [#46](https://github.com/jamesreimer/html-skeleton/pull/46)).
- Drive distribution and its tests from one payload declaration. Allow consumers to remove optional website files and empty asset directories with their references ([`13717b7`](https://github.com/jamesreimer/html-skeleton/commit/13717b7aea11124d10bf0530ee76f8d26c72dd4f), [#17](https://github.com/jamesreimer/html-skeleton/pull/17)).
- Update repository HTML validation to HTML Validate 11.17.0 and unify Markdown authoring on the root-locked tooling. The release uses Marked 18.4.1 and Prettier 3.10.2 ([#20](https://github.com/jamesreimer/html-skeleton/pull/20), [#27](https://github.com/jamesreimer/html-skeleton/pull/27), [#46](https://github.com/jamesreimer/html-skeleton/pull/46)).
- Run scoped Dependabot checks weekly and keep security and major updates separate ([`47dace5`](https://github.com/jamesreimer/html-skeleton/commit/47dace54dbca6c147745ee1a8f5651ca73810d85), [#39](https://github.com/jamesreimer/html-skeleton/pull/39)).
- Define the pre-1.0 versioning policy and select the earliest feasible UTC date at changelog finalization, with explicit recovery authorization if publication must finish on a different UTC day after the tag is pushed ([#47](https://github.com/jamesreimer/html-skeleton/pull/47), [#49](https://github.com/jamesreimer/html-skeleton/pull/49)).

### Added

- Retain Common Changelog history, contribution-time summaries, and curated ZIP release verification. Reset inherited history when starting an independently versioned consumer ([`c93e8ec`](https://github.com/jamesreimer/html-skeleton/commit/c93e8ec6ce7c50743bc3a359a37c1d400b63b1c7), [#24](https://github.com/jamesreimer/html-skeleton/pull/24)).

### Removed

- Remove unused Ruff and TOML validation machinery while retaining Python for the repository runner and preview ([`65108bd`](https://github.com/jamesreimer/html-skeleton/commit/65108bd236302e6a288c73af605b7d72353b6048), [#27](https://github.com/jamesreimer/html-skeleton/pull/27)).

### Fixed

- Validate CSS references consistently from every stylesheet, including stylesheets linked only from secondary pages ([`734a354`](https://github.com/jamesreimer/html-skeleton/commit/734a354b923f28dda52abe1c88074dcfcd21d5c8), [#14](https://github.com/jamesreimer/html-skeleton/pull/14)).
- Apply supported security fixes in repository validation tooling, including Undici and fast-uri updates. Keep the outstanding Linkinator-path and KaTeX advisories tracked under [#25](https://github.com/jamesreimer/html-skeleton/issues/25) ([#27](https://github.com/jamesreimer/html-skeleton/pull/27), [#28](https://github.com/jamesreimer/html-skeleton/pull/28), [#45](https://github.com/jamesreimer/html-skeleton/pull/45), [#46](https://github.com/jamesreimer/html-skeleton/pull/46)).

## [0.1.0] - 2026-09-24

_Retrospective backfill of the first official release from retained release notes, annotated tag, canonical history, and merged PR evidence._

### Added

- Add a framework-free HTML5, CSS, and JavaScript foundation, complete repository validation, and a deterministic curated website ZIP ([`17f2e2b`](https://github.com/jamesreimer/html-skeleton/commit/17f2e2b5992fb2088b6ecdd2f705b7fb5a8650e2), [#2](https://github.com/jamesreimer/html-skeleton/pull/2))
- Document HTML Skeleton contribution, maintenance, security, and independent consumer ownership ([`f365bed`](https://github.com/jamesreimer/html-skeleton/commit/f365beda2ecb6d9e1e917e2522e07a6731fbe977), [#3](https://github.com/jamesreimer/html-skeleton/pull/3))
- Align repository tooling with Node `^22.22.0 || >=24.8.0` and clarify validation-runner setup ([`562d1af`](https://github.com/jamesreimer/html-skeleton/commit/562d1af242672266a1ee44cb76220451e2192268), [#6](https://github.com/jamesreimer/html-skeleton/pull/6))
- Require deliberate repository selection and verification before ruleset operations ([`bf3da2d`](https://github.com/jamesreimer/html-skeleton/commit/bf3da2dd2fec116d75d5c78033b5ba90f1914ec5), [#7](https://github.com/jamesreimer/html-skeleton/pull/7))
- Establish `site/` as the directly servable source root, keeping tooling outside it and the curated ZIP free of a `site/` wrapper ([`cebbd7f`](https://github.com/jamesreimer/html-skeleton/commit/cebbd7f36def77f74c1a8bc5bf3334c78308ad30), [#9](https://github.com/jamesreimer/html-skeleton/pull/9))
- Document authorized release publication and local distribution assembly without implying automatic publication ([`297693e`](https://github.com/jamesreimer/html-skeleton/commit/297693e6c53c317dafe6b049558418d7c0848737), [#11](https://github.com/jamesreimer/html-skeleton/pull/11))

[0.4.0]: https://github.com/jamesreimer/html-skeleton/releases/tag/v0.4.0
[0.3.1]: https://github.com/jamesreimer/html-skeleton/releases/tag/v0.3.1
[0.3.0]: https://github.com/jamesreimer/html-skeleton/releases/tag/v0.3.0
[0.2.1]: https://github.com/jamesreimer/html-skeleton/releases/tag/v0.2.1
[0.2.0]: https://github.com/jamesreimer/html-skeleton/releases/tag/v0.2.0
[0.1.0]: https://github.com/jamesreimer/html-skeleton/releases/tag/v0.1.0
