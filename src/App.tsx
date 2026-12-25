import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, MessageSquareText } from 'lucide-react';
import {
  CROPS,
  CropVariety,
  DISTRICT_BASELINES,
  FieldFilters,
  Language,
  RankedCrop,
  UI_COPY,
  computeSuitability,
} from './data/agrosenseData';
import { ActiveView, AppHeader } from './components/AppHeader';
import { FilterSidebar } from './components/FilterSidebar';
import { RecommendationsView } from './components/RecommendationsView';
import { DatasetExplorerView } from './components/DatasetExplorerView';
import { CropDetailModal } from './components/CropDetailModal';
import { DataSourcesModal } from './components/DataSourcesModal';
import { AgroChatDrawer } from './components/AgroChatDrawer';

const DEFAULT_FILTERS: FieldFilters = {
  state: 'Andhra Pradesh',
  district: 'Guntur',
  season: 'Kharif',
  soil: 'Black Cotton',
  ph: 6.8,
  temp: 29,
  rainfall: 880,
  humidity: 72,
};

const DEFAULT_COMPARE_IDS = ['cotton-bt', 'chilli-guntur', 'redgram-lrg52'];

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('agrosense_lang');
      return saved === 'te' ? 'te' : 'en';
    } catch {
      return 'en';
    }
  });

  const [activeView, setActiveView] = useState<ActiveView>('recommendations');
  const [filters, setFilters] = useState<FieldFilters>(DEFAULT_FILTERS);
  const [selectedCompareIds, setSelectedCompareIds] = useState<string[]>(DEFAULT_COMPARE_IDS);
  const [focusCropId, setFocusCropId] = useState<string>('cotton-bt');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [sourcesOpen, setSourcesOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [detailCrop, setDetailCrop] = useState<CropVariety | RankedCrop | null>(null);
  const [baselineNotice, setBaselineNotice] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem('agrosense_lang', lang);
    } catch {
      // ignore storage failure in restricted frames
    }
  }, [lang]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDetailCrop(null);
        setSourcesOpen(false);
        setMobileFiltersOpen(false);
        setChatOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const rankedCrops = useMemo(() => {
    return CROPS.map((crop) => computeSuitability(crop, filters))
      .sort((a, b) => b.score - a.score)
      .slice(0, 4);
  }, [filters]);

  const effectiveFocusCropId = useMemo(() => {
    if (rankedCrops.some((c) => c.id === focusCropId)) return focusCropId;
    return rankedCrops[0]?.id ?? '';
  }, [rankedCrops, focusCropId]);

  const handleFiltersChange = (next: FieldFilters) => {
    setFilters(next);
    setBaselineNotice(null);
  };

  const handleAutoFillBaseline = () => {
    const baseline = DISTRICT_BASELINES[filters.district];
    if (!baseline) return;
    const seasonal = baseline.seasons[filters.season];
    setFilters({
      ...filters,
      soil: baseline.soil,
      ph: baseline.ph,
      temp: seasonal.temp,
      rainfall: seasonal.rainfall,
      humidity: seasonal.humidity,
    });
    setBaselineNotice(
      lang === 'te'
        ? `${filters.district} (${filters.season}) చారిత్రక సగటు లోడ్ చేయబడింది`
        : `Loaded ${filters.district} ${filters.season} baseline`
    );
  };

  const handleResetFilters = () => {
    setFilters(DEFAULT_FILTERS);
    setSelectedCompareIds(DEFAULT_COMPARE_IDS);
    setFocusCropId('cotton-bt');
    setBaselineNotice(null);
  };

  const handleToggleCompare = (id: string) => {
    setSelectedCompareIds((prev) => {
      if (prev.includes(id)) {
        if (prev.length <= 1) return prev;
        return prev.filter((item) => item !== id);
      }
      if (prev.length >= 3) {
        return [...prev.slice(1), id];
      }
      return [...prev, id];
    });
  };

  const handleViewChange = (view: ActiveView) => {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const t = UI_COPY[lang];

  return (
    <div className="min-h-screen flex flex-col bg-page-bg text-text-main">
      <AppHeader
        lang={lang}
        onLangChange={setLang}
        activeView={activeView}
        onViewChange={handleViewChange}
        onOpenSources={() => setSourcesOpen(true)}
        onOpenChat={() => setChatOpen(true)}
      />

      {activeView === 'recommendations' ? (
        <div className="flex-1 w-full max-w-[1440px] mx-auto px-4 sm:px-6 py-6 grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-6 items-start">
          <FilterSidebar
            lang={lang}
            filters={filters}
            onChange={handleFiltersChange}
            onAutoFillBaseline={handleAutoFillBaseline}
            onReset={handleResetFilters}
            baselineLoadedNotice={baselineNotice}
            mobileOpen={mobileFiltersOpen}
            onMobileClose={() => setMobileFiltersOpen(false)}
          />

          <RecommendationsView
            lang={lang}
            filters={filters}
            rankedCrops={rankedCrops}
            selectedCompareIds={selectedCompareIds}
            onToggleCompare={handleToggleCompare}
            focusCropId={effectiveFocusCropId}
            onFocusCrop={setFocusCropId}
            onOpenCropDetail={(crop) => setDetailCrop(crop)}
            onOpenMobileFilters={() => setMobileFiltersOpen(true)}
            onOpenExplorer={() => handleViewChange('explorer')}
          />
        </div>
      ) : (
        <div className="flex-1 w-full max-w-[1440px] mx-auto px-4 sm:px-6 py-6">
          <DatasetExplorerView
            lang={lang}
            onOpenCropDetail={(crop) => setDetailCrop(crop)}
            onBackToRecommendations={() => handleViewChange('recommendations')}
          />
        </div>
      )}

      <footer className="bg-card-surface border-t border-border-subtle mt-10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-3 text-[13px]">
          <span className="text-text-muted">{t.footerNote}</span>
          {activeView === 'recommendations' ? (
            <button
              type="button"
              onClick={() => handleViewChange('explorer')}
              className="inline-flex items-center gap-1.5 font-semibold text-brand-forest hover:text-brand-forest-hover cursor-pointer"
            >
              <span>{t.navExplorer}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => handleViewChange('recommendations')}
              className="inline-flex items-center gap-1.5 font-semibold text-brand-forest hover:text-brand-forest-hover cursor-pointer"
            >
              <span>{t.backToRecommend}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </footer>

      {sourcesOpen && (
        <DataSourcesModal lang={lang} onClose={() => setSourcesOpen(false)} />
      )}

      {detailCrop && (
        <CropDetailModal
          crop={detailCrop}
          lang={lang}
          onClose={() => setDetailCrop(null)}
        />
      )}

      {!chatOpen && (
        <button
          type="button"
          onClick={() => setChatOpen(true)}
          aria-label={lang === 'te' ? 'AgroSense సలహాదారు చాట్ తెరవండి' : 'Open AgroSense Advisor chat'}
          className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2 px-4 py-3 rounded-full bg-brand-forest hover:bg-brand-forest-hover text-white text-[13.5px] font-semibold shadow-lg transition-transform hover:scale-[1.03] cursor-pointer"
        >
          <MessageSquareText className="w-4 h-4 shrink-0" strokeWidth={2} />
          <span>{lang === 'te' ? 'సలహాదారు' : 'Ask Advisor'}</span>
        </button>
      )}

      <AgroChatDrawer
        open={chatOpen}
        onClose={() => setChatOpen(false)}
        lang={lang}
        filters={filters}
      />
    </div>
  );
}
