import { describe, expect, it } from 'vitest';
import { createCatalog, filterBlogs } from './catalog';
import { discoverBlogs } from './discovery';
import sample from './content/day-01/client-server-architecture/metadata.json';
import type { BlogModule } from '../../types/blog';

const load = async (): Promise<BlogModule> => ({ default: () => null });
const catalog = () => createCatalog({
  './content/day-02/state/metadata.json': { ...sample, slug: 'react-state', title: 'React state', category: 'React', day: 2 },
  './content/day-01/http/metadata.json': sample,
}, {
  './content/day-02/state/index.ts': load,
  './content/day-01/http/index.ts': load,
});

describe('folder-based tutorial discovery', () => {
  it('discovers and sorts independent folders without importing their components', () => {
    const blogs = catalog();
    expect(blogs.map((blog) => blog.slug)).toEqual(['client-server-architecture', 'react-state']);
    expect(blogs[1]?.load).toBe(load);
  });

  it('supports all 57 independent syllabus-day contributions', () => {
    const contributions = Array.from({ length: 57 }, (_, index) => {
      const day = index + 1;
      return {
        path: `./content/day-${day}/concept-${day}`,
        metadata: { ...sample, day, slug: `concept-${day}` },
      };
    }).reverse();
    const blogs = createCatalog(
      Object.fromEntries(contributions.map((item) => [`${item.path}/metadata.json`, item.metadata])),
      Object.fromEntries(contributions.map((item) => [`${item.path}/index.ts`, load])),
    );
    expect(blogs).toHaveLength(57);
    expect(blogs.map((blog) => blog.day)).toEqual(Array.from({ length: 57 }, (_, index) => index + 1));
    expect(filterBlogs(blogs, { day: 57 }).map((blog) => blog.slug)).toEqual(['concept-57']);
  });

  it('rejects duplicate slugs, missing files, invalid days, and duplicate section anchors', () => {
    expect(() => createCatalog({ 'a/metadata.json': sample, 'b/metadata.json': sample }, {
      'a/index.ts': load, 'b/index.ts': load,
    })).toThrow('Duplicate tutorial slug');
    expect(() => createCatalog({ 'a/metadata.json': sample }, {})).toThrow('Missing index.ts');
    expect(() => createCatalog({}, { 'a/index.ts': load })).toThrow('Missing metadata.json');
    expect(() => createCatalog({ 'a/metadata.json': { ...sample, day: 58 } }, { 'a/index.ts': load })).toThrow('Invalid tutorial metadata');
    expect(() => createCatalog({
      'a/metadata.json': { ...sample, toc: [{ id: 'same', label: 'One' }, { id: 'same', label: 'Two' }] },
    }, { 'a/index.ts': load })).toThrow('IDs must be unique');
  });

  it('combines case-insensitive search with exact category and day filters', () => {
    expect(filterBlogs(catalog(), { q: '  HTTP  ', category: 'React', day: 2 }).map((blog) => blog.slug)).toEqual(['react-state']);
    expect(filterBlogs(catalog(), { q: 'not-present' })).toEqual([]);
    expect(filterBlogs(catalog(), { category: 'React', day: 1 })).toEqual([]);
  });

  it('discovers the real sample through Vite globs and can lazy-load its exports', async () => {
    const blogs = discoverBlogs();
    const sampleBlog = blogs.find((blog) => blog.slug === sample.slug);
    expect(sampleBlog?.title).toBe(sample.title);
    const module = await sampleBlog?.load();
    expect(typeof module?.default).toBe('function');
    expect(typeof module?.Demo).toBe('function');
  });
});
