import { model, Schema } from 'mongoose';

// Reserved for future editorial persistence; static tutorials never query MongoDB.
const blogSchema = new Schema({
  slug: { type: String, required: true, unique: true, trim: true },
  featured: { type: Boolean, default: false },
  editorialNote: { type: String, maxlength: 1000 },
}, { timestamps: true, collection: 'blog_editorial' });

export const BlogModel = model('BlogEditorial', blogSchema);
