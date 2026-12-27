import { useEffect, useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  BookOpen,
  Volume2,
  Square,
} from 'lucide-react';
import {
  COCOA_SCENES,
  COCOA_VOCABULARY,
  type StoryScene,
  type VocabItem,
} from '../data/booklets';
import { ArtFrame } from './ArtFrame';

interface StoryReaderProps {
  activeSceneIndex: number;
  onChangeScene: (index: number) => void;
}

export function StoryReader({ activeSceneIndex, onChangeScene }: StoryReaderProps) {
  const [viewMode, setViewMode] = useState<'spread' | 'gallery'>('spread');
  const [showEnglish, setShowEnglish] = useState(true);
  const [highlightGrammar, setHighlightGrammar] = useState(true);
  const [selectedVocabId, setSelectedVocabId] = useState<string>('damit');
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(false);

  const vocabById = useMemo(() => {
    const map = new Map<string, VocabItem>();
    for (const item of COCOA_VOCABULARY) {
      map.set(item.id, item);
    }
    return map;
  }, []);

  const currentScene: StoryScene = COCOA_SCENES[activeSceneIndex] ?? COCOA_SCENES[0];
  const selectedVocab = vocabById.get(selectedVocabId) ?? COCOA_VOCABULARY[0];

  useEffect(() => {
    setSpeechSupported(typeof window !== 'undefined' && 'speechSynthesis' in window);
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  }, [activeSceneIndex]);

  useEffect(() => {
    if (viewMode !== 'spread') return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (
        event.target instanceof HTMLInputElement ||
        event.target instanceof HTMLTextAreaElement ||
        event.target instanceof HTMLButtonElement
      ) {
        return;
      }
      if (event.key === 'ArrowRight' && activeSceneIndex < COCOA_SCENES.length - 1) {
        onChangeScene(activeSceneIndex + 1);
      } else if (event.key === 'ArrowLeft' && activeSceneIndex > 0) {
        onChangeScene(activeSceneIndex - 1);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeSceneIndex, onChangeScene, viewMode]);

  const handleReadAloud = (scene: StoryScene) => {
    if (!speechSupported) return;
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    const fullText = `${scene.germanTitle}. ${scene.sentences.map((s) => s.german).join(' ')}`;
    const utterance = new SpeechSynthesisUtterance(fullText);
    utterance.lang = 'de-DE';
    utterance.rate = 0.88;
    const voices = window.speechSynthesis.getVoices();
    const germanVoice = voices.find((v) => v.lang.toLowerCase().startsWith('de'));
    if (germanVoice) {
      utterance.voice = germanVoice;
    }
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const renderSentenceText = (scene: StoryScene, isFirstParagraph: boolean) =>
    scene.sentences.map((sentence, sentenceIdx) => (
      <div
        key={`${scene.sceneNumber}-${sentenceIdx}`}
        className={sentenceIdx > 0 ? 'mt-5' : ''}
      >
        <p
          className={`text-[1.06rem] leading-[1.85] text-ink ${
            isFirstParagraph && sentenceIdx === 0 ? 'booklet-dropcap' : ''
          }`}
        >
          {sentence.segments.map((seg, segIdx) => {
            if (highlightGrammar && seg.kind === 'connector') {
              return (
                <button
                  key={segIdx}
                  type="button"
                  onClick={() => seg.vocabId && setSelectedVocabId(seg.vocabId)}
                  className="mx-[1px] inline rounded-xs bg-cacao-soft px-1 py-0.5 font-semibold text-cacao-deep underline decoration-cacao/60 decoration-2 underline-offset-4 transition-colors duration-150 hover:bg-cacao/20 focus-visible:outline-2 focus-visible:outline-cacao cursor-pointer"
                >
                  {seg.text}
                </button>
              );
            }

            if (highlightGrammar && seg.kind === 'verb-end') {
              return (
                <span
                  key={segIdx}
                  className="font-semibold text-grove underline decoration-grove/70 decoration-2 underline-offset-4"
                >
                  {seg.vocabId ? (
                    <button
                      type="button"
                      onClick={() => setSelectedVocabId(seg.vocabId!)}
                      className="cursor-pointer focus-visible:outline-2 focus-visible:outline-grove"
                    >
                      {seg.text}
                    </button>
                  ) : (
                    seg.text
                  )}
                </span>
              );
            }

            if (highlightGrammar && seg.kind === 'comma') {
              return (
                <span key={segIdx} className="font-bold text-cacao">
                  {seg.text}
                </span>
              );
            }

            if (seg.vocabId) {
              const isSelected = seg.vocabId === selectedVocabId;
              return (
                <button
                  key={segIdx}
                  type="button"
                  onClick={() => setSelectedVocabId(seg.vocabId!)}
                  className={`inline cursor-pointer rounded-xs border-b transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-cacao ${
                    isSelected
                      ? 'border-cacao bg-cacao-soft/80 text-ink'
                      : 'border-parchment hover:border-cacao hover:bg-linen'
                  }`}
                >
                  {seg.text}
                </button>
              );
            }

            return <span key={segIdx}>{seg.text}</span>;
          })}
        </p>

        {showEnglish && (
          <p className="mt-1.5 text-sm italic leading-relaxed text-ink-muted">
            {sentence.english}
          </p>
        )}
      </div>
    ));

  return (
    <section
      id="story"
      aria-labelledby="story-heading"
      className="border-t border-parchment py-16 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        {/* Section header and reading controls */}
        <div className="flex flex-col gap-6 border-b border-parchment pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs tracking-wide text-ink-subtle">
              Booklet 01 · Five illustrated scenes · Tap any underlined word for a note
            </p>
            <h2
              id="story-heading"
              className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl text-balance"
            >
              Read the story
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* View mode segmented toggle */}
            <div
              role="group"
              aria-label="Reader layout"
              className="inline-flex items-center rounded-sm border border-parchment bg-linen p-1"
            >
              <button
                type="button"
                onClick={() => setViewMode('spread')}
                className={`inline-flex min-h-9 items-center gap-1.5 rounded-xs px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-cacao ${
                  viewMode === 'spread'
                    ? 'bg-paper text-ink shadow-xs'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Single page</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('gallery')}
                className={`inline-flex min-h-9 items-center gap-1.5 rounded-xs px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-cacao ${
                  viewMode === 'gallery'
                    ? 'bg-paper text-ink shadow-xs'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
                <span>All pages</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => setShowEnglish((prev) => !prev)}
              aria-pressed={showEnglish}
              className={`min-h-10 rounded-sm border px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-cacao ${
                showEnglish
                  ? 'border-cacao/40 bg-cacao-soft/60 text-cacao-deep'
                  : 'border-parchment bg-paper text-ink-muted hover:text-ink'
              }`}
            >
              English: {showEnglish ? 'On' : 'Off'}
            </button>

            <button
              type="button"
              onClick={() => setHighlightGrammar((prev) => !prev)}
              aria-pressed={highlightGrammar}
              className={`min-h-10 rounded-sm border px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-cacao ${
                highlightGrammar
                  ? 'border-grove/40 bg-grove-soft text-grove'
                  : 'border-parchment bg-paper text-ink-muted hover:text-ink'
              }`}
            >
              Grammar marks: {highlightGrammar ? 'On' : 'Off'}
            </button>
          </div>
        </div>

        {/* Single-page interactive spread */}
        {viewMode === 'spread' ? (
          <div className="mt-10">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
              {/* Illustration column */}
              <div className="flex flex-col lg:col-span-7">
                <ArtFrame
                  src={currentScene.imagePath}
                  alt={currentScene.imageAlt}
                  aspectClass="aspect-[4/3]"
                  className="w-full"
                  priority
                />
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-ink-subtle">
                  <figcaption className="italic">{currentScene.caption}</figcaption>
                  <span className="font-mono tabular-nums">
                    Page {currentScene.sceneNumber + 1} of {COCOA_SCENES.length + 1}
                  </span>
                </div>
              </div>

              {/* Narrative & margin note column */}
              <div className="flex flex-col justify-between gap-8 lg:col-span-5">
                <div>
                  <div className="flex items-start justify-between gap-4 border-b border-parchment pb-4">
                    <div>
                      <p className="text-xs text-ink-subtle tabular-nums">
                        Scene {currentScene.sceneNumber} · {currentScene.timeOfDay}
                      </p>
                      <h3 className="mt-1 font-display text-2xl font-semibold text-ink">
                        {currentScene.germanTitle}
                      </h3>
                      <p className="mt-0.5 text-sm text-ink-muted">
                        {currentScene.englishTitle}
                      </p>
                    </div>
                    {speechSupported && (
                      <button
                        type="button"
                        onClick={() => handleReadAloud(currentScene)}
                        className="inline-flex min-h-10 items-center gap-1.5 rounded-sm border border-parchment bg-linen px-3 py-2 text-xs font-medium text-ink whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-cacao/40 hover:bg-cacao-soft cursor-pointer focus-visible:outline-2 focus-visible:outline-cacao"
                      >
                        {isSpeaking ? (
                          <Square className="h-3.5 w-3.5 fill-current text-cacao" aria-hidden="true" />
                        ) : (
                          <Volume2 className="h-3.5 w-3.5 text-cacao" aria-hidden="true" />
                        )}
                        <span>{isSpeaking ? 'Stop' : 'Listen'}</span>
                      </button>
                    )}
                  </div>

                  {/* German story text */}
                  <div className="mt-6">{renderSentenceText(currentScene, true)}</div>

                  {/* Subtle legend when grammar highlights are on */}
                  {highlightGrammar && (
                    <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-1 border-t border-parchment pt-4 text-xs text-ink-subtle">
                      <span>
                        <span className="font-semibold text-cacao-deep underline decoration-cacao/60 decoration-2 underline-offset-2">
                          damit
                        </span>{' '}
                        = connector
                      </span>
                      <span>
                        <span className="font-semibold text-grove underline decoration-grove/70 decoration-2 underline-offset-2">
                          verb
                        </span>{' '}
                        = sent to end
                      </span>
                    </div>
                  )}
                </div>

                {/* Selected word note */}
                <div className="rounded-sm border border-parchment bg-linen p-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-display text-lg font-semibold text-ink">
                      {selectedVocab.displayWord}
                    </p>
                    <p className="text-xs text-ink-subtle">
                      {selectedVocab.english} · /{selectedVocab.pronunciation}/
                    </p>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {selectedVocab.note}
                  </p>
                  {selectedVocab.plural && (
                    <p className="mt-2 text-xs text-ink-subtle">
                      Plural: {selectedVocab.plural}
                    </p>
                  )}

                  {/* Quick focus word selectors for current scene */}
                  <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-parchment/80 pt-3">
                    {currentScene.focusVocabIds.map((id) => {
                      const word = vocabById.get(id);
                      if (!word) return null;
                      const active = id === selectedVocabId;
                      return (
                        <button
                          key={id}
                          type="button"
                          onClick={() => setSelectedVocabId(id)}
                          className={`rounded-xs px-2 py-1 text-xs transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-cacao ${
                            active
                              ? 'bg-paper font-semibold text-cacao-deep'
                              : 'text-ink-muted hover:bg-paper/70 hover:text-ink'
                          }`}
                        >
                          {word.german}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Page turner & thumbnail rail */}
            <div className="mt-10 flex flex-col gap-6 border-t border-parchment pt-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => onChangeScene(Math.max(0, activeSceneIndex - 1))}
                  disabled={activeSceneIndex === 0}
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-sm border border-parchment bg-paper px-4 py-2 text-sm text-ink whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-linen disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer focus-visible:outline-2 focus-visible:outline-cacao"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Previous</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onChangeScene(Math.min(COCOA_SCENES.length - 1, activeSceneIndex + 1))
                  }
                  disabled={activeSceneIndex === COCOA_SCENES.length - 1}
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-sm border border-parchment bg-paper px-4 py-2 text-sm text-ink whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-linen disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer focus-visible:outline-2 focus-visible:outline-cacao"
                >
                  <span>Next</span>
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="flex items-center gap-2 overflow-x-auto pb-1">
                {COCOA_SCENES.map((scene, idx) => {
                  const isActive = idx === activeSceneIndex;
                  return (
                    <button
                      key={scene.sceneNumber}
                      type="button"
                      onClick={() => onChangeScene(idx)}
                      aria-label={`Open Scene ${scene.sceneNumber}: ${scene.englishTitle}`}
                      aria-current={isActive ? 'page' : undefined}
                      className={`group flex flex-col items-start gap-1.5 rounded-xs border p-1 transition-colors duration-150 shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-cacao ${
                        isActive
                          ? 'border-cacao bg-cacao-soft/50'
                          : 'border-parchment bg-paper opacity-75 hover:opacity-100'
                      }`}
                    >
                      <div className="h-12 w-16 overflow-hidden rounded-[2px] bg-linen">
                        <img
                          src={scene.imagePath}
                          alt=""
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <span className="px-0.5 font-mono text-[11px] tabular-nums text-ink-muted">
                        0{scene.sceneNumber}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        ) : (
          /* Full booklet vertical gallery view */
          <div className="mt-10 divide-y divide-parchment">
            {COCOA_SCENES.map((scene) => (
              <article
                key={scene.sceneNumber}
                className="grid grid-cols-1 gap-8 py-12 first:pt-2 last:pb-2 lg:grid-cols-12 lg:items-center print-avoid-break"
              >
                <div className="lg:col-span-6">
                  <ArtFrame
                    src={scene.imagePath}
                    alt={scene.imageAlt}
                    aspectClass="aspect-[4/3]"
                  />
                  <p className="mt-2 text-xs italic text-ink-subtle">{scene.caption}</p>
                </div>
                <div className="lg:col-span-6">
                  <p className="text-xs text-ink-subtle tabular-nums">
                    Scene {scene.sceneNumber} · {scene.timeOfDay}
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-semibold text-ink">
                    {scene.germanTitle}
                  </h3>
                  <p className="mt-0.5 text-sm text-ink-muted">{scene.englishTitle}</p>
                  <div className="mt-5">{renderSentenceText(scene, false)}</div>
                  <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-parchment/80 pt-3 text-xs text-ink-subtle">
                    <span>Words:</span>
                    {scene.focusVocabIds.map((id, i) => {
                      const word = vocabById.get(id);
                      if (!word) return null;
                      return (
                        <span key={id}>
                          <strong className="font-medium text-ink">{word.german}</strong> (
                          {word.english}){i < scene.focusVocabIds.length - 1 ? ' ·' : ''}
                        </span>
                      );
                    })}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
