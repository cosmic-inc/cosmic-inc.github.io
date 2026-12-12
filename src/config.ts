/**
 * Central runtime configuration for the COSMIC storefront.
 *
 * CATALOG_URL defaults to `./data/apps.json` (served from `public/data/apps.json`)
 * and can be overridden with `VITE_CATALOG_URL` or updated directly by the
 * Private Developer Portal via the GitHub API.
 */
export const CATALOG_URL: string =
  import.meta.env.VITE_CATALOG_URL || './data/apps.json';

export const GITHUB_ORG_URL = 'https://github.com/cosmic-inc';

export const BRAND_NAME = 'COSMIC';
