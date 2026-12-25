export const appName = 'Sawala Cloud — Docs';
export const docsRoute = '/docs';
export const docsImageRoute = '/og/docs';
export const docsContentRoute = '/llms.mdx/docs';

// Products that are not sold yet. Their pages stay up at their own addresses for
// the team, but the sidebar, search and llms.txt leave them out, and they are
// marked noindex. To publish one, remove its folder name here and add it back to
// the listings under content/docs (index, products-overview, cli-and-sdk,
// agent-skills).
export const unreleasedProducts: readonly string[] = ['akuna', 'datana', 'kiosna'];

export const gitConfig = {
  user: 'sawala-tech',
  repo: 'sawala-cloud-docs',
  branch: 'main',
};
