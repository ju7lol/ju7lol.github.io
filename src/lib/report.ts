let reported = false;

/** Prints pending identity fields once per build / dev session so placeholders are never forgotten. */
export function reportMissingIdentity(missing: string[]) {
  if (reported || missing.length === 0) return;
  reported = true;
  console.warn(
    `\n[portfolio] Identity placeholders pending in src/data/site.ts: ${missing.join(', ')}.\n` +
      '            Empty fields are hidden in production; canonical/OG URLs and the sitemap need `url`.\n',
  );
}
