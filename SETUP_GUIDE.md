# DocHub Setup Guide

Complete guide to setting up and running your documentation website.

## Project Structure

```
project-root/
├── app/
│   ├── layout.tsx              # Root layout
│   ├── page.tsx                # Homepage
│   ├── globals.css             # Global styles
│   └── docs/
│       ├── layout.tsx          # Docs layout with sidebar
│       └── [[...slug]]/
│           └── page.tsx        # Dynamic doc pages
├── components/
│   ├── ui/                     # shadcn/ui components
│   ├── docs/
│   │   ├── sidebar.tsx         # Navigation sidebar
│   │   └── search.tsx          # Search component (optional)
│   └── layout/
│       ├── header.tsx          # Header component
│       └── footer.tsx          # Footer component
├── content/
│   ├── docs/                   # MDX/Markdown content files
│   │   ├── getting-started/
│   │   ├── guides/
│   │   └── advanced/
│   └── config.ts               # Content configuration
├── lib/
│   ├── navigation.ts           # Navigation config & utilities
│   ├── content.ts              # Content data & utilities
│   ├── mdx.ts                  # MDX processing (optional)
│   └── utils.ts                # Utility functions
├── public/                     # Static assets
├── package.json                # Dependencies
├── tsconfig.json               # TypeScript config
├── next.config.mjs             # Next.js config
└── SETUP_GUIDE.md             # This file
```

## Installation

### 1. Clone or Create a New Project

```bash
npx create-next-app@latest my-docs --typescript --tailwind --app
cd my-docs
```

Or if you already have a project:

```bash
cd your-project
```

### 2. Copy the Files

Copy the following directories and files from the generated code:
- `app/` - Layout and pages
- `components/` - UI components
- `content/` - Documentation content
- `lib/` - Utilities and configuration
- `public/` - Static assets (if any)

### 3. Install Dependencies

```bash
npm install
# Optional: for advanced MDX features
npm install gray-matter remark-gfm
```

### 4. Verify Installation

```bash
npm run dev
```

Visit `http://localhost:3000` in your browser. You should see:
- Homepage at `/`
- Documentation at `/docs`
- Example docs in `/docs/getting-started/*`

## Configuration

### Update Navigation

Edit `lib/navigation.ts` to customize the sidebar navigation:

```typescript
export const navigationConfig: NavItem[] = [
  {
    title: 'Your Section',
    items: [
      {
        title: 'Your Doc',
        href: '/docs/your-section/your-doc',
      },
    ],
  },
];
```

### Add Content

Add your documentation to `lib/content.ts`:

```typescript
export const docsData: Record<string, { metadata: DocMetadata; content: string }> = {
  'your-section/your-doc': {
    metadata: {
      title: 'Your Doc Title',
      description: 'Brief description',
      published: '2024-01-20',
    },
    content: `
# Your Documentation

Write your content here in Markdown...
    `,
  },
};
```

### Customize Styling

Edit `app/globals.css` to change colors, fonts, and spacing:

```css
:root {
  --primary: oklch(0.205 0 0);
  --primary-foreground: oklch(0.985 0 0);
  /* ... more colors ... */
}
```

## Development

### Run Development Server

```bash
npm run dev
```

The site will be available at `http://localhost:3000`

### Build for Production

```bash
npm run build
npm run start
```

## Adding New Documentation

### Method 1: Update Content in `lib/content.ts`

1. Add a new entry to `docsData`:

```typescript
'new-section/new-doc': {
  metadata: {
    title: 'New Document',
    description: 'Description here',
    published: '2024-01-20',
  },
  content: `# Your Content Here`,
}
```

2. Add the route to `lib/navigation.ts`:

```typescript
{
  title: 'New Section',
  items: [
    {
      title: 'New Doc',
      href: '/docs/new-section/new-doc',
    },
  ],
}
```

### Method 2: Add MDX Files (Advanced)

If you want to use actual MDX files:

1. Create `content/docs/new-doc.mdx`
2. Configure Next.js for MDX in `next.config.mjs`
3. Update the page component to load from the filesystem

## Features

### Current Features

- ✅ Static documentation with Markdown
- ✅ Auto-generated sidebar navigation
- ✅ Dark mode support
- ✅ Mobile responsive design
- ✅ SEO optimized

### Optional Enhancements

Add these features as needed:

#### Full-Text Search

```bash
npm install flexsearch
```

#### MDX Components

```bash
npm install @mdx-js/react @next/mdx
```

#### Code Syntax Highlighting

```bash
npm install shiki
```

#### Table of Contents

Add a `toc.tsx` component to generate TOC from headers

#### Comments/Feedback

Integrate Giscus or similar commenting system

## Deployment

### Deploy to Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

Follow the prompts to connect your GitHub repository and deploy.

### Deploy to Other Platforms

#### Netlify

```bash
npm run build
# Deploy the .next folder
```

#### Docker

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY . .
RUN npm install
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## Troubleshooting

### Sidebar Not Showing

- Check that `lib/navigation.ts` is properly exported
- Verify the paths in navigation items match your content slugs

### Links Not Working

- Ensure the href paths match exactly with your content slugs
- Check for trailing slashes consistency

### Styles Not Applying

- Clear `.next` folder: `rm -rf .next`
- Rebuild: `npm run build`
- Check that `globals.css` is imported in `layout.tsx`

### Port Already in Use

```bash
# Change the port
npm run dev -- -p 3001
```

## Performance Tips

1. **Lazy Load Navigation**: Wrap navigation items in React.lazy()
2. **Image Optimization**: Use Next.js Image component
3. **Code Splitting**: Split large pages into smaller components
4. **Static Generation**: Use ISR (Incremental Static Regeneration)

## Next Steps

- [Writing Documentation](http://localhost:3000/docs/guides/writing-docs)
- [Customize Your Site](#configuration)
- [Deploy to Production](#deployment)
- [Add More Features](#optional-enhancements)

## Support

For issues or questions:
1. Check the documentation at `/docs`
2. Review Next.js docs: https://nextjs.org
3. Check shadcn/ui components: https://ui.shadcn.com

Happy documenting! 📚
