import { useState } from 'react';
import { ChevronDown, ChevronUp, ArrowUp } from 'lucide-react';
import { SERIES_TOPICS, type CollectionKey } from '../data/booklets';

interface SeriesLibraryProps {
  onOpenFirstBooklet: () => void;
}

export function SeriesLibrary({ onOpenFirstBooklet }: SeriesLibraryProps) {
  const [collection, setCollection] = useState<'all' | CollectionKey>('all');
  const [expandedId, setExpandedId] = useState<number | null>(2);

  const visibleTopics =
    collection === 'all'
      ? SERIES_TOPICS
      : SERIES_TOPICS.filter((topic) => topic.collection === collection);

  const toggleTopic = (id: number) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="library"
      aria-labelledby="library-heading"
      className="border-t border-parchment bg-linen/45 py-16 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs tracking-wide text-ink-subtle tabular-nums">
              Series roadmap · 11 booklets · 1 ready to read
            </p>
            <h2
              id="library-heading"
              className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl text-balance"
            >
              Booklet library
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter collection"
            className="flex flex-wrap items-center gap-1 rounded-sm border border-parchment bg-paper p-1"
          >
            {(
              [
                { key: 'all', label: 'All (11)' },
                { key: 'culture', label: 'Culture (7)' },
                { key: 'software_engineering', label: 'Software Engineering (4)' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.key}
                type="button"
                onClick={() => setCollection(opt.key)}
                className={`min-h-9 rounded-xs px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-cacao ${
                  collection === opt.key
                    ? 'bg-linen text-ink font-semibold'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 divide-y divide-parchment border-t border-b border-parchment">
          {visibleTopics.map((topic) => {
            const isReady = topic.status === 'ready';
            const isExpanded = expandedId === topic.id;

            return (
              <div key={topic.id} className="bg-transparent transition-colors duration-150">
                <div className="flex flex-col gap-3 py-5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-xs tabular-nums text-ink-subtle w-6 shrink-0">
                      {String(topic.id).padStart(2, '0')}
                    </span>
                    <div>
                      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                        <h3 className="font-display text-lg font-semibold text-ink">
                          {topic.label}
                        </h3>
                        <span className="text-sm text-ink-subtle">
                          ({topic.germanLabel})
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-ink-muted">
                        Starter: <strong className="font-semibold text-ink">{topic.starter}</strong>
                        <span aria-hidden="true"> · </span>
                        {topic.familyLabel}
                        <span aria-hidden="true"> · </span>
                        {topic.collection === 'culture' ? 'Culture' : 'Software Engineering'}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 pl-10 sm:pl-0 shrink-0">
                    {isReady ? (
                      <>
                        <span className="text-xs font-medium text-grove whitespace-nowrap">
                          Ready now
                        </span>
                        <button
                          type="button"
                          onClick={onOpenFirstBooklet}
                          className="inline-flex min-h-9 items-center gap-1.5 rounded-sm border border-cacao/40 bg-paper px-3 py-1.5 text-xs font-medium text-cacao-deep whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-cacao-soft cursor-pointer focus-visible:outline-2 focus-visible:outline-cacao"
                        >
                          <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Read booklet</span>
                        </button>
                      </>
                    ) : (
                      <>
                        <span className="text-xs text-ink-subtle whitespace-nowrap">
                          Next in queue
                        </span>
                        <button
                          type="button"
                          onClick={() => toggleTopic(topic.id)}
                          aria-expanded={isExpanded}
                          className="inline-flex min-h-9 items-center gap-1 rounded-sm border border-parchment bg-paper px-3 py-1.5 text-xs text-ink-muted whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-ink cursor-pointer focus-visible:outline-2 focus-visible:outline-cacao"
                        >
                          <span>{isExpanded ? 'Hide sentence' : 'Preview sentence'}</span>
                          {isExpanded ? (
                            <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                          ) : (
                            <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                        </button>
                      </>
                    )}
                  </div>
                </div>

                {!isReady && isExpanded && (
                  <div className="pb-6 pl-10 pr-4">
                    <div className="rounded-sm border border-parchment bg-paper px-5 py-4">
                      <p className="text-xs text-ink-subtle">Anchor sentence for this booklet</p>
                      <p className="mt-1.5 font-display text-base text-ink leading-relaxed">
                        {topic.sentence}
                      </p>
                      <p className="mt-1 text-sm italic text-ink-muted">
                        {topic.englishSentence}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
