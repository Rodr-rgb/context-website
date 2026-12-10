/**
 * Prefixes a file from /public with the site's base path. Locally the base path is empty;
 * on GitHub Pages the site lives under /<repo-name>, so image links need that in front.
 */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const asset = (path: string) => `${BASE_PATH}${path}`;
