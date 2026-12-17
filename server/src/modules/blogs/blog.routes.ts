import { Router } from 'express';
import { createBlogController } from './blog.controller.ts';
import type { BlogService } from './blog.service.ts';

export function createBlogRouter(service: BlogService) {
  const router = Router();
  const controller = createBlogController(service);
  router.get('/blogs', controller.list);
  router.get('/blogs/search', controller.search);
  router.get('/blogs/:slug', controller.detail);
  router.get('/categories', controller.categories);
  return router;
}
