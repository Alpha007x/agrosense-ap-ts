import { Sprout, Info, Table2, Compass, MessageSquareText } from 'lucide-react';
import { Language, UI_COPY } from '../data/agrosenseData';

export type ActiveView = 'recommendations' | 'explorer';

interface AppHeaderProps {
  lang: Language;
  onLangChange: (lang: Language) => void;
  activeView: ActiveView;
  onViewChange: (view: ActiveView) => void;
  onOpenSources: () => void;
  onOpenChat: () => void;
}

export function AppHeader({
  lang,
  onLangChange,
  activeView,
  onViewChange,
  onOpenSources,
  onOpenChat,
}: AppHeaderProps) {
  const t = UI_COPY[lang];

  return (
    <header className="sticky top-0 z-30 bg-card-surface border-b border-border-subtle">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Brand Zone */}
        <button
          type="button"
          onClick={() => onViewChange('recommendations')}
          className="flex items-center gap-3 text-left shrink-0 cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-forest rounded-[10px]"
        >
          <span className="w-9 h-9 rounded-[10px] bg-brand-forest text-white flex items-center justify-center shrink-0 transition-colors group-hover:bg-brand-forest-hover">
            <Sprout className="w-5 h-5" strokeWidth={1.8} />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-[17px] font-bold tracking-tight text-text-main whitespace-nowrap">
              AgroSense AP-TS
            </span>
            <span className="hidden sm:block text-[12px] font-medium text-text-muted whitespace-nowrap">
              {t.brandSubtitle}
            </span>
          </span>
        </button>

        {/* Primary View Navigation */}
        <nav
          aria-label="Primary navigation"
          className="flex items-center gap-1 p-1 rounded-[10px] bg-surface-subtle border border-border-subtle shrink-0"
        >
          <button
            type="button"
            onClick={() => onViewChange('recommendations')}
            aria-current={activeView === 'recommendations' ? 'page' : undefined}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[8px] text-[13px] font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              activeView === 'recommendations'
                ? 'bg-brand-forest text-white'
                : 'text-text-muted hover:text-text-main hover:bg-card-surface/70'
            }`}
          >
            <Compass className="w-4 h-4 shrink-0" strokeWidth={1.8} />
            <span className="hidden md:inline">{t.navRecommend}</span>
            <span className="md:hidden">{lang === 'en' ? 'Crops' : 'పంటలు'}</span>
          </button>
          <button
            type="button"
            onClick={() => onViewChange('explorer')}
            aria-current={activeView === 'explorer' ? 'page' : undefined}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[8px] text-[13px] font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              activeView === 'explorer'
                ? 'bg-brand-forest text-white'
                : 'text-text-muted hover:text-text-main hover:bg-card-surface/70'
            }`}
          >
            <Table2 className="w-4 h-4 shrink-0" strokeWidth={1.8} />
            <span className="hidden md:inline">{t.navExplorer}</span>
            <span className="md:hidden">{lang === 'en' ? 'Dataset' : 'డేటాసెట్'}</span>
          </button>
        </nav>

        {/* Actions Zone */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenChat}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[10px] bg-harvest-amber-soft border border-harvest-amber/40 text-harvest-amber-ink hover:bg-[#F7E9CA] text-[13px] font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
          >
            <MessageSquareText className="w-4 h-4 shrink-0" strokeWidth={1.9} />
            <span>{lang === 'te' ? 'సలహా అడగండి' : 'Ask Advisor'}</span>
          </button>

          <button
            type="button"
            onClick={onOpenSources}
            className="hidden lg:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[10px] border border-border-subtle bg-card-surface text-text-muted hover:text-text-main hover:border-border-strong text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer"
          >
            <Info className="w-4 h-4 shrink-0" strokeWidth={1.8} />
            <span>{t.dataSources}</span>
          </button>

          <button
            type="button"
            onClick={onOpenSources}
            aria-label={t.dataSources}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-[10px] border border-border-subtle bg-card-surface text-text-muted hover:text-text-main transition-colors cursor-pointer"
          >
            <Info className="w-4 h-4" strokeWidth={1.8} />
          </button>

          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex items-center p-1 rounded-[10px] bg-surface-subtle border border-border-subtle shrink-0"
          >
            <button
              type="button"
              onClick={() => onLangChange('en')}
              className={`px-2.5 py-1 rounded-[7px] text-[12px] font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                lang === 'en'
                  ? 'bg-brand-forest text-white'
                  : 'text-text-muted hover:text-text-main'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onLangChange('te')}
              className={`px-2.5 py-1 rounded-[7px] text-[12px] font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                lang === 'te'
                  ? 'bg-brand-forest text-white'
                  : 'text-text-muted hover:text-text-main'
              }`}
            >
              తెలుగు
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
