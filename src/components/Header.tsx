import { Download, Loader2 } from 'lucide-react';

interface HeaderProps {
  onDownloadPdf: () => void;
  isGeneratingPdf: boolean;
}

export function Header({ onDownloadPdf, isGeneratingPdf }: HeaderProps) {
  return (
    <header className="no-print sticky top-0 z-30 border-b border-parchment/90 bg-paper/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6 lg:px-10">
        {/* Zone 1: Single-element brand wordmark */}
        <a
          href="#top"
          className="font-display text-xl font-semibold tracking-tight text-ink whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cacao"
        >
          Klangbuch
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm text-ink-muted"
        >
          <a
            href="#story"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-ink hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cacao"
          >
            Story
          </a>
          <a
            href="#grammar"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-ink hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cacao"
          >
            Grammar
          </a>
          <a
            href="#vocabulary"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-ink hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cacao"
          >
            Vocabulary
          </a>
          <a
            href="#library"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-ink hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cacao"
          >
            Library
          </a>
        </nav>

        {/* Zone 3: Primary action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onDownloadPdf}
            disabled={isGeneratingPdf}
            className="inline-flex min-h-10 items-center gap-2 rounded-sm bg-cacao px-4 py-2 text-sm font-medium text-paper whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-cacao-deep disabled:cursor-not-allowed disabled:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cacao cursor-pointer"
          >
            {isGeneratingPdf ? (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            ) : (
              <Download className="h-4 w-4" aria-hidden="true" />
            )}
            <span>{isGeneratingPdf ? 'Preparing PDF...' : 'Download PDF'}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
