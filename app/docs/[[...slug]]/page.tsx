import { notFound } from 'next/navigation';
import { getDocContent, getAllDocSlugs } from '@/lib/content';
import { findNavItem } from '@/lib/navigation';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';

interface DocPageProps {
  params: Promise<{ slug?: string[] }>;
}

export async function generateStaticParams() {
  const slugs = getAllDocSlugs();
  return slugs.map((slug) => ({
    slug: slug.split('/'),
  }));
}

export async function generateMetadata({ params }: DocPageProps) {
  const { slug } = await params;
  const slugStr = slug?.join('/') || 'getting-started/introduction';
  const doc = getDocContent(slugStr);

  if (!doc) {
    return {
      title: 'Not Found | DocHub',
    };
  }

  return {
    title: `${doc.metadata.title} | DocHub`,
    description: doc.metadata.description,
  };
}

export default async function DocPage({ params }: DocPageProps) {
  const { slug } = await params;
  const slugStr = slug?.join('/') || 'getting-started/introduction';
  const doc = getDocContent(slugStr);

  if (!doc) {
    notFound();
  }

  const navItem = findNavItem(slugStr);

  return (
    <article className="prose prose-sm sm:prose-base max-w-none dark:prose-invert">
      {/* Metadata */}
      <div className="mb-8 pb-8 border-b border-border">
        <h1 className="text-3xl sm:text-4xl font-bold mb-2 text-foreground">
          {doc.metadata.title}
        </h1>
        <p className="text-lg text-muted-foreground mb-4">
          {doc.metadata.description}
        </p>
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          {doc.metadata.author && <span>By {doc.metadata.author}</span>}
          <span>
            Published {new Date(doc.metadata.published).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </span>
          {doc.metadata.updated && (
            <span>
              Updated {new Date(doc.metadata.updated).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </span>
          )}
        </div>
      </div>

      {/* Content */}
      <div
        className="space-y-6"
        dangerouslySetInnerHTML={{
          __html: formatMarkdown(doc.content),
        }}
      />

      {/* Navigation */}
      <div className="mt-12 pt-8 border-t border-border">
        <div className="flex items-center justify-between gap-4">
          <Link
            href="/docs/getting-started/introduction"
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition group"
          >
            <ArrowLeft
              size={20}
              className="group-hover:-translate-x-1 transition-transform"
            />
            <span>Previous</span>
          </Link>
          <Link
            href="/docs/getting-started/quick-start"
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition group"
          >
            <span>Next</span>
            <ArrowRight
              size={20}
              className="group-hover:translate-x-1 transition-transform"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}

// Simple markdown formatter
function formatMarkdown(content: string): string {
  let html = content
    // Headers
    .replace(/^### (.*?)$/gm, '<h3 class="text-xl font-bold mt-6 mb-3">$1</h3>')
    .replace(/^## (.*?)$/gm, '<h2 class="text-2xl font-bold mt-8 mb-4">$1</h2>')
    .replace(/^# (.*?)$/gm, '<h1 class="text-3xl font-bold mb-4">$1</h1>')
    // Bold
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    // Italic
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    // Code blocks
    .replace(
      /```(.*?)\n([\s\S]*?)```/g,
      '<pre class="bg-muted p-4 rounded-md overflow-x-auto mb-4"><code class="text-sm">$2</code></pre>'
    )
    // Inline code
    .replace(/`(.*?)`/g, '<code class="bg-muted px-1.5 py-0.5 rounded text-sm font-mono">$1</code>')
    // Lists
    .replace(
      /^- (.*?)$/gm,
      '<li class="ml-4">$1</li>'
    )
    // Links
    .replace(
      /\[(.*?)\]\((.*?)\)/g,
      '<a href="$2" class="text-primary hover:underline">$1</a>'
    )
    // Paragraphs
    .replace(/\n\n/g, '</p><p class="my-4">')
    .replace(/^(?!<)(?!<h|<p|<li|<pre)/gm, '<p class="my-4">')
    .replace(/$(?!<)/gm, '</p>');

  // Clean up empty tags
  html = html.replace(/<p><\/p>/g, '');

  return html;
}
