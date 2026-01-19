import React from "react"
import Link from 'next/link';
import { Sidebar, MobileSidebar } from '@/components/docs/sidebar';
import { Menu } from 'lucide-react';

export const metadata = {
  title: 'Documentation | DocHub',
  description: 'Complete documentation for DocHub',
};

export default function DocsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-border bg-card">
        <div className="flex items-center gap-4 px-4 py-3 max-w-full">
          <button className="lg:hidden p-2 hover:bg-muted rounded-md" aria-label="Toggle menu">
            <Menu size={20} />
          </button>
          <Link href="/" className="flex items-center gap-2 font-bold">
            <div className="w-6 h-6 bg-primary rounded-md flex items-center justify-center">
              <span className="text-primary-foreground text-xs">D</span>
            </div>
            <span className="hidden sm:inline">DocHub</span>
          </Link>
          <div className="ml-auto flex items-center gap-2">
            <a
              href="https://github.com"
              className="text-muted-foreground hover:text-foreground transition"
              aria-label="GitHub"
            >
              GitHub
            </a>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex">
        <Sidebar />
        <MobileSidebar />

        {/* Content Area */}
        <main className="flex-1 min-w-0 max-w-4xl mx-auto w-full">
          <div className="px-4 sm:px-6 lg:px-8 py-10">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
