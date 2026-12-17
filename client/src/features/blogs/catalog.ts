import { blogMetadataSchema, type BlogEntry, type BlogFilters, type BlogModule } from '../../types/blog';

export function createCatalog(
  metadata: Record<string, unknown>,
  modules: Record<string, () => Promise<BlogModule>>,
): BlogEntry[] {
  const slugs = new Set<string>();
  const entries = Object.entries(metadata).map(([path, value]) => {
    const result = blogMetadataSchema.safeParse(value);
    if (!result.success) throw new Error(`Invalid tutorial metadata at ${path}: ${result.error.message}`);
    const blog = result.data;
    if (slugs.has(blog.slug)) throw new Error(`Duplicate tutorial slug: ${blog.slug}`);
    slugs.add(blog.slug);
    const modulePath = path.replace(/metadata\.json$/, 'index.ts');
    const load = modules[modulePath];
    if (!load) throw new Error(`Missing index.ts for ${path}`);
    return { ...blog, load };
  });
  for (const path of Object.keys(modules)) {
    if (!(path.replace(/index\.ts$/, 'metadata.json') in metadata)) {
      throw new Error(`Missing metadata.json for ${path}`);
    }
  }
  return entries.sort((a, b) => a.day - b.day || a.title.localeCompare(b.title));
}

export function filterBlogs(blogs: BlogEntry[], filters: BlogFilters): BlogEntry[] {
  const query = filters.q?.trim().toLowerCase();
  return blogs.filter((blog) =>
    (!query || [blog.title, blog.description, blog.category, ...blog.tags, blog.author.name]
      .join(' ').toLowerCase().includes(query)) &&
    (!filters.category || blog.category === filters.category) &&
    (filters.day === undefined || blog.day === filters.day),
  );
}
