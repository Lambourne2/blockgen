import Link from "next/link";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-card-border bg-card/30 mt-auto">
      <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-sm text-ink-muted">
            © {currentYear} BlockGen. From Screenshot to Structure.
          </div>
          <div className="flex gap-6 text-sm">
            <Link href="/terms" className="text-ink-muted hover:text-ink transition-colors">
              Terms
            </Link>
            <Link href="/privacy" className="text-ink-muted hover:text-ink transition-colors">
              Privacy
            </Link>
            <Link href="/docs" className="text-ink-muted hover:text-ink transition-colors">
              Docs
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
