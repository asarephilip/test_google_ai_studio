import { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { COCOA_VOCABULARY, type VocabCategory } from '../data/booklets';

type FilterValue = 'all' | VocabCategory;

interface VocabularyIndexProps {
  onJumpToScene: (sceneIndex: number) => void;
}

const FILTER_OPTIONS: Array<{ value: FilterValue; label: string }> = [
  { value: 'all', label: 'All words' },
  { value: 'noun', label: 'Nouns' },
  { value: 'verb', label: 'Verbs' },
  { value: 'adjective', label: 'Adjectives' },
  { value: 'connector', label: 'Connector' },
];

export function VocabularyIndex({ onJumpToScene }: VocabularyIndexProps) {
  const [filter, setFilter] = useState<FilterValue>('all');

  const filteredWords = useMemo(() => {
    if (filter === 'all') return COCOA_VOCABULARY;
    return COCOA_VOCABULARY.filter((item) => item.category === filter);
  }, [filter]);

  return (
    <section
      id="vocabulary"
      aria-labelledby="vocabulary-heading"
      className="border-t border-parchment py-16 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs tracking-wide text-ink-subtle tabular-nums">
              Glossary · {COCOA_VOCABULARY.length} words from the story
            </p>
            <h2
              id="vocabulary-heading"
              className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl text-balance"
            >
              Story vocabulary
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter vocabulary"
            className="flex flex-wrap items-center gap-1 rounded-sm border border-parchment bg-linen p-1"
          >
            {FILTER_OPTIONS.map((option) => {
              const active = filter === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setFilter(option.value)}
                  className={`min-h-9 rounded-xs px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-cacao ${
                    active
                      ? 'bg-paper text-ink shadow-xs'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Hairline-ruled editorial index */}
        <div className="mt-8 overflow-x-auto border-t border-parchment">
          <table className="w-full min-w-[640px] border-collapse text-left">
            <thead>
              <tr className="border-b border-parchment text-xs text-ink-subtle">
                <th className="py-3 pr-4 font-normal tabular-nums w-12">No.</th>
                <th className="py-3 pr-4 font-normal">German</th>
                <th className="py-3 pr-4 font-normal">Plural / Form</th>
                <th className="py-3 pr-4 font-normal">English</th>
                <th className="py-3 pr-4 font-normal">Pronunciation</th>
                <th className="py-3 font-normal text-right">Scene</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-parchment/80 text-sm">
              {filteredWords.map((item, idx) => (
                <tr
                  key={item.id}
                  className="transition-colors duration-150 hover:bg-linen/50"
                >
                  <td className="py-3.5 pr-4 font-mono text-xs tabular-nums text-ink-subtle">
                    {String(idx + 1).padStart(2, '0')}
                  </td>
                  <td className="py-3.5 pr-4">
                    <span className="font-display text-base font-semibold text-ink">
                      {item.displayWord}
                    </span>
                  </td>
                  <td className="py-3.5 pr-4 text-ink-muted">
                    {item.plural ?? (item.category === 'verb' ? 'verb' : item.category)}
                  </td>
                  <td className="py-3.5 pr-4 text-ink">{item.english}</td>
                  <td className="py-3.5 pr-4 font-mono text-xs text-ink-subtle">
                    /{item.pronunciation}/
                  </td>
                  <td className="py-3.5 text-right">
                    <button
                      type="button"
                      onClick={() => onJumpToScene(item.sceneNumber - 1)}
                      className="inline-flex min-h-8 items-center gap-1 text-xs font-medium text-cacao whitespace-nowrap shrink-0 hover:underline underline-offset-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-cacao"
                    >
                      <span className="tabular-nums">Scene {item.sceneNumber}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
