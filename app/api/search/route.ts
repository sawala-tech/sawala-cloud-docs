import { publicSource } from '@/lib/source';
import { createFromSource } from 'fumadocs-core/search/server';

export const { GET } = createFromSource(publicSource, {
  // https://docs.orama.com/docs/orama-js/supported-languages
  language: 'english',
});
