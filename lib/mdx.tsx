/**
 * MDX Processing Utilities
 * 
 * This file contains utilities for processing MDX content.
 * Optional: Implement these to add advanced MDX features.
 */

import { readFileSync } from 'fs';
import { join } from 'path';

/**
 * Parse frontmatter from markdown content
 * Frontmatter format:
 * ---
 * title: "Title"
 * description: "Desc"
 * ---
 * Content here...
 */
export interface FrontMatter {
  [key: string]: string | number | boolean;
}

export function parseFrontMatter(
  content: string
): { frontMatter: FrontMatter; body: string } {
  const frontmatterRegex = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/;
  const match = content.match(frontmatterRegex);

  if (!match) {
    return { frontMatter: {}, body: content };
  }

  const [, frontmatterString, body] = match;
  const frontMatter: FrontMatter = {};

  frontmatterString.split('\n').forEach((line) => {
    const [key, ...valueParts] = line.split(':');
    if (key && valueParts.length > 0) {
      const value = valueParts.join(':').trim().replace(/^["']|["']$/g, '');
      frontMatter[key.trim()] = value;
    }
  });

  return { frontMatter, body };
}

/**
 * Extract headings from markdown content
 */
export interface Heading {
  level: 1 | 2 | 3;
  text: string;
  id: string;
}

export function extractHeadings(content: string): Heading[] {
  const headings: Heading[] = [];
  const lines = content.split('\n');

  lines.forEach((line) => {
    const match = line.match(/^(#{1,3})\s+(.+)$/);
    if (match) {
      const level = match[1].length as 1 | 2 | 3;
      const text = match[2];
      const id = text.toLowerCase().replace(/[^\w\s-]/g, '').replace(/\s+/g, '-');
      headings.push({ level, text, id });
    }
  });

  return headings;
}

/**
 * Generate table of contents from headings
 */
export interface TOCItem {
  text: string;
  id: string;
  level: number;
  items?: TOCItem[];
}

export function generateTableOfContents(headings: Heading[]): TOCItem[] {
  const toc: TOCItem[] = [];
  const stack: Array<{ item: TOCItem; level: number }> = [];

  headings.forEach(({ level, text, id }) => {
    const item: TOCItem = { text, id, level };

    // Remove items from stack if they're deeper than current level
    while (stack.length > 0 && stack[stack.length - 1].level >= level) {
      stack.pop();
    }

    if (stack.length === 0) {
      toc.push(item);
    } else {
      const parent = stack[stack.length - 1].item;
      if (!parent.items) {
        parent.items = [];
      }
      parent.items.push(item);
    }

    stack.push({ item, level });
  });

  return toc;
}

/**
 * Process markdown content
 * Returns formatted HTML
 */
export function processMarkdown(content: string): string {
  // This is a simple implementation
  // For production, use remark/rehype plugins
  let html = content;

  // Escape HTML
  html = html.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  // Process markdown
  html = html
    .replace(/^\s*#{3}\s+(.+)$/gm, '<h3>$1</h3>')
    .replace(/^\s*#{2}\s+(.+)$/gm, '<h2>$1</h2>')
    .replace(/^\s*#{1}\s+(.+)$/gm, '<h1>$1</h1>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/`(.+?)`/g, '<code>$1</code>')
    .replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2">$1</a>');

  return html;
}

/**
 * Helper to get all MDX files from a directory
 * Used for static generation
 */
export function getMDXFiles(dir: string): string[] {
  try {
    const files: string[] = [];
    const items = readFileSync(dir, 'utf-8').split('\n');
    return items.filter((f) => f.endsWith('.mdx') || f.endsWith('.md'));
  } catch {
    return [];
  }
}

/**
 * Cache for processed documents
 */
const cache = new Map<string, { frontMatter: FrontMatter; body: string }>();

export function getCachedContent(slug: string) {
  return cache.get(slug);
}

export function setCachedContent(
  slug: string,
  content: { frontMatter: FrontMatter; body: string }
) {
  cache.set(slug, content);
}

export function clearCache() {
  cache.clear();
}
