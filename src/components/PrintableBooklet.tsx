import {
  COCOA_SCENES,
  COCOA_VOCABULARY,
  COVER_IMAGE_PATH,
  SERIES_GRAMMAR_RULE,
} from '../data/booklets';

export function PrintableBooklet() {
  const vocabById = new Map(COCOA_VOCABULARY.map((item) => [item.id, item]));

  return (
    <div className="hidden print-only text-ink">
      {/* Cover */}
      <div className="print-page-break flex min-h-[250mm] flex-col items-center justify-between border border-parchment p-10 text-center">
        <div>
          <p className="font-mono text-xs tracking-widest text-ink-subtle">
            KLANGBUCH · BOOKLET 01 · CULTURE SERIES
          </p>
          <h1 className="mt-4 font-display text-5xl font-semibold text-ink">
            Die Reise der Kakaobohne
          </h1>
          <p className="mt-2 text-lg italic text-ink-muted">
            The Journey of the Cocoa Bean
          </p>
        </div>

        <img
          src={COVER_IMAGE_PATH}
          alt="Morning cocoa harvest in Ghana"
          className="my-6 max-h-[145mm] w-auto border border-parchment object-contain"
        />

        <div className="w-full border border-parchment bg-linen p-5">
          <p className="font-mono text-xs text-cacao">damit · {SERIES_GRAMMAR_RULE}</p>
          <p className="mt-2 font-display text-xl text-ink">
            Die Kakaobohnen werden getrocknet, damit sie ihr Aroma behalten.
          </p>
          <p className="mt-1 text-sm italic text-ink-muted">
            The cocoa beans are dried so that they keep their aroma.
          </p>
        </div>
      </div>

      {/* Story Scenes */}
      {COCOA_SCENES.map((scene) => (
        <div
          key={scene.sceneNumber}
          className="print-page-break flex min-h-[250mm] flex-col justify-between border border-parchment p-8"
        >
          <div>
            <div className="flex items-center justify-between border-b border-parchment pb-3 font-mono text-xs text-ink-subtle">
              <span>KLANGBUCH · KAKAOANBAU</span>
              <span>Scene {scene.sceneNumber} of {COCOA_SCENES.length}</span>
            </div>

            <img
              src={scene.imagePath}
              alt={scene.imageAlt}
              className="mt-5 aspect-[4/3] w-full border border-parchment object-cover"
            />
            <p className="mt-2 text-xs italic text-ink-subtle">{scene.caption}</p>

            <h2 className="mt-6 font-display text-3xl font-semibold text-ink">
              {scene.germanTitle}
            </h2>
            <p className="text-sm italic text-ink-muted">{scene.englishTitle}</p>

            <div className="mt-5 space-y-4">
              {scene.sentences.map((s, i) => (
                <div key={i}>
                  <p className="text-base leading-relaxed text-ink">
                    {s.segments.map((seg, si) => {
                      if (seg.kind === 'connector') {
                        return (
                          <strong
                            key={si}
                            className="bg-cacao-soft px-1 font-semibold text-cacao-deep underline"
                          >
                            {seg.text}
                          </strong>
                        );
                      }
                      if (seg.kind === 'verb-end') {
                        return (
                          <strong
                            key={si}
                            className="bg-grove-soft px-1 font-semibold text-grove underline"
                          >
                            {seg.text}
                          </strong>
                        );
                      }
                      return <span key={si}>{seg.text}</span>;
                    })}
                  </p>
                  <p className="text-sm italic text-ink-muted">{s.english}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 border-t border-parchment pt-3 text-xs text-ink-muted">
            {scene.focusVocabIds
              .map((id) => vocabById.get(id))
              .filter(Boolean)
              .map((w) => `${w!.displayWord} (${w!.english})`)
              .join(' · ')}
          </div>
        </div>
      ))}

      {/* Glossary */}
      <div className="min-h-[250mm] border border-parchment p-8">
        <h2 className="font-display text-3xl font-semibold text-ink">
          Grammar & Vocabulary Reference
        </h2>
        <p className="mt-2 text-sm text-ink-muted">{SERIES_GRAMMAR_RULE}</p>
        <p className="mt-4 border border-parchment bg-linen p-4 font-display text-lg text-ink">
          Die Kakaobohnen werden getrocknet, <strong className="text-cacao-deep">damit</strong> sie ihr Aroma <strong className="text-grove">behalten</strong>.
        </p>

        <div className="mt-8 grid grid-cols-2 gap-x-8 gap-y-4 text-sm">
          {COCOA_VOCABULARY.map((word) => (
            <div key={word.id} className="border-b border-parchment pb-2">
              <p className="font-display font-semibold text-ink">
                {word.displayWord} — <span className="font-body font-normal text-ink-muted">{word.english}</span>
              </p>
              <p className="font-mono text-[11px] text-ink-subtle">
                {word.plural ? `${word.plural} · ` : ''}/{word.pronunciation}/
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
