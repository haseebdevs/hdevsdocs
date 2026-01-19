# DocHub Implementation Guide

Complete guide to understanding and using the documentation system.

## System Overview

DocHub is built on these core principles:

1. **Content Separation**: All content lives in `lib/content.ts`
2. **Navigation Configuration**: Structure defined in `lib/navigation.ts`
3. **Dynamic Routes**: Pages generated from slug parameters
4. **Markdown Processing**: Built-in markdown-to-HTML conversion
5. **Modular Components**: Reusable, focused components

## Architecture

### Content Flow

```
User visits URL
    ↓
Next.js App Router
    ↓
app/docs/[[...slug]]/page.tsx
    ↓
getDocContent(slug) from lib/content.ts
    ↓
formatMarkdown() converts to HTML
    ↓
Rendered as article component
```

### Component Hierarchy

```
app/layout.tsx (Root)
├── app/page.tsx (Homepage)
└── app/docs/layout.tsx (Docs Layout)
    ├── components/docs/sidebar.tsx
    ├── MobileSidebar (hidden on lg+)
    └── app/docs/[[...slug]]/page.tsx (Content)
```

## Core Files Explained

### `app/page.tsx` - Homepage

The main landing page with:
- Hero section with call-to-action buttons
- Feature cards (6 features)
- Navigation to documentation
- Footer

**Key Points:**
- Links to `/docs/getting-started`
- Uses shadcn Button component
- Responsive grid (md:grid-cols-3)
- Gradient background

### `app/docs/layout.tsx` - Documentation Layout

Wrapper for all documentation pages with:
- Sticky header with branding
- Sidebar navigation (desktop)
- Mobile navigation toggle
- Main content area

**Key Points:**
- Uses `<Sidebar />` for desktop (hidden on mobile)
- Uses `<MobileSidebar />` for mobile (hidden on lg+)
- Logo link returns to homepage
- Header spans full width

### `app/docs/[[...slug]]/page.tsx` - Dynamic Doc Pages

Handles all documentation pages dynamically:
- Converts slug parameters to content lookup
- Renders metadata (title, description, publish date)
- Processes markdown to HTML
- Generates SEO metadata

**Key Points:**
- `[[...slug]]` catches all nested routes
- Falls back to "getting-started/introduction"
- Uses `formatMarkdown()` for HTML conversion
- Includes navigation arrows at bottom

### `lib/navigation.ts` - Navigation Structure

Defines the sidebar structure with:
- Hierarchical navigation items
- Sections with collapsible groups
- Links to specific documents
- Helper functions

**Structure:**
```typescript
interface NavItem {
  title: string;
  href?: string;        // Optional for section headers
  items?: NavItem[];    // Optional child items
}
```

**Key Functions:**
- `getAllDocs()`: Returns all available docs
- `findNavItem(slug)`: Finds a nav item by slug
- `navigationConfig`: The main navigation array

### `lib/content.ts` - Content Data

Stores all documentation content:
- Document metadata (title, description, publish date)
- Markdown content as strings
- Helper functions to access content

**Structure:**
```typescript
export const docsData = {
  'section/doc': {
    metadata: { /* ... */ },
    content: `# Markdown content...`,
  }
}
```

**Key Functions:**
- `getDocContent(slug)`: Get doc by slug
- `getAllDocSlugs()`: Get all available slugs

### `components/docs/sidebar.tsx` - Navigation Component

Interactive navigation sidebar with:
- Recursive item rendering
- Active state detection
- Collapsible sections
- Dark mode support

**Key Components:**
- `Sidebar`: Desktop sidebar (hidden on mobile)
- `MobileSidebar`: Mobile drawer (hidden on lg+)
- `SidebarItem`: Recursive item renderer

## Adding Content

### Step 1: Add Navigation Entry

Edit `lib/navigation.ts`:

```typescript
export const navigationConfig: NavItem[] = [
  {
    title: 'Problems',
    items: [
      {
        title: 'Array Manipulation',
        href: '/docs/problems/array-manipulation',
      },
      {
        title: 'String Algorithms',
        href: '/docs/problems/string-algorithms',
      },
    ],
  },
  // ... more sections
];
```

### Step 2: Add Content

Edit `lib/content.ts`:

```typescript
export const docsData = {
  'problems/array-manipulation': {
    metadata: {
      title: 'Array Manipulation Techniques',
      description: 'Common array problems and solutions',
      published: '2024-01-20',
      author: 'Your Name',
    },
    content: `
# Array Manipulation Techniques

## Problem: Two Sum

Given an array of integers, find two numbers that add up to a target.

### Solution

\`\`\`javascript
function twoSum(nums, target) {
  const map = new Map();
  for (let i = 0; i < nums.length; i++) {
    const needed = target - nums[i];
    if (map.has(needed)) {
      return [map.get(needed), i];
    }
    map.set(nums[i], i);
  }
  return [];
}
\`\`\`

### Complexity

- Time: O(n)
- Space: O(n)
    `,
  },
  // ... more content
};
```

### Step 3: Access Your Doc

Visit `/docs/problems/array-manipulation` in your browser.

## Markdown Format

### Basic Syntax

```markdown
# Heading 1
## Heading 2
### Heading 3

**bold** and *italic*

> Blockquote

