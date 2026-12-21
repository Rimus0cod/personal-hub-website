import { useId, useRef, useState, type KeyboardEvent } from 'react';
import { AnimatePresence, LazyMotion, domAnimation, m, useReducedMotion } from 'motion/react';
import {
  Activity,
  Camera,
  Dumbbell,
  Timer,
  Utensils,
} from 'lucide-react';
import type { MediaAsset } from '@/config/media';
import type { Locale } from '@/i18n';
import type { ShowcaseTab } from '@/i18n/types';

export type ShowcaseKind = 'workouts' | 'gymMode' | 'nutrition' | 'progress';

interface MediaShowcaseProps {
  locale: Locale;
  kind: ShowcaseKind;
  tabs: readonly [ShowcaseTab, ShowcaseTab, ShowcaseTab];
  assets: readonly [MediaAsset, MediaAsset, MediaAsset];
  pendingAssetLabel: string;
  tablistLabel: string;
}

function ShowcaseIcon({ kind }: { kind: ShowcaseKind }) {
  switch (kind) {
    case 'workouts':
      return <Dumbbell size={26} aria-hidden="true" />;
    case 'gymMode':
      return <Timer size={26} aria-hidden="true" />;
    case 'nutrition':
      return <Utensils size={26} aria-hidden="true" />;
    case 'progress':
      return <Activity size={26} aria-hidden="true" />;
  }
}

export default function MediaShowcase({
  locale,
  kind,
  tabs,
  assets,
  pendingAssetLabel,
  tablistLabel,
}: MediaShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const baseId = useId();
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const lastIndex = tabs.length - 1;
    let nextIndex: number | null = null;

    if (event.key === 'ArrowRight') nextIndex = index === lastIndex ? 0 : index + 1;
    else if (event.key === 'ArrowLeft') nextIndex = index === 0 ? lastIndex : index - 1;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = lastIndex;

    if (nextIndex === null) return;
    event.preventDefault();
    setActiveIndex(nextIndex);
    tabRefs.current[nextIndex]?.focus();
  };

  const activeTab = tabs[activeIndex] ?? tabs[0];
  const activeAsset = assets[activeIndex] ?? assets[0];

  return (
    <LazyMotion features={domAnimation}>
      <div className="rounded-2xl border border-border bg-surface p-3 sm:p-4">
        <div
          role="tablist"
          aria-label={tablistLabel}
          className="mb-3 grid grid-cols-3 gap-1.5 rounded-xl border border-border bg-bg p-1"
        >
          {tabs.map((tab, index) => {
            const selected = index === activeIndex;
            return (
              <button
                key={tab.id}
                ref={(node) => {
                  tabRefs.current[index] = node;
                }}
                id={`${baseId}-tab-${tab.id}`}
                type="button"
                role="tab"
                tabIndex={selected ? 0 : -1}
                aria-selected={selected}
                aria-controls={`${baseId}-panel-${tab.id}`}
                onClick={() => setActiveIndex(index)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
                className={`min-h-[44px] rounded-lg px-2 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  selected
                    ? 'bg-accent text-[#080D16]'
                    : 'text-text-secondary hover:bg-surface hover:text-text-primary'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div
          id={`${baseId}-panel-${activeTab.id}`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${activeTab.id}`}
          className="relative overflow-hidden rounded-xl border border-border bg-bg"
        >
          <AnimatePresence initial={false} mode="wait">
            <m.div
              key={activeTab.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="p-4 sm:p-6"
            >
              {activeAsset.src ? (
                <div className="space-y-4">
                  <div className="mx-auto max-w-[270px] overflow-hidden rounded-[1.5rem] border border-border bg-surface p-2 shadow-xl sm:max-w-[300px]">
                    <img
                      src={activeAsset.src}
                      alt={activeAsset.alt[locale]}
                      width={activeAsset.width}
                      height={activeAsset.height}
                      loading="lazy"
                      decoding="async"
                      className="h-auto w-full rounded-[1.1rem] border border-border/80"
                    />
                  </div>
                  <p className="text-center text-sm text-text-secondary">{activeTab.caption}</p>
                </div>
              ) : (
                <div className="flex min-h-[260px] flex-col justify-between gap-6 rounded-xl border border-dashed border-border-strong bg-[radial-gradient(circle_at_top,rgba(96,165,250,0.08),transparent_65%)] p-5 sm:min-h-[300px] sm:p-6">
                  <div className="flex items-center justify-between gap-3">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-accent/25 bg-accent-soft text-accent">
                      <ShowcaseIcon kind={kind} />
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-text-secondary">
                      <Camera size={13} aria-hidden="true" />
                      <span>{pendingAssetLabel}</span>
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h4 className="text-base font-bold text-text-primary sm:text-lg">
                      {activeTab.label}
                    </h4>
                    <p className="text-sm leading-relaxed text-text-secondary">
                      {activeTab.caption}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3 text-xs text-text-muted">
                    <code className="rounded bg-surface px-2 py-1 font-mono text-[11px] text-accent">
                      {activeTab.assetSlot}
                    </code>
                    <span>9:16 / 16:10 · WebP</span>
                  </div>
                </div>
              )}
            </m.div>
          </AnimatePresence>
        </div>
      </div>
    </LazyMotion>
  );
}
