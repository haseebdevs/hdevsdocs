// Metadata for each document
export interface DocMetadata {
  title: string;
  description: string;
  published: string;
  updated?: string;
  author?: string;
}

// Example documentation data structure
export const docsData: Record<string, { metadata: DocMetadata; content: string }> = {
  'getting-started/introduction': {
    metadata: {
      title: 'Introduction',
      description: 'Welcome to DocHub - your personal documentation system',
      published: '2024-01-15',
      author: 'DocHub Team',
    },
    content: `
# Welcome to DocHub

DocHub is a modern documentation system built with Next.js and MDX. It's designed for developers who want to organize their coding problems and solutions in a beautiful, searchable format.

## Why DocHub?

- **Simple to Use**: Write in Markdown and MDX
- **Powerful Search**: Find what you need instantly
- **Beautiful Design**: Clean, modern interface
- **Fast Performance**: Built with Next.js
- **Fully Customizable**: Extend with your own styles

## What's Next?

- [Installation Guide](/docs/getting-started/installation)
- [Quick Start](/docs/getting-started/quick-start)
- [Writing Documentation](/docs/guides/writing-docs)
    `,
  },
  'getting-started/installation': {
    metadata: {
      title: 'Installation',
      description: 'Get DocHub up and running in minutes',
      published: '2024-01-16',
    },
    content: `
# Installation Guide

Get started with DocHub in just a few steps.

## Prerequisites

- Node.js 18+ 
- npm (npm only, no pnpm/yarn/bun)

## Setup

### 1. Clone or Create Project

\`\`\`bash
npm create next-app@latest my-docs -- --typescript --tailwind
cd my-docs
\`\`\`

### 2. Install Dependencies

\`\`\`bash
npm install
npm install @next/mdx @mdx-js/loader @mdx-js/react
npm install gray-matter
\`\`\`

### 3. Configure MDX

Add to \`next.config.mjs\`:

\`\`\`javascript
import createMDXPlugin from '@next/mdx';

const withMDX = createMDXPlugin({
  extension: /\\.mdx?$/,
});

export default withMDX({
  pageExtensions: ['js', 'jsx', 'md', 'mdx', 'ts', 'tsx'],
});
\`\`\`

### 4. Start Development Server

\`\`\`bash
npm run dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Build for Production

\`\`\`bash
npm run build
npm run start
\`\`\`
    `,
  },
  'getting-started/quick-start': {
    metadata: {
      title: 'Quick Start',
      description: 'Get your first doc published in 5 minutes',
      published: '2024-01-17',
    },
    content: `
# Quick Start Guide

Create your first documentation article in minutes.

## 1. Create Content File

Create \`content/docs/my-first-doc.mdx\`:

\`\`\`markdown
---
title: "My First Documentation"
description: "A quick example doc"
---

# My First Doc

This is your first documentation page!

## Code Example

\`\`\`javascript
const hello = () => {
  console.log("Hello, DocHub!");
};
\`\`\`

Happy documenting! 🚀
\`\`\`

## 2. Update Navigation

Edit \`lib/navigation.ts\` to add your new doc:

\`\`\`typescript
{
  title: 'My First Doc',
  href: '/docs/my-first-doc',
}
\`\`\`

## 3. View Your Doc

Visit \`/docs/my-first-doc\` in your browser!

## Next Steps

- Explore [MDX Components](/docs/guides/mdx-components)
- Learn about [organization](/docs/guides/organizing-content)
    `,
  },
};

export function getDocContent(slug: string) {
  return docsData[slug] || null;
}

export function getAllDocSlugs(): string[] {
  return Object.keys(docsData);
}
