export interface NavItem {
  title: string;
  href?: string;
  items?: NavItem[];
  icon?: string;
}

export const navigationConfig: NavItem[] = [
  {
    title: 'Getting Started',
    items: [
      {
        title: 'Introduction',
        href: '/docs/getting-started/introduction',
      },
      {
        title: 'Installation',
        href: '/docs/getting-started/installation',
      },
      {
        title: 'Quick Start',
        href: '/docs/getting-started/quick-start',
      },
    ],
  },
  {
    title: 'Guides',
    items: [
      {
        title: 'Writing Documentation',
        href: '/docs/guides/writing-docs',
      },
      {
        title: 'Using MDX Components',
        href: '/docs/guides/mdx-components',
      },
      {
        title: 'Organizing Content',
        href: '/docs/guides/organizing-content',
      },
    ],
  },
  {
    title: 'Advanced',
    items: [
      {
        title: 'Custom Styling',
        href: '/docs/advanced/custom-styling',
      },
      {
        title: 'Deployment',
        href: '/docs/advanced/deployment',
      },
      {
        title: 'Performance Tips',
        href: '/docs/advanced/performance',
      },
    ],
  },
];

export function getAllDocs(): Array<{ slug: string; title: string }> {
  const docs: Array<{ slug: string; title: string }> = [];

  const traverse = (items: NavItem[], prefix = '') => {
    for (const item of items) {
      if (item.href) {
        const slug = item.href.replace('/docs/', '');
        docs.push({ slug, title: item.title });
      }
      if (item.items) {
        traverse(item.items, prefix);
      }
    }
  };

  traverse(navigationConfig);
  return docs;
}

export function findNavItem(slug: string): NavItem | null {
  const search = (items: NavItem[]): NavItem | null => {
    for (const item of items) {
      if (item.href?.endsWith(slug)) {
        return item;
      }
      if (item.items) {
        const found = search(item.items);
        if (found) return found;
      }
    }
    return null;
  };

  return search(navigationConfig);
}
