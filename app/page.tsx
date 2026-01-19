import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background to-muted">
      {/* Header */}
      <header className="border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
              <span className="text-primary-foreground font-bold">D</span>
            </div>
            <span className="font-bold text-lg">DocHub</span>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <Link href="#" className="text-sm text-muted-foreground hover:text-foreground transition">
              Features
            </Link>
            <Link href="#" className="text-sm text-muted-foreground hover:text-foreground transition">
              Pricing
            </Link>
            <Link href="#" className="text-sm text-muted-foreground hover:text-foreground transition">
              Docs
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <div className="max-w-2xl">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-foreground mb-6">
            Organize Your Code
            <br />
            <span className="text-primary">Solutions & Knowledge</span>
          </h1>
          <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
            Create beautiful, searchable documentation for your coding problems and solutions. Build your personal knowledge base with ease.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/docs/getting-started">
              <Button size="lg">Get Started</Button>
            </Link>
            <Link href="/docs">
              <Button variant="outline" size="lg">
                View Documentation
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-3xl font-bold mb-12">Features</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: 'MDX Support',
              description: 'Write content with Markdown and embed React components seamlessly.',
            },
            {
              title: 'Full-Text Search',
              description: 'Quickly find solutions across your entire documentation.',
            },
            {
              title: 'Dark Mode',
              description: 'Built-in dark mode for comfortable reading at any time.',
            },
            {
              title: 'Auto Sidebar',
              description: 'Automatically generated navigation from your file structure.',
            },
            {
              title: 'Mobile Friendly',
              description: 'Responsive design that works great on all devices.',
            },
            {
              title: 'Fast & Lightweight',
              description: 'Built with Next.js for optimal performance.',
            },
          ].map(({ title, description }) => (
            <div key={title} className="p-6 rounded-lg border border-border bg-card hover:border-primary transition">
              <h3 className="font-semibold mb-2">{title}</h3>
              <p className="text-sm text-muted-foreground">{description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <p className="text-sm text-muted-foreground text-center">
            © 2026 DocHub. Built with Next.js and MDX.
          </p>
        </div>
      </footer>
    </main>
  );
}
