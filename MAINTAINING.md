# Maintaining HTML Skeleton

This document owns release preparation and publication for `html-skeleton`.
Canonical website inputs live under `site/`; generated artifacts stay in
root-level, Git-ignored `dist/`. The curated archive contains website files
directly inside its versioned wrapper, without an additional `site/` directory.
Ordinary changes follow [CONTRIBUTING.md](CONTRIBUTING.md). The project version
in `package.json` is authoritative. Update it and its lockfile through the
contribution workflow before finalizing the release section.
Permission to contribute a change does not grant permission to publish a release.

## Release identifiers

Use versions `MAJOR.MINOR.PATCH` and matching Git tags `vMAJOR.MINOR.PATCH`, with
non-negative integer components and no leading zeroes. Review the changes since
the previous release and their impact on consuming repositories when choosing
the version.

Before 1.0, increment MINOR for incompatible changes or compatible additions,
and PATCH for compatible fixes or clarifications. Promote to `v1.0.0` through a
deliberate decision that HTML Skeleton is ready to establish a stable consumer
contract.

After 1.0, increment MAJOR for incompatible changes to the baseline's documented
behavior or requirements, MINOR for compatible additions, and PATCH for compatible
fixes or clarifications.

Explicitly document consumer incompatibilities and the migration steps they
require in the release notes.

Use the complete Git tag as the GitHub Release title, for example `v1.2.1`.
This is HTML Skeleton's release display convention; Semantic Versioning governs
version numbers, not release titles. Consumers may document a different local
title convention. The editable title does not replace the immutable tag or its
verified target.

Formal releases must use **annotated Git tags**. A GitHub Release must
refer to the corresponding tag. Once published, release tags are immutable:
do not move, replace, or delete them. Corrections requiring a different commit
need a new version and tag.

The repository has no automatic release-publishing workflow. Maintainers publish
through the authorized process below. `npm run build:distribution` builds local
artifacts only.

## Prepare the release

