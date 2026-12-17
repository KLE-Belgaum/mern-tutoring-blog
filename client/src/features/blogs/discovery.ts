import type { BlogModule } from '../../types/blog';
import { createCatalog } from './catalog';

const metadata = import.meta.glob('./content/**/metadata.json', { eager: true, import: 'default' });
const modules = import.meta.glob<BlogModule>('./content/**/index.ts');

// Keep validation inside the query so invalid contributions reach the error UI.
export function discoverBlogs() {
  return createCatalog(metadata, modules);
}
