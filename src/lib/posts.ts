import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';

const POSTS_DIR = path.join(process.cwd(), 'content/posts');

export type PostMeta = {
  slug: string;
  title: string;
  description: string;
  publishedAt: string;
  image?: string;
};

export function getPosts(): PostMeta[] {
  return fs
    .readdirSync(POSTS_DIR)
    .filter((f) => f.endsWith('.mdx'))
    .map((file) => {
      const { data } = matter(fs.readFileSync(path.join(POSTS_DIR, file), 'utf8'));
      return { slug: file.replace(/\.mdx$/, ''), ...(data as Omit<PostMeta, 'slug'>) };
    })
    .sort((a, b) => +new Date(b.publishedAt) - +new Date(a.publishedAt));
}

export function getPost(slug: string) {
  const file = path.join(POSTS_DIR, `${slug}.mdx`);
  if (!/^[a-z0-9-]+$/.test(slug) || !fs.existsSync(file)) return null;
  const { data, content } = matter(fs.readFileSync(file, 'utf8'));
  return { meta: { slug, ...(data as Omit<PostMeta, 'slug'>) }, content };
}

export function formatDate(date: string) {
  return new Date(date).toLocaleDateString('en-GB', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function formatMonth(date: string) {
  return new Date(date).toLocaleDateString('en-GB', { year: 'numeric', month: 'short' });
}