Before preparing a release,
[review open Dependabot PRs](CONTRIBUTING.md#reviewing-dependabot-pull-requests).
Reviewed proposals may remain open and outside the release scope.

1. Fetch the current default branch (`main`) and tags from `origin`. Confirm
   that `origin` is `jamesreimer/html-skeleton` and the working tree is clean.
2. Choose an unused version under the release rules above. Check local and
   remote tags and [GitHub Releases](https://github.com/jamesreimer/html-skeleton/releases),
   including drafts. Define the release scope and account for every change since
   the previous release against
   [retained PR summaries](CONTRIBUTING.md#changelog), including earlier summaries;
   ensure every notable change is represented and resolve missing or unclear
   interpretation using authors and retained evidence.

   Changelog entries and release notes may be drafted before the date is chosen.
   Keep any such drafts undated in PR descriptions or external preparation
   records. Use retained summaries and detailed Git, PR, and issue evidence to
   cover consumer impact and migration requirements. Complete substantive review
   and preliminary qualification using applicable PR checks and other available
   validation evidence before selecting the date.

   The section may accompany a release-bearing change if it can be finalized and
   reviewed in the same PR before merge. Complete whole-release-delta accounting
   in that PR. Earlier canonical changes may cite their commits. The current
   change cites its PR because protected `main` permits squash only. Follow the
   [durable-reference rules](CONTRIBUTING.md#changelog) and verify exact candidate
   and publication identities separately.

   Use a separate reviewed changelog-preparation PR if the substantive PR will
   merge or has already merged without the release section, or if correction is
   needed after merge. Either path can prepare several changes together and keep
   the date unset until finalization.

3. Select the intended UTC publication date immediately before finalizing the
   section in `CHANGELOG.md`. Use the earliest feasible date unless intentional
   scheduling calls for a later date. Consider expected publication authorization
   and owner availability, with time for protected merge, exact canonical
   qualification including the ZIP, and authorized publication and verification.
   For a deliberately scheduled release, finalize as close to publication as
   practicable while allowing time for those steps. The chosen version must
   agree with `package.json` and the corresponding lockfile version. Finalize
   and review the dated section through the ordinary PR workflow before
   selecting the final candidate. A prepared section does not authorize publication.

   Follow [Common Changelog](https://common-changelog.org/): release headings use
   the version without `v`, a GitHub Release link, and `YYYY-MM-DD`. The date is
   the intended UTC calendar date of GitHub Release publication. Sort releases
   newest first by semantic version; use applicable `Changed`, `Added`, `Removed`,
   and `Fixed` groups in that order, concise imperative entries with supporting
   links, and explicit breaking-change markers.

   Before merge, correct version, date, scope, and entries in that same PR with
   proportionate re-review. This includes crossing UTC midnight when the intended
   publication day changes. After merge and before pushing the tag, stop if the
   date is no longer feasible or the section needs another correction. Correct
   it through a reviewed PR and qualify the resulting canonical merged state
   before tagging. If a local tag already exists for the superseded commit,
   verify it is absent from the remote before replacing it.
   After publication, preserve the published tag and tree and use a reviewed
   successor correction; any successor release requires its own authorization.
   A pushed tag with incomplete GitHub Release publication is partial publication:
   stop and inspect under the publication procedure below, not the pre-tag path.
4. Select the intended release commit from reviewed, merged work on `main`.
   Record its full commit SHA and check it out for validation. Review the changes
   since the previous release, including documentation, dependency updates, and
   effects on consumers. Verify the changelog covers the notable whole-release
   delta and agrees with the authoritative version, scope, and intended UTC date.
   Verify other deliberately selected historical artifacts are current for this
   candidate. Confirm repository CI passes for this commit.
5. Follow the [setup instructions](README.md#run-checks), then run on the exact
   merged commit:

   ```sh
   npm run validate
   npm run build:distribution
   git diff --check
   ```

   Verify that affected public guidance and consumer instructions describe the
   exact merged state being qualified. Check that the full repository source
   and the curated site-only ZIP supply the contents promised for each path.
   Recheck claims and distribution contents whose relevant inputs changed or
   were unverified, and resolve material discrepancies before tagging.

   Require passing checks and a clean working tree. If checks fix files or a
   defect needs correction, submit the change through the contribution workflow
   and select and validate the resulting merged commit before proceeding.
6. Recheck the unused version recorded in `package.json`. Require the tag to be `v`
   followed by that exact version. Inspect the generated ZIP against the explicit
   payload rule and tests. Check both local and remote tags and existing
   [GitHub Releases](https://github.com/jamesreimer/html-skeleton/releases),
   including drafts. If the intended UTC date is no longer feasible, stop and
   follow the reviewed correction procedure in step 3 before tagging. Finalize
   release notes from the qualified changelog and detailed Git, PR, and issue evidence,
   keeping notable changes consistent and adding release-specific consumer impact
   and adoption steps. Keep the notes outside the checkout so it remains clean.

## Create and verify the tag

The commands below require Git and the GitHub CLI authenticated with release
permissions. Replace the placeholder values with the chosen tag, full validated
commit SHA, and release-notes file path. Stop if any command or verification
fails; do not proceed to publication.

```sh
tag='vMAJOR.MINOR.PATCH'
release_commit='<full validated commit SHA>'
notes_file='<path to prepared release notes>'
git fetch origin &&
  git merge-base --is-ancestor "$release_commit" origin/main
```

Require exit status zero before tagging. The ancestry check returns status 1
when the selected commit is not contained in the current `origin/main`.
A failed fetch or any other error also stops the release. Use the merged commit,
which may differ from the reviewed PR-head SHA after a squash merge.

```sh
git tag -a "$tag" "$release_commit" -m "html-skeleton $tag"
```

Verify both the tag object's type and the commit it resolves to:

```sh
test "$(git cat-file -t "refs/tags/$tag")" = tag &&
  test "$(git rev-parse "refs/tags/$tag^{commit}")" = "$release_commit"
```

Require exit status zero. The first test rejects a lightweight tag even when it
points to the correct commit; the second rejects a tag pointing to another
commit. Resolving a tag to a commit alone does not prove that it is annotated.

## Publish and verify

With release publication authorization, push only the verified tag, without
force, on the UTC date in the changelog heading. Immediately before pushing,
confirm that the date matches and that sufficient time remains to publish and
verify the Release and its curated ZIP. Wait if the scheduled UTC date is still
ahead. If the window is no longer feasible, stop and follow the reviewed
correction procedure in step 3 before pushing.

```sh
git push origin "refs/tags/$tag"
```

Before creating the GitHub Release, define and run this verification:

```sh
verify_remote_tag() {
  local_tag_object=$(git rev-parse "refs/tags/$tag") &&
    remote_tag=$(git ls-remote --exit-code origin "refs/tags/$tag") &&
    remote_commit=$(git ls-remote --exit-code origin "refs/tags/$tag^{}") &&
    test "$remote_tag" = "$(printf '%s\t%s' "$local_tag_object" "refs/tags/$tag")" &&
    test "$remote_commit" = "$(printf '%s\t%s' "$release_commit" "refs/tags/$tag^{}")"
}
verify_remote_tag
```

Require exit status zero. The comparisons require the remote tag object SHA to
match the local tag object and the remote peeled (`^{}`) SHA to match
`$release_commit`. `--exit-code` fails when a requested ref is missing, including
the peeled entry required for an annotated tag. Any failure stops publication;
investigate without overwriting a published tag.

Immediately before creating the GitHub Release, confirm that the current UTC
date matches the changelog heading. If the dates differ after the push, stop,
inspect the remote tag and Release state, and preserve the pushed tag. To
complete a still-unpublished Release on a different UTC date, obtain explicit
recovery authorization for that date. Reverify the same remote tag object and
target, confirm the Release is still unpublished, and check the current UTC date
against that authorization before completing publication. After publication,
record the actual date and use the reviewed successor correction process below.

```sh
gh release create "$tag" --repo jamesreimer/html-skeleton --verify-tag \
  --title "$tag" --notes-file "$notes_file" "dist/html-skeleton-$tag.zip"
gh release view "$tag" --repo jamesreimer/html-skeleton \
  --json url,tagName,name,isDraft,isPrerelease,publishedAt,body
verify_remote_tag
```

`--verify-tag` prevents implicit tag creation; it does not check tag type or
the intended commit, which the earlier checks establish. After publication,
confirm the release is published (not a draft or prerelease), its title follows
the naming convention above, its tag and notes
are correct, and its page, source archives, and curated distribution asset are
available. Download the attached ZIP and compare its SHA-256 with the locally
validated artifact. GitHub source archives do not replace the curated ZIP. Recheck the remote
tag object and peeled commit against the same expected SHAs. If publication
fails after the tag push, inspect the remote tag and Release state before
retrying. Preserve the pushed tag and follow the recovery procedure above if
the date changes.

Verify that the UTC calendar date of the actual release `publishedAt` matches the
changelog heading. If it differs, record the discrepancy and correct through a
reviewed successor PR. Preserve the published tag and tree; a successor release
still requires separate release authorization.
