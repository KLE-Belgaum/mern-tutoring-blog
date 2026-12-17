import { mkdir, copyFile, rm } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { readdir } from 'node:fs/promises';
import { readCatalog } from '../modules/blogs/blog.service.ts';

const source = resolve(process.env.BLOG_CONTENT_DIR ?? '../client/src/features/blogs/content');
const target = resolve(import.meta.dirname, '..', 'content');
if (source === target || source.startsWith(`${target}\\`) || source.startsWith(`${target}/`)) {
  throw new Error('BLOG_CONTENT_DIR must not point into the generated content directory');
}
const catalog = await readCatalog(source);
await rm(target, { recursive: true, force: true });
// A manifest-free copy preserves each contribution's own metadata path.
async function copyMetadata(from: string, to: string) {
  await mkdir(to, { recursive: true });
  for (const entry of await readdir(from, { withFileTypes: true })) {
    if (entry.isDirectory()) await copyMetadata(join(from, entry.name), join(to, entry.name));
    else if (entry.isFile() && entry.name === 'metadata.json') {
      await copyFile(join(from, entry.name), join(to, entry.name));
    }
  }
}
await copyMetadata(source, target);
console.info(`Packaged ${catalog.length} tutorial(s) into dist/content`);
