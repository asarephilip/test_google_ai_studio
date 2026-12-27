import { useState } from 'react';
import { Check, RotateCcw } from 'lucide-react';
import {
  CLAUSE_BREAKDOWNS,
  SERIES_GRAMMAR_RULE,
  VERB_PRACTICE_ITEMS,
} from '../data/booklets';

export function GrammarLab() {
  const [selectedBreakdownId, setSelectedBreakdownId] = useState<string>(
    CLAUSE_BREAKDOWNS[0].id
  );
  const [selectedSlots, setSelectedSlots] = useState<Record<string, number>>({});

  const activeBreakdown =
    CLAUSE_BREAKDOWNS.find((b) => b.id === selectedBreakdownId) ?? CLAUSE_BREAKDOWNS[0];

  const handleChooseSlot = (itemId: string, slotIndex: number) => {
    setSelectedSlots((prev) => ({ ...prev, [itemId]: slotIndex }));
  };

  const handleResetPractice = () => {
    setSelectedSlots({});
  };

  const answeredCount = Object.keys(selectedSlots).length;

  return (
    <section
      id="grammar"
      aria-labelledby="grammar-heading"
      className="border-t border-parchment bg-linen/55 py-16 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <div className="max-w-2xl">
          <p className="text-xs tracking-wide text-ink-subtle">
            Grammar pattern · {SERIES_GRAMMAR_RULE}
          </p>
          <h2
            id="grammar-heading"
            className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl text-balance"
          >
            How “damit” moves the verb
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ink-muted">
            Every time <strong className="font-semibold text-ink">damit</strong> (“so that”)
            appears after a comma, the conjugated verb travels past every other word to
            sit right before the period.
          </p>
        </div>

        {/* Sentence selector tabs */}
        <div
          role="tablist"
          aria-label="Story sentences"
          className="mt-8 flex flex-wrap items-center gap-2"
        >
          {CLAUSE_BREAKDOWNS.map((item) => {
            const active = item.id === selectedBreakdownId;
            return (
              <button
                key={item.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setSelectedBreakdownId(item.id)}
                className={`min-h-10 rounded-sm border px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-cacao ${
                  active
                    ? 'border-cacao bg-paper text-cacao-deep'
                    : 'border-parchment bg-transparent text-ink-muted hover:bg-paper/70 hover:text-ink'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Visual clause diagram */}
        <div className="mt-6 rounded-sm border border-parchment bg-paper p-6 sm:p-8">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-stretch">
            <div className="flex flex-col justify-between rounded-sm border border-parchment bg-paper p-4 md:col-span-5">
              <span className="text-xs text-ink-subtle">1. Main clause (Hauptsatz)</span>
              <p className="mt-2 font-display text-lg text-ink leading-snug">
                {activeBreakdown.mainClause}
                <span className="font-bold text-cacao">,</span>
              </p>
            </div>

            <div className="flex flex-col justify-between rounded-sm border border-cacao/35 bg-cacao-soft/70 p-4 md:col-span-2">
              <span className="text-xs text-cacao-deep">2. Connector</span>
              <p className="mt-2 font-display text-lg font-semibold text-cacao-deep">
                {activeBreakdown.connector}
              </p>
            </div>

            <div className="flex flex-col justify-between rounded-sm border border-parchment bg-linen/70 p-4 md:col-span-3">
              <span className="text-xs text-ink-subtle">3. Middle field</span>
              <p className="mt-2 font-display text-lg text-ink leading-snug">
                {activeBreakdown.middleField}
              </p>
            </div>

            <div className="flex flex-col justify-between rounded-sm border border-grove/35 bg-grove-soft p-4 md:col-span-2">
              <span className="text-xs text-grove">4. Verb at end</span>
              <p className="mt-2 font-display text-lg font-semibold text-grove">
                {activeBreakdown.verbEnd}
                <span className="text-ink">.</span>
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-3 border-t border-parchment pt-5 md:flex-row md:items-baseline md:justify-between">
            <p className="text-sm italic text-ink-muted">“{activeBreakdown.english}”</p>
            <p className="max-w-xl text-sm leading-relaxed text-ink">
              {activeBreakdown.explanation}
            </p>
          </div>
        </div>

        {/* Practice check */}
        <div className="mt-14">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-parchment pb-4">
            <div>
              <h3 className="font-display text-2xl font-semibold text-ink">
                Try placing the verb
              </h3>
              <p className="mt-1 text-sm text-ink-muted">
                Tap the blank slot where the bold verb belongs in each subordinate clause.
              </p>
            </div>
            {answeredCount > 0 && (
              <button
                type="button"
                onClick={handleResetPractice}
                className="inline-flex min-h-10 items-center gap-1.5 rounded-sm border border-parchment bg-paper px-3.5 py-2 text-xs font-medium text-ink-muted whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-ink cursor-pointer focus-visible:outline-2 focus-visible:outline-cacao"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset practice</span>
              </button>
            )}
          </div>

          <div className="divide-y divide-parchment">
            {VERB_PRACTICE_ITEMS.map((item, idx) => {
              const chosenSlot = selectedSlots[item.id];
              const isCorrect = chosenSlot === item.correctSlotIndex;
              const isAnswered = chosenSlot !== undefined;

              const slots: Array<{ label: string; slotIndex: number }> = [
                { label: 'before ' + item.middleWords[0], slotIndex: 0 },
                { label: 'after ' + item.middleWords[0], slotIndex: 1 },
                { label: 'after ' + item.middleWords[1], slotIndex: 2 },
                { label: 'at the end', slotIndex: 3 },
              ];

              return (
                <div key={item.id} className="py-7">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="text-sm text-ink-subtle tabular-nums">
                      0{idx + 1}. Place <strong className="font-semibold text-grove">{item.targetVerb}</strong>
                    </p>
                    <p className="text-xs italic text-ink-subtle">{item.english}</p>
                  </div>

                  {/* Interactive sentence strip with clickable slots */}
                  <div className="mt-4 flex flex-wrap items-center gap-2 text-base leading-relaxed text-ink">
                    <span>{item.promptBefore}</span>
                    <span className="rounded-xs bg-cacao-soft px-1.5 py-0.5 font-semibold text-cacao-deep">
                      {item.connector}
                    </span>

                    {item.middleWords.map((word, wordIdx) => (
                      <span key={wordIdx} className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleChooseSlot(item.id, wordIdx)}
                          aria-label={`Place ${item.targetVerb} ${slots[wordIdx].label}`}
                          className={`min-h-8 min-w-8 rounded-xs border px-2 text-xs font-mono transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-cacao ${
                            chosenSlot === wordIdx
                              ? 'border-cacao bg-cacao-soft text-cacao-deep font-medium'
                              : 'border-dashed border-parchment bg-paper text-ink-subtle hover:border-cacao hover:text-ink'
                          }`}
                        >
                          {chosenSlot === wordIdx ? item.targetVerb : '___'}
                        </button>
                        <span>{word}</span>
                      </span>
                    ))}

                    <button
                      type="button"
                      onClick={() => handleChooseSlot(item.id, 3)}
                      aria-label={`Place ${item.targetVerb} at the end`}
                      className={`min-h-8 min-w-10 rounded-xs border px-2.5 text-xs font-medium transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-grove ${
                        chosenSlot === 3
                          ? 'border-grove bg-grove-soft text-grove font-semibold'
                          : 'border-dashed border-parchment bg-paper text-ink-subtle hover:border-grove hover:text-ink'
                      }`}
                    >
                      {chosenSlot === 3 ? item.targetVerb : '___'}
                    </button>
                    <span>.</span>
                  </div>

                  {isAnswered && (
                    <p
                      className={`mt-3 flex items-center gap-2 text-sm ${
                        isCorrect ? 'text-grove' : 'text-cacao-deep'
                      }`}
                    >
                      {isCorrect && <Check className="h-4 w-4 shrink-0" aria-hidden="true" />}
                      <span>
                        {isCorrect
                          ? `Correct — "${item.targetVerb}" moves all the way to the end of the damit clause.`
                          : `Not quite yet. ${item.hint}`}
                      </span>
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
