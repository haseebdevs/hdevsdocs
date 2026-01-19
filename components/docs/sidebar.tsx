'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronDown } from 'lucide-react';
import { navigationConfig, type NavItem } from '@/lib/navigation';
import { cn } from '@/lib/utils';

interface SidebarItemProps {
  item: NavItem;
  level?: number;
}

function SidebarItem({ item, level = 0 }: SidebarItemProps) {
  const { title, href, items } = item;
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(true);

  const isActive = href && pathname === href;
  const hasChildren = items && items.length > 0;

  return (
    <div>
      {href ? (
        <Link
          href={href}
          className={cn(
            'block px-4 py-2 text-sm rounded-md transition-colors',
            isActive
              ? 'bg-primary text-primary-foreground font-semibold'
              : 'text-muted-foreground hover:text-foreground hover:bg-muted'
          )}
          style={{ paddingLeft: `${(level + 1) * 16}px` }}
        >
          {title}
        </Link>
      ) : (
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-full text-left px-4 py-2 text-sm font-semibold text-foreground hover:bg-muted rounded-md transition-colors flex items-center justify-between"
          style={{ paddingLeft: `${(level + 1) * 16}px` }}
        >
          {title}
          {hasChildren && (
            <ChevronDown
              size={16}
              className={cn('transition-transform', isOpen && 'rotate-180')}
            />
          )}
        </button>
      )}

      {hasChildren && isOpen && (
        <div className="mt-1">
          {items.map((child) => (
            <SidebarItem key={child.title} item={child} level={level + 1} />
          ))}
        </div>
      )}
    </div>
  );
}

export function Sidebar() {
  return (
    <aside className="hidden lg:block w-64 border-r border-border bg-card sticky top-16 h-[calc(100vh-64px)] overflow-y-auto p-4">
      <nav className="space-y-2">
        {navigationConfig.map((item) => (
          <SidebarItem key={item.title} item={item} />
        ))}
      </nav>
    </aside>
  );
}

export function MobileSidebar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="lg:hidden">
      {isOpen && (
        <div className="fixed inset-0 z-40 bg-black/50" onClick={() => setIsOpen(false)} />
      )}
      <nav
        className={cn(
          'fixed top-16 left-0 h-[calc(100vh-64px)] w-64 bg-card border-r border-border z-50 overflow-y-auto transition-transform',
          isOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <div className="p-4 space-y-2">
          {navigationConfig.map((item) => (
            <SidebarItem
              key={item.title}
              item={item}
              level={0}
            />
          ))}
        </div>
      </nav>
    </div>
  );
}
