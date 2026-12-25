import { docs } from 'collections/server';
import { loader } from 'fumadocs-core/source';
import { lucideIconsPlugin } from 'fumadocs-core/source/lucide-icons';
import { docsContentRoute, docsImageRoute, docsRoute, unreleasedProducts } from './shared';
import { i18n } from './i18n';

const allDocs = docs.toFumadocsSource();

// Every page, unreleased products included. Use it to serve a page by address.
// See https://fumadocs.dev/docs/headless/source-api for more info
export const source = loader({
  baseUrl: docsRoute,
  source: allDocs,
  plugins: [lucideIconsPlugin()],
  i18n,
});

export function isUnreleased(path: string): boolean {
  return unreleasedProducts.includes(path.split('/')[0]);
}

// Only what the public should find. Use it for anything that lists pages: the
// sidebar, search and the llms.txt files.
export const publicSource = loader({
  baseUrl: docsRoute,
  source: { files: allDocs.files.filter((file) => !isUnreleased(file.path)) },
  plugins: [lucideIconsPlugin()],
  i18n,
});

export function getPageImage(page: (typeof source)['$inferPage']) {
  const segments = [...page.slugs, 'image.png'];

  return {
    segments,
    url: `${docsImageRoute}/${segments.join('/')}`,
  };
}

export function getPageMarkdownUrl(page: (typeof source)['$inferPage']) {
  const segments = [...page.slugs, 'content.md'];

  return {
    segments,
    url: `${docsContentRoute}/${segments.join('/')}`,
  };
}

export async function getLLMText(page: (typeof source)['$inferPage']) {
  const processed = await page.data.getText('processed');

  return `# ${page.data.title} (${page.url})

${processed}`;
}
