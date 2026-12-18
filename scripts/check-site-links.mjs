import { glob, realpath } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { LinkChecker } from 'linkinator';
import { validateLocalTarget } from '../tools/requested-file-identity.mjs';
import { validatePhysicalTarget } from '../tools/physical-link-target.mjs';

const site = await realpath(
  fileURLToPath(new URL('../site/', import.meta.url)),
);
const entries = [];
for await (const entry of glob(['**/*.html', '**/*.css'], { cwd: site })) {
  try {
    await validatePhysicalTarget(site, join(site, entry));
  } catch (error) {
    throw new Error(
      `Blocked site link seed: ${JSON.stringify(entry)}. ${error.message}`,
      { cause: error },
    );
  }
  entries.push(entry);
}

let origin;
const blockedTargets = new Set();
const result = await new LinkChecker().check({
  // Explicit seeds are always crawled. Discovered links share a URL cache but
  // inherit an entry-specific crawl prefix, so a page can otherwise cache a
  // stylesheet as existence-only and suppress CSS reference checks. Seed every
  // HTML/CSS file, including unlinked pages and imported/unlinked stylesheets.
  path: ['.', ...entries],
  serverRoot: site,
  recurse: true,
  checkFragments: true,
  checkCss: true,
  timeout: 10000,
  retry: false,
  retryErrors: false,
  async linksToSkip(href) {
    const url = new URL(href);
    origin ??= url.origin;
    if (url.origin !== origin) return true;
    try {
      const target = validateLocalTarget(site, url);
      await validatePhysicalTarget(site, target);
      if (url.pathname.endsWith('/'))
        await validatePhysicalTarget(site, join(target, 'index.html'));
      return false;
    } catch {
      blockedTargets.add(url.pathname + url.search + url.hash);
      return true;
    }
  },
});
for (const link of result.links.filter((link) => link.state === 'BROKEN')) {
  console.error(`${link.url}: ${link.status}`);
}
for (const target of blockedTargets)
  console.error(`Blocked site link target: ${target}`);
process.exitCode = result.passed && !blockedTargets.size ? 0 : 1;
