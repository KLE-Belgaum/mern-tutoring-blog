import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { blogMetadataSchema, type BlogMetadata, type BlogQuery } from './blog.validation.ts';
import { HttpError } from '../../utils/HttpError.ts';

export async function readCatalog(directory: string): Promise<BlogMetadata[]> {
  const blogs: BlogMetadata[] = [];
  const slugs = new Set<string>();
  async function visit(path: string) {
    const entries = await readdir(path, { withFileTypes: true });
    for (const entry of entries) {
      const location = join(path, entry.name);
      if (entry.isDirectory()) await visit(location);
      else if (entry.isFile() && entry.name === 'metadata.json') {
        const raw: unknown = JSON.parse(await readFile(location, 'utf8'));
        const result = blogMetadataSchema.safeParse(raw);
        if (!result.success) throw new Error(`Invalid tutorial metadata at ${location}: ${result.error.message}`);
        if (slugs.has(result.data.slug)) throw new Error(`Duplicate tutorial slug: ${result.data.slug}`);
        slugs.add(result.data.slug);
        blogs.push(result.data);
      }
    }
  }
  await visit(directory);
  return blogs.sort((a, b) => a.day - b.day || a.title.localeCompare(b.title));
}

export function createBlogService(directory: string) {
  return {
    async list(query: BlogQuery) {
      const blogs = await readCatalog(directory);
      const search = query.q?.toLowerCase();
      const filtered = blogs.filter((blog) =>
        (!search || [blog.title, blog.description, blog.category, ...blog.tags, blog.author.name]
          .join(' ').toLowerCase().includes(search)) &&
        (!query.category || blog.category === query.category) &&
        (query.day === undefined || blog.day === query.day),
      );
      const start = (query.page - 1) * query.limit;
      return {
        data: filtered.slice(start, start + query.limit),
        pagination: {
          page: query.page, limit: query.limit,
          total: filtered.length, totalPages: Math.ceil(filtered.length / query.limit),
        },
      };
    },
    async getBySlug(slug: string) {
      const blog = (await readCatalog(directory)).find((entry) => entry.slug === slug);
      if (!blog) throw new HttpError(404, 'Tutorial not found');
      return blog;
    },
    async categories() {
      const blogs = await readCatalog(directory);
      const counts = new Map<string, number>();
      for (const blog of blogs) counts.set(blog.category, (counts.get(blog.category) ?? 0) + 1);
      return [...counts].map(([name, count]) => ({ name, count })).sort((a, b) => a.name.localeCompare(b.name));
    },
  };
}

export type BlogService = ReturnType<typeof createBlogService>;
