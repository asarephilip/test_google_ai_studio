import { useState } from 'react';
import { BookOpen, Download, Printer, Check, Loader2 } from 'lucide-react';
import { COVER_IMAGE_PATH, SERIES_GRAMMAR_RULE } from './data/booklets';
import { Header } from './components/Header';
import { ArtFrame } from './components/ArtFrame';
import { StoryReader } from './components/StoryReader';
import { GrammarLab } from './components/GrammarLab';
import { VocabularyIndex } from './components/VocabularyIndex';
import { SeriesLibrary } from './components/SeriesLibrary';
import { PrintableBooklet } from './components/PrintableBooklet';
import { downloadCocoaBookletPdf } from './utils/pdfGenerator';

export default function App() {
  const [activeSceneIndex, setActiveSceneIndex] = useState(0);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (message: string) => {
    setToastMessage(message);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === message ? null : prev));
    }, 3600);
  };

  const handleDownloadPdf = async () => {
    if (isGeneratingPdf) return;
    setIsGeneratingPdf(true);
    try {
      await downloadCocoaBookletPdf();
      showToast('Booklet downloaded: Klangbuch-01-Kakaoanbau.pdf (7 pages)');
    } catch {
      showToast('Could not build the PDF. Try using Print booklet instead.');
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  const handleJumpToScene = (sceneIndex: number) => {
    setActiveSceneIndex(sceneIndex);
    const storyEl = document.getElementById('story');
    if (storyEl) {
      storyEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div id="top" className="min-h-screen bg-paper text-ink">
      <Header onDownloadPdf={handleDownloadPdf} isGeneratingPdf={isGeneratingPdf} />

      <main className="no-print">
        {/* Hero Spread: Balanced 2-column cover showcase */}
        <section className="mx-auto max-w-6xl px-6 py-12 lg:px-10 lg:py-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
            {/* Cover Art */}
            <div className="lg:col-span-5">
              <ArtFrame
                src={COVER_IMAGE_PATH}
                alt="Warm gouache and ink illustration of a smiling Ghanaian farmer and his daughter holding ripe yellow cocoa pods beside a woven basket in morning light."
                aspectClass="aspect-[3/4]"
                className="h-full w-full"
                priority
              />
            </div>

            {/* Editorial Intro */}
            <div className="flex flex-col justify-between gap-10 lg:col-span-7 lg:py-4">
              <div>
                <p className="text-xs tracking-wide text-ink-subtle">
                  Booklet 01 · Culture series · Starter word: damit
                </p>

                <h1 className="mt-4 font-display text-[clamp(2.4rem,4.4vw,3.75rem)] font-semibold leading-[1.08] tracking-tight text-ink text-balance">
                  Die Reise der Kakaobohne
                </h1>
                <p className="mt-2 font-display text-xl italic text-ink-muted">
                  The Journey of the Cocoa Bean
                </p>

                <p className="mt-6 max-w-xl text-base leading-[1.75] text-ink-muted">
                  Learn German subordinate clauses through a familiar scene: from
                  splitting ripe yellow pods in morning shade to drying aromatic cocoa
                  beans in the village sun and sharing warm cups beneath a courtyard
                  lantern.
                </p>

                {/* Anchor sentence showcase */}
                <div className="mt-8 rounded-sm border border-parchment bg-linen p-6">
                  <p className="text-xs text-ink-subtle">
                    Focus sentence · {SERIES_GRAMMAR_RULE}
                  </p>
                  <p className="mt-2.5 font-display text-2xl leading-snug text-ink text-balance">
                    Die Kakaobohnen werden getrocknet
                    <span className="font-bold text-cacao">,</span>{' '}
                    <span className="rounded-xs bg-cacao-soft px-1.5 py-0.5 text-cacao-deep underline decoration-cacao/60 decoration-2 underline-offset-4">
                      damit
                    </span>{' '}
                    sie ihr Aroma{' '}
                    <span className="text-grove underline decoration-grove/70 decoration-2 underline-offset-4">
                      behalten
                    </span>
                    .
                  </p>
                  <p className="mt-2 text-sm italic text-ink-muted">
                    The cocoa beans are dried so that they keep their aroma.
                  </p>
                </div>
              </div>

              {/* Actions + quiet metadata strip */}
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href="#story"
                    className="inline-flex min-h-11 items-center gap-2 rounded-sm bg-ink px-5 py-2.5 text-sm font-medium text-paper whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-cacao-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                  >
                    <BookOpen className="h-4 w-4" aria-hidden="true" />
                    <span>Read story</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleDownloadPdf}
                    disabled={isGeneratingPdf}
                    className="inline-flex min-h-11 items-center gap-2 rounded-sm border border-cacao/40 bg-paper px-5 py-2.5 text-sm font-medium text-cacao-deep whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-cacao-soft disabled:cursor-not-allowed disabled:opacity-75 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cacao"
                  >
                    {isGeneratingPdf ? (
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    ) : (
                      <Download className="h-4 w-4" aria-hidden="true" />
                    )}
                    <span>{isGeneratingPdf ? 'Preparing PDF...' : 'Download PDF booklet'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handlePrint}
                    className="inline-flex min-h-11 items-center gap-2 rounded-sm border border-parchment bg-paper px-4 py-2.5 text-sm text-ink-muted whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-linen hover:text-ink cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cacao"
                  >
                    <Printer className="h-4 w-4" aria-hidden="true" />
                    <span>Print</span>
                  </button>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-parchment pt-4 text-xs text-ink-subtle tabular-nums">
                  <span>7-page A4 PDF</span>
                  <span aria-hidden="true">·</span>
                  <span>5 illustrated scenes</span>
                  <span aria-hidden="true">·</span>
                  <span>19 story words</span>
                  <span aria-hidden="true">·</span>
                  <span>German audio read-aloud</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <StoryReader
          activeSceneIndex={activeSceneIndex}
          onChangeScene={setActiveSceneIndex}
        />

        <GrammarLab />

        <VocabularyIndex onJumpToScene={handleJumpToScene} />

        <SeriesLibrary onOpenFirstBooklet={() => handleJumpToScene(0)} />
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="no-print border-t border-parchment bg-paper">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-10 text-sm text-ink-subtle sm:flex-row sm:items-center sm:justify-between lg:px-10">
          <div>
            <span className="font-display font-semibold text-ink">Klangbuch</span>
            <span aria-hidden="true"> · </span>
            <span>Illustrated German Story Booklets</span>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href="#story"
              className="whitespace-nowrap hover:text-ink hover:underline underline-offset-4"
            >
              Story
            </a>
            <a
              href="#grammar"
              className="whitespace-nowrap hover:text-ink hover:underline underline-offset-4"
            >
              Grammar
            </a>
            <button
              type="button"
              onClick={handleDownloadPdf}
              className="whitespace-nowrap text-cacao hover:underline underline-offset-4 cursor-pointer"
            >
              Download Booklet 01 PDF
            </button>
          </div>
        </div>
      </footer>

      {/* Print-only A4 layout */}
      <PrintableBooklet />

      {/* Subtle download confirmation toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="no-print fixed bottom-6 right-6 z-50 flex items-center gap-2.5 rounded-sm border border-parchment bg-ink px-4 py-3 text-sm text-paper shadow-md"
        >
          <Check className="h-4 w-4 text-emerald-300 shrink-0" aria-hidden="true" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