[Link](https://example.com)

- List item 1
- List item 2
  - Nested item
```

### Code Blocks

```markdown
\`\`\`javascript
const code = "example";
\`\`\`

\`\`\`python
print("example")
\`\`\`
```

### Special Elements

```markdown
Inline `code` in text

> Important note here

---

Horizontal rule above
```

## Customization Guide

### Change Colors

Edit `app/globals.css`:

```css
:root {
  --primary: oklch(0.205 0 0);           /* Blue */
  --primary-foreground: oklch(0.985 0 0); /* White text on blue */
  --background: oklch(1 0 0);             /* White background */
  --foreground: oklch(0.145 0 0);         /* Dark text */
  --muted: oklch(0.97 0 0);               /* Light gray */
  --muted-foreground: oklch(0.556 0 0);   /* Medium gray text */
  --border: oklch(0.922 0 0);             /* Light border */
  --card: oklch(1 0 0);                   /* Card background */
  --card-foreground: oklch(0.145 0 0);    /* Card text */
}

.dark {
  --primary: oklch(0.985 0 0);            /* Light for dark mode */
  /* ... dark mode colors ... */
}
```

### Change Fonts

Edit `app/layout.tsx`:

```typescript
import { Inter, JetBrains_Mono } from 'next/font/google'

const inter = Inter({ subsets: ['latin'] })
const jetbrains = JetBrains_Mono({ subsets: ['latin'] })
```

Edit `app/globals.css`:

```css
@theme inline {
  --font-sans: 'Inter', sans-serif;
  --font-mono: 'JetBrains Mono', monospace;
}
```

### Change Logo

Edit `app/page.tsx` and `app/docs/layout.tsx`:

```tsx
<div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
  <span className="text-primary-foreground font-bold">YOUR_LETTER</span>
</div>
```

Or use an image:

```tsx
<img src="/logo.svg" alt="Logo" className="w-8 h-8" />
```

### Change Sidebar Width

Edit `app/docs/layout.tsx` and `components/docs/sidebar.tsx`:

```typescript
// Change from w-64 to w-80 or w-72
<aside className="hidden lg:block w-80 border-r border-border ...">
```

## Advanced Features

### Add Search

1. Install dependency:
   ```bash
   npm install flexsearch
   ```

2. Create `components/docs/search.tsx`:
   ```typescript
   import { createIndex } from 'flexsearch';
   // ... search implementation
   ```

3. Add to `app/docs/layout.tsx`

### Add Table of Contents

1. Create `components/docs/toc.tsx`:
   ```typescript
   import { extractHeadings, generateTableOfContents } from '@/lib/mdx';
   
   export function TableOfContents({ content }: { content: string }) {
     const headings = extractHeadings(content);
     const toc = generateTableOfContents(headings);
     
     return (
       <aside className="w-64">
         {/* TOC rendering */}
       </aside>
     );
   }
   ```

2. Add to `app/docs/[[...slug]]/page.tsx`

### Add Comments

Use Giscus or Disqus:

1. Install: `npm install @giscus/react`
2. Add to page component
3. Configure with your GitHub repo

### Add Analytics

Already configured with Vercel Analytics:

```typescript
import { Analytics } from '@vercel/analytics/next'
```

Configure in Vercel dashboard.

## Best Practices

### Content Organization

```
Problems/
├── Basic (Easy problems)
├── Intermediate (Medium problems)
└── Advanced (Hard problems)

Data Structures/
├── Arrays
├── Linked Lists
├── Trees
└── Graphs

Algorithms/
├── Sorting
├── Searching
├── Dynamic Programming
└── Graph Algorithms
```

### Document Structure

```markdown
# Title

Brief intro paragraph

## Problem Statement
Clear description

## Solution
### Approach 1
Code and explanation

### Approach 2
Alternative solution

## Complexity Analysis
Time and space

## Related Problems
Links to similar problems

## Resources
External links
```

### Slug Naming

Use lowercase with hyphens:
- ✅ `/docs/problems/two-sum`
- ❌ `/docs/problems/TwoSum`
- ❌ `/docs/problems/two_sum`

### Metadata

Always include:
- `title`: Brief, descriptive
- `description`: 1 sentence
- `published`: ISO date (YYYY-MM-DD)
- `updated`: Optional, if modified
- `author`: Optional, your name

## Testing

### Test Links

Verify all navigation links work:
1. Open sidebar
2. Click each link
3. Check URL and content match

### Test Markdown

Check that markdown renders correctly:
1. Use all markdown formats
2. Test code blocks
3. Verify links work

### Test Mobile

1. Open on mobile device
2. Check responsive design
3. Test mobile navigation
4. Verify text is readable

## Performance Optimization

### Use Next.js Image

```typescript
import Image from 'next/image';

<Image 
  src="/image.png" 
  alt="Description"
  width={800}
  height={600}
/>
```

### Lazy Load Components

```typescript
const HeavyComponent = dynamic(() => import('./heavy'), {
  loading: () => <div>Loading...</div>,
});
```

### Static Generation

Pages are automatically statically generated for performance.

## Troubleshooting

### Content Not Showing

1. Check slug matches exactly
2. Verify capitalization (case-sensitive)
3. Check for typos in href paths
4. Look at browser console for errors

### Sidebar Not Expanding

1. Verify `items` array exists in nav item
2. Check `SidebarItem` component is imported
3. Ensure `usePathname` hook works

### Markdown Not Formatting

1. Check backticks are used correctly
2. Verify spacing in headers
3. Check for special character escaping

## File Naming Convention

Use kebab-case for all files:
- ✅ `get-doc-content.ts`
- ✅ `sidebar-item.tsx`
- ❌ `getDocContent.ts`
- ❌ `SidebarItem.tsx`

Component files should match their export:
- File: `doc-card.tsx`
- Export: `DocCard`

## Next Steps

1. Read the `README.md` for feature overview
2. Read the `SETUP_GUIDE.md` for deployment
3. Customize colors and fonts
4. Add your documentation content
5. Deploy to Vercel

---

Questions? Check the `/docs` section in your running application!
