# HTML Skeleton

[![Repository validation](https://github.com/jamesreimer/html-skeleton/actions/workflows/validate.yml/badge.svg?branch=main)](https://github.com/jamesreimer/html-skeleton/actions/workflows/validate.yml?query=branch%3Amain)
[![Latest release](https://img.shields.io/github/v/release/jamesreimer/html-skeleton)](https://github.com/jamesreimer/html-skeleton/releases/latest)
[![License: CC0](https://img.shields.io/badge/license-CC0-blue)](LICENSE)

HTML Skeleton is a minimal HTML5, plain CSS, and vanilla JavaScript starting point
for framework-free websites. Serve `site/` directly: no framework,
application runtime, bundler, or build step is required.

HTML Skeleton is a minimal starter, not a finished theme or component library.
Release automation, deployment, and npm scaffolding are outside its scope.

## Use the skeleton

Choose **Use this template** on
[HTML Skeleton](https://github.com/jamesreimer/html-skeleton) to create a new
repository with the website sources, validation, CI, documentation, and contributor
guidance, including the `site/` source layout. Replace the site placeholders and
adapt repository guidance to your project. Template creation uses the current
default branch, which may include changes after the latest release. Record the
source commit SHA and follow the [consumer identity guidance](docs/usage.md#start-from-github-template).
**Generated consumer repositories do not automatically track upstream changes.**
Consumers own their copies and choose which later changes to adopt.

Tagged releases may attach a curated `html-skeleton-vX.Y.Z.zip` containing only
the website foundation through the documented [release process](MAINTAINING.md).
GitHub's automatically generated source archives contain the full repository and
are different. The repository has no automatic release-publishing workflow;
`npm run build:distribution` builds the local artifact without publishing it.

See [usage](docs/usage.md) for customization, template versus ZIP consumption,
static-server preview, and the 404 page's hosting assumptions.

## Repository structure

The root holds project tooling, governance, documentation, and tests. `site/`
is the canonical browser-facing source; `dist/` is generated output only.
Serve `site/`, not the repository root, so repository-only files stay outside
the website document root. Preview without a build or Node:

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory site
```

- `site/index.html`, `site/404.html`: sparse semantic pages.
- `site/favicon.svg`, `site/robots.txt`, `site/site.webmanifest`: site metadata and primitives.
- `site/assets/css/`: reset, base styles, layout, components, and utilities.
- `site/assets/js/main.js`: optional, currently comment-only entry point.
- `site/assets/images/`, `site/assets/fonts/`, `site/assets/icons/`: empty asset locations.
- `docs/`: [architecture](docs/architecture.md), [accessibility](docs/accessibility.md),
  and [usage](docs/usage.md).
- `scripts/`, `tools/`, `tests/`: repository validation and distribution tooling.
- `.github/workflows/validate.yml`: CI using the canonical validation command.

## Run checks

Repository tooling requires Node.js `>=24.22.1 <25` (including npm), enforced
by `.npmrc` with `engine-strict=true`. CI uses Node 24.22.1 and Python 3.12.
Use Python 3.12 or later for repository development tooling. Markdown checks
use the same root npm installation and shell Node as the other validators.

This narrows the previous Node 22/24 tooling range to patched Node 24 releases.
Use Node 24.22.1 to reproduce CI; later Node 24 patches are accepted for developer
copies but are not an exhaustive test matrix. Reassess the minimum and CI pin as
security updates arrive. The browser-native website requires neither Node nor
a bundler, including when consumed from the ZIP.

From the repository root on Linux or macOS, create and activate a virtual
environment with a supported Python. This example uses Python 3.12:

```sh
npm ci --ignore-scripts
python3.12 -m venv .venv
. .venv/bin/activate
python3 --version
python3 -m pip install -r requirements-dev.txt
npm run validate
```

The static-server regression looks up `python3` on PATH independently of the
pre-commit runner. Verify that `python3 --version` reports 3.12 or later in the
shell where you run validation. If you use a newer Python, use its interpreter
when creating the virtual environment.

On Windows, run `npm ci --ignore-scripts`, create the environment with
`py -3.12 -m venv .venv`, and run
`.venv\Scripts\python.exe -m pip install -r requirements-dev.txt`. The full
suite still needs an executable named `python3` on PATH. Use `where.exe python3`
and `python3 --version` to verify it resolves to Python 3.12 or later before
running `npm run validate`. The `py` launcher and the venv's `python.exe` do not
by themselves provide the `python3` command. Hosted validation runs on Ubuntu.

Stage intended new files before validation so inherited Git-based checks see
them. Setup installs pre-commit 4.7.0 from `requirements-dev.txt`. The launcher
prefers the local virtual environment's
runner, falling back to `pre-commit` on PATH without checking an exact version.
The pre-commit configuration enforces a minimum of 4.7.0; use the pinned version
for reproducibility. If no runner is available, validation fails with setup guidance.
Initial setup needs network access; link checking is offline. Review any automatic
fixes and rerun.

`npm run validate` is the complete local and CI contract: inherited repository
checks, formatting, HTML, CSS, JavaScript, local links, and regression/distribution
tests. Use `npm run format` to apply source formatting. See
[CONTRIBUTING.md](CONTRIBUTING.md) for check coverage and maintenance.

## Build the minimal distribution

```sh
npm run build:distribution
```

Using the version in `package.json`, this creates `dist/html-skeleton-vX.Y.Z/`
and `dist/html-skeleton-vX.Y.Z.zip`. The [payload declaration](scripts/distribution-payload.json)
selects required files, optional files that remain present, and retained empty
asset directories from `site/`. It excludes governance, CI, tooling, documentation,
dependencies, and `.gitkeep` placeholders. Root-level `dist/` is
ignored by Git and stays outside `site/`. The ZIP retains its
`html-skeleton-vX.Y.Z/` wrapper with website files directly inside it, without a
`site/` wrapper. Minimal ZIP consumers receive only that website root.
See [architecture](docs/architecture.md#tooling-boundary) for ownership and extension.

## Provenance and contribution

Derived from [repo-template](https://github.com/jamesreimer/repo-template), HTML
Skeleton owns its adapted baseline and retains the inherited [CC0 license](LICENSE).
[Common Changelog](https://common-changelog.org/) governs changelog format only;
no other external standards are adopted. Applicable inherited checks and workflow
rules remain in effect. See [CHANGELOG.md](CHANGELOG.md) for notable release history.

Use a focused branch and pull request; see [CONTRIBUTING.md](CONTRIBUTING.md) and
[AGENTS.md](AGENTS.md). Release publication follows [MAINTAINING.md](MAINTAINING.md)
and requires separate authorization. See [SECURITY.md](SECURITY.md) for vulnerability
reporting and [ruleset guidance](rulesets/README.md) for default-branch protection.
