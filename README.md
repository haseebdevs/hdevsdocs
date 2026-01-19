# DocHub - Documentation Website Template

A modern, modular documentation website for sharing coding problems and their solutions. Built with Next.js, TypeScript, Tailwind CSS, and shadcn/ui.

![DocHub Preview](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![License](https://img.shields.io/badge/license-MIT-blue)

## Features

✨ **Core Features**
- 📝 Markdown/MDX-based content system
- 🎨 Beautiful, responsive design
- 🌙 Dark mode support
- 🔍 Auto-generated sidebar navigation
- 📱 Mobile-friendly layout
- ⚡ Built with Next.js for optimal performance
- 🎯 SEO optimized
- 🧩 Modular component structure

## Tech Stack

- **Framework**: Next.js 16 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Components**: shadcn/ui
- **Package Manager**: npm (npm only, no pnpm/yarn/bun)
- **Content**: Markdown/MDX in TypeScript files

## Getting Started

### Prerequisites

- Node.js 18+
- npm (npm only)

### Quick Setup

1. **Clone/Copy the files** to your project

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   Visit `http://localhost:3000`

### Build for Production

```bash
npm run build
npm run start
```

## Project Structure

```
project-root/
├── app/
│   ├── layout.tsx                    # Root layout
│   ├── page.tsx                      # Homepage
│   ├── globals.css                   # Global styles
│   └── docs/
│       ├── layout.tsx                # Docs layout with sidebar
│       └── [[...slug]]/page.tsx      # Dynamic doc pages
├── components/
│   ├── ui/                           # shadcn/ui components
│   ├── docs/
│   │   └── sidebar.tsx               # Navigation sidebar
│   └── layout/
│       ├── header.tsx
│       └── footer.tsx
├── content/
│   └── docs/                         # Example MDX files
├── lib/
│   ├── navigation.ts                 # Navigation config
│   ├── content.ts                    # Content data & utilities
│   └── utils.ts                      # Utility functions
├── public/                           # Static assets
├── package.json
├── tsconfig.json
├── next.config.mjs
├── SETUP_GUIDE.md                   # Detailed setup guide
└── README.md                         # This file
```

## How to Use

### Add Documentation

1. **Update navigation** in `lib/navigation.ts`:
   ```typescript
   {
     title: 'Your Section',
     items: [
       {
         title: 'Your Doc Title',
         href: '/docs/your-section/your-doc',
       },
     ],
   }
   ```

2. **Add content** in `lib/content.ts`:
   ```typescript
   'your-section/your-doc': {
     metadata: {
       title: 'Your Doc Title',
       description: 'Brief description',
       published: '2024-01-20',
     },
     content: `# Your Documentation\n\nWrite in Markdown...`,
   }
   ```

3. **Access your doc** at `/docs/your-section/your-doc`

### Using Markdown

```markdown
# Heading 1
## Heading 2
### Heading 3

**Bold text** and *italic text*

[Link text](https://example.com)

\`\`\`javascript
const greeting = "Hello, DocHub!";
console.log(greeting);
\`\`\`

- List item 1
- List item 2
  - Nested item
```

### Customize Colors

Edit `app/globals.css` to change the color scheme:

```css
:root {
  --primary: oklch(0.205 0 0);           /* Main brand color */
  --primary-foreground: oklch(0.985 0 0); /* Text on primary */
  --background: oklch(1 0 0);             /* Page background */
  --foreground: oklch(0.145 0 0);         /* Main text color */
  /* ... more colors ... */
}
```

## Key Files

### `lib/navigation.ts`
Defines the sidebar structure and navigation items. Update this to organize your documentation sections.

### `lib/content.ts`
Stores all documentation content as TypeScript objects. Each document has metadata and markdown content.

### `app/docs/layout.tsx`
The main documentation layout with header and sidebar. Customize the branding here.

### `app/docs/[[...slug]]/page.tsx`
Dynamic route handler for all documentation pages. Converts markdown to HTML on the fly.

### `components/docs/sidebar.tsx`
Interactive navigation sidebar with collapsible sections. Handles dark mode and active states.

## Customization

### Change Logo/Branding

Edit the logo in:
- `app/page.tsx` (homepage)
- `app/docs/layout.tsx` (docs header)

### Add Search

To add full-text search:
```bash
npm install flexsearch
```

Then add a search component to the sidebar.

### Add Syntax Highlighting

```bash
npm install shiki
```

Modify the code block rendering in `app/docs/[[...slug]]/page.tsx`.

### Change Fonts

Edit `app/layout.tsx` and `app/globals.css`:

```typescript
import { YourFont } from 'next/font/google'

const yourFont = YourFont({ subsets: ['latin'] })
```

```css
@theme inline {
  --font-sans: 'Your Font', 'Fallback';
}
```

## Deployment

### Vercel (Recommended)

```bash
vercel
```

### Netlify

```bash
npm run build
# Deploy the dist or .next folder
```

### Docker

See `SETUP_GUIDE.md` for Docker deployment instructions.

## Performance Tips

1. **Use Next.js Image Component** for images
2. **Enable ISR** for static pages that update occasionally
3. **Lazy load components** for heavy sections
4. **Optimize code blocks** with syntax highlighting
5. **Use proper heading hierarchy** for SEO

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## File Management Tips

### Using Destructuring

Always use destructuring for cleaner code:

```typescript
// ✅ Good
const { title, description, href } = item;

// ❌ Avoid
const title = item.title;
const description = item.description;
```

### Modular Components

Keep components small and focused:

```typescript
// components/docs/sidebar.tsx
export function Sidebar() { /* ... */ }
export function MobileSidebar() { /* ... */ }

// app/docs/layout.tsx
import { Sidebar, MobileSidebar } from '@/components/docs/sidebar';
```

### Separate Content from Logic

Content stored in `lib/content.ts`, logic in components:

```typescript
// lib/content.ts - Content only
export const docsData = { /* ... */ };

// app/docs/[[...slug]]/page.tsx - Logic only
const doc = getDocContent(slug);
```

## Troubleshooting

**Sidebar not appearing?**
- Check `lib/navigation.ts` is properly exported
- Verify `Sidebar` is imported in `app/docs/layout.tsx`

**Links broken?**
- Ensure href paths match content slugs
- Check for trailing slash consistency

**Styles not working?**
- Clear `.next`: `rm -rf .next`
- Rebuild: `npm run build`

**Port in use?**
- Use different port: `npm run dev -- -p 3001`

## Examples in Documentation

The documentation includes examples for:
- ✅ Getting Started (Introduction, Installation, Quick Start)
- ✅ Guides (Writing Docs, MDX Components, Content Organization)
- ✅ Advanced Topics (Custom Styling, Deployment, Performance)

Update these in `lib/content.ts` as needed.

## Best Practices

1. **Keep URLs simple**: `/docs/section/topic` format
2. **Group related content**: Use logical sections
3. **Update metadata**: Always set title, description, publish date
4. **Use clear headings**: Proper hierarchy aids readability
5. **Include examples**: Code samples help readers learn
6. **Link between docs**: Guide users through related content
7. **Keep content fresh**: Update docs when code changes

## Contributing

To extend this template:

1. Add new sections to `lib/navigation.ts`
2. Add content to `lib/content.ts`
3. Customize components in `components/docs/`
4. Update styling in `app/globals.css`

## License

MIT License - feel free to use for personal and commercial projects.

## Support

- 📖 See `SETUP_GUIDE.md` for detailed setup instructions
- 💬 Review included documentation at `/docs`
- 🔗 Check [Next.js Documentation](https://nextjs.org)
- 🎨 shadcn/ui components: [ui.shadcn.com](https://ui.shadcn.com)

---

Built with ❤️ for developers who want beautiful documentation.
