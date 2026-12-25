import { useState } from 'react';
import {
  SlidersHorizontal,
  Droplets,
  FlaskConical,
  Bug,
  Calendar,
  ArrowRight,
  Check,
  Clock,
  ChevronRight,
  ShieldCheck,
  Sprout,
} from 'lucide-react';
import {
  FieldFilters,
  Language,
  MONTHS_EN,
  MONTHS_TE,
  RankedCrop,
  SEASON_LABELS,
  SOIL_LABELS,
  UI_COPY,
} from '../data/agrosenseData';

interface RecommendationsViewProps {
  lang: Language;
  filters: FieldFilters;
  rankedCrops: RankedCrop[];
  selectedCompareIds: string[];
  onToggleCompare: (id: string) => void;
  focusCropId: string;
  onFocusCrop: (id: string) => void;
  onOpenCropDetail: (crop: RankedCrop) => void;
  onOpenMobileFilters: () => void;
  onOpenExplorer: () => void;
}

type AgronomyTab = 'water' | 'fertilizer' | 'pest';

export function RecommendationsView({
  lang,
  filters,
  rankedCrops,
  selectedCompareIds,
  onToggleCompare,
  focusCropId,
  onFocusCrop,
  onOpenCropDetail,
  onOpenMobileFilters,
  onOpenExplorer,
}: RecommendationsViewProps) {
  const t = UI_COPY[lang];
  const isTe = lang === 'te';
  const [agronomyTab, setAgronomyTab] = useState<AgronomyTab>('water');
  const months = isTe ? MONTHS_TE : MONTHS_EN;

  const focusCrop =
    rankedCrops.find((c) => c.id === focusCropId) ?? rankedCrops[0];

  const comparedCrops = rankedCrops.filter((c) =>
    selectedCompareIds.includes(c.id)
  );
  const activeCompare =
    comparedCrops.length > 0 ? comparedCrops : rankedCrops.slice(0, 3);

  const seriesColors = [
    { bg: 'bg-brand-forest', hex: '#1F4E3D' },
    { bg: 'bg-harvest-amber', hex: '#D99B26' },
    { bg: 'bg-accent-leaf', hex: '#4C956C' },
  ];

  const getScoreBadgeClasses = (score: number) => {
    if (score >= 85) {
      return 'bg-accent-leaf-soft text-brand-forest border-accent-leaf/35';
    }
    if (score >= 70) {
      return 'bg-brand-forest-soft text-brand-forest border-brand-forest/25';
    }
    return 'bg-harvest-amber-soft text-harvest-amber-ink border-harvest-amber/40';
  };

  const getReasonClasses = (tone: 'positive' | 'neutral' | 'caution') => {
    if (tone === 'positive') {
      return 'bg-accent-leaf-soft text-brand-forest';
    }
    if (tone === 'caution') {
      return 'bg-harvest-amber-soft text-harvest-amber-ink';
    }
    return 'bg-surface-subtle text-text-muted';
  };

  return (
    <main className="flex flex-col gap-6 min-w-0">
      {/* Context Header */}
      <section className="flex flex-wrap items-start sm:items-end justify-between gap-4 pb-4 border-b border-border-subtle">
        <div className="min-w-0">
          <h1 className="text-[24px] sm:text-[28px] font-bold tracking-tight text-text-main leading-tight text-balance">
            {t.recommendedFor}{' '}
            <span className="text-brand-forest">
              {filters.district}, {filters.state}
            </span>
          </h1>
          <p className="text-[14px] text-text-muted mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1">
            <span>{SEASON_LABELS[filters.season][lang]}</span>
            <span aria-hidden="true">·</span>
            <span>{SOIL_LABELS[filters.soil][lang]}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">pH {filters.ph.toFixed(1)}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{filters.temp} °C</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{filters.rainfall.toLocaleString()} mm</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{filters.humidity}% RH</span>
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenMobileFilters}
            className="lg:hidden inline-flex items-center gap-2 px-3.5 py-2 rounded-[10px] bg-brand-forest text-white text-[13px] font-semibold cursor-pointer"
          >
            <SlidersHorizontal className="w-4 h-4" strokeWidth={1.8} />
            <span>{t.openFilters}</span>
          </button>
          <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-card-surface border border-border-subtle text-[13px] font-semibold text-text-main">
            <ShieldCheck className="w-4 h-4 text-accent-leaf" strokeWidth={2} />
            <span>{t.rankedMatches}</span>
          </span>
        </div>
      </section>

      {/* Top Row: 2-Column Ranked Crop Recommendation Cards */}
      <section aria-labelledby="ranked-heading" className="flex flex-col gap-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 id="ranked-heading" className="text-[18px] font-bold text-text-main">
            {t.rankedMatches}
          </h2>
          <span className="text-[13px] text-text-muted">{t.selectToCompare}</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
          {rankedCrops.map((crop, idx) => {
            const isCompared = selectedCompareIds.includes(crop.id);
            const isFocused = focusCrop?.id === crop.id;

            return (
              <article
                key={crop.id}
                onClick={() => onFocusCrop(crop.id)}
                className={`card-hover h-full bg-card-surface rounded-[15px] p-5 sm:p-6 flex flex-col justify-between gap-4 border cursor-pointer transition-colors ${
                  isFocused
                    ? 'border-brand-forest ring-1 ring-brand-forest/20'
                    : 'border-border-subtle'
                }`}
              >
                {/* Card Top */}
                <div className="flex flex-col gap-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-[12px] font-semibold text-text-muted">
                        #{idx + 1} · {isTe ? crop.categoryTe : crop.category} · {crop.telugu}
                      </p>
                      <h3 className="text-[17px] sm:text-[18px] font-bold text-text-main leading-snug mt-0.5">
                        {crop.name}
                      </h3>
                    </div>

                    {/* Suitability % Pill Badge */}
                    <div
                      className={`shrink-0 flex flex-col items-end px-3 py-1.5 rounded-[12px] border ${getScoreBadgeClasses(
                        crop.score
                      )}`}
                    >
                      <span className="text-[26px] sm:text-[28px] font-extrabold leading-none tracking-tight tabular-nums">
                        {crop.score}%
                      </span>
                      <span className="text-[11px] font-semibold leading-none mt-1">
                        {t.suitability}
                      </span>
                    </div>
                  </div>

                  {/* Quick Reason Tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {crop.reasons.map((r) => (
                      <span
                        key={r.en}
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[12px] font-medium ${getReasonClasses(
                          r.tone
                        )}`}
                      >
                        {isTe ? r.te : r.en}
                      </span>
                    ))}
                  </div>

                  <p className="text-[13.5px] text-text-muted leading-relaxed">
                    {isTe ? crop.noteTe : crop.note}
                  </p>
                </div>

                {/* Card Bottom Metrics & Actions */}
                <div className="flex flex-col gap-3.5 pt-3.5 border-t border-border-subtle">
                  <div className="grid grid-cols-[1.2fr_1fr_1fr] gap-3 items-end">
                    <div>
                      <span className="block text-[11.5px] font-medium text-text-muted">
                        {t.expectedYield}
                      </span>
                      <div className="flex items-baseline gap-1 mt-0.5">
                        <span className="text-[28px] sm:text-[30px] font-extrabold text-text-main leading-none tracking-tight tabular-nums">
                          {crop.yieldQha}
                        </span>
                        <span className="text-[12px] font-semibold text-text-muted">q/ha</span>
                      </div>
                    </div>

                    <div>
                      <span className="flex items-center gap-1 text-[11.5px] font-medium text-text-muted">
                        <Droplets className="w-3 h-3 text-accent-leaf" />
                        {t.waterNeed}
                      </span>
                      <span className="block font-mono text-[14px] font-semibold text-text-main mt-1 tabular-nums">
                        {crop.waterMm} mm
                      </span>
                    </div>

                    <div>
                      <span className="flex items-center gap-1 text-[11.5px] font-medium text-text-muted">
                        <Clock className="w-3 h-3 text-harvest-amber" />
                        {t.duration}
                      </span>
                      <span className="block font-mono text-[13.5px] font-semibold text-text-main mt-1 tabular-nums whitespace-nowrap">
                        {crop.duration}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-3 border-t border-border-subtle">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleCompare(crop.id);
                      }}
                      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-[10px] border text-[12.5px] font-semibold transition-colors cursor-pointer ${
                        isCompared
                          ? 'bg-brand-forest-soft border-brand-forest/35 text-brand-forest'
                          : 'bg-card-surface border-border-subtle text-text-muted hover:text-text-main hover:border-border-strong'
                      }`}
                    >
                      <span
                        className={`w-4 h-4 rounded-[4px] border flex items-center justify-center transition-colors ${
                          isCompared
                            ? 'bg-brand-forest border-brand-forest text-white'
                            : 'border-border-strong bg-card-surface'
                        }`}
                      >
                        {isCompared && <Check className="w-3 h-3" strokeWidth={3} />}
                      </span>
                      <span>{t.compare}</span>
                    </button>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenCropDetail(crop);
                      }}
                      className="inline-flex items-center gap-1 text-[13px] font-semibold text-brand-forest hover:text-brand-forest-hover transition-colors cursor-pointer"
                    >
                      <span>{t.viewDetails}</span>
                      <ChevronRight className="w-4 h-4" strokeWidth={2} />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Middle Row: Timeline Bar + Side-by-Side Comparison Chart */}
      <section className="grid grid-cols-1 xl:grid-cols-[1.28fr_1fr] gap-4 items-stretch">
        {/* Horizontal Sowing-to-Harvest Timeline */}
        <div className="card-hover bg-card-surface border border-border-subtle rounded-[15px] p-5 sm:p-6 flex flex-col gap-4 min-w-0">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="text-[17px] font-bold text-text-main flex items-center gap-2">
                <Calendar className="w-4 h-4 text-brand-forest" strokeWidth={1.9} />
                {t.timelineTitle}
              </h2>
              <p className="text-[12.5px] text-text-muted mt-0.5">{t.timelineSub}</p>
            </div>
            <div className="flex flex-wrap items-center gap-3 text-[12px] font-medium text-text-muted">
              <LegendDot colorClass="bg-surface-muted border border-border-strong" label={t.prep} />
              <LegendDot colorClass="bg-harvest-amber" label={t.sow} />
              <LegendDot colorClass="bg-brand-forest" label={t.grow} />
              <LegendDot colorClass="bg-accent-leaf" label={t.harvest} />
            </div>
          </div>

          <div className="overflow-x-auto thin-scroll -mx-1 px-1">
            <div className="min-w-[560px] flex flex-col gap-2.5">
              {/* Month Axis */}
              <div className="grid grid-cols-[118px_repeat(12,minmax(0,1fr))] gap-1 pb-2 border-b border-border-subtle items-center">
                <span className="text-[11.5px] font-semibold text-text-muted">
                  {isTe ? 'పంట రకం' : 'Variety'}
                </span>
                {months.map((m) => (
                  <span
                    key={m}
                    className="text-center font-mono text-[11px] font-semibold text-text-muted"
                  >
                    {m}
                  </span>
                ))}
              </div>

              {/* Crop Rows */}
              {rankedCrops.map((crop) => {
                const isFocused = focusCrop?.id === crop.id;
                return (
                  <div
                    key={crop.id}
                    onClick={() => onFocusCrop(crop.id)}
                    className={`grid grid-cols-[118px_repeat(12,minmax(0,1fr))] gap-1 items-center py-1 rounded-[8px] cursor-pointer transition-colors ${
                      isFocused ? 'bg-brand-forest-soft/50' : 'hover:bg-surface-subtle/60'
                    }`}
                  >
                    <span className="text-[13px] font-semibold text-text-main truncate pr-2 pl-1">
                      {crop.shortName}
                    </span>
                    {Array.from({ length: 12 }, (_, idx) => {
                      const monthNum = idx + 1;
                      let cellClass = 'bg-surface-subtle/70';
                      let shortLabel = '';
                      let stageLabel = isTe ? 'విశ్రాంతి' : 'Fallow';

                      if (crop.prepMonths.includes(monthNum)) {
                        cellClass = 'bg-surface-muted border border-border-strong/70 text-text-muted';
                        shortLabel = isTe ? 'త' : 'P';
                        stageLabel = t.prep;
                      } else if (crop.sowMonths.includes(monthNum)) {
                        cellClass = 'bg-harvest-amber text-white';
                        shortLabel = isTe ? 'వి' : 'S';
                        stageLabel = t.sow;
                      } else if (crop.growMonths.includes(monthNum)) {
                        cellClass = 'bg-brand-forest text-white';
                        shortLabel = isTe ? 'ఎ' : 'G';
                        stageLabel = t.grow;
                      } else if (crop.harvestMonths.includes(monthNum)) {
                        cellClass = 'bg-accent-leaf text-white';
                        shortLabel = isTe ? 'కో' : 'H';
                        stageLabel = t.harvest;
                      }

                      return (
                        <div
                          key={monthNum}
                          title={`${crop.shortName} · ${months[idx]}: ${stageLabel}`}
                          className={`h-8 rounded-[6px] flex items-center justify-center text-[11px] font-bold transition-transform hover:scale-[1.05] ${cellClass}`}
                        >
                          {shortLabel}
                        </div>
                      );
                    })}
                  </div>
                );
              })}
            </div>
          </div>

          <p className="text-[11.5px] text-text-muted pt-1">
            {isTe
              ? 'సూచన: త = తయారీ · వి = విత్తనం · ఎ = ఎదుగుదల · కో = కోత'
              : 'Key: P = Land Prep · S = Sowing · G = Growth & Flowering · H = Harvest'}
          </p>
        </div>

        {/* Side-by-Side Comparison Chart */}
        <div className="card-hover bg-card-surface border border-border-subtle rounded-[15px] p-5 sm:p-6 flex flex-col gap-4 min-w-0">
          <div className="flex flex-col gap-2">
            <div>
              <h2 className="text-[17px] font-bold text-text-main">{t.comparisonTitle}</h2>
              <p className="text-[12.5px] text-text-muted mt-0.5">{t.comparisonSub}</p>
            </div>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              {activeCompare.map((crop, idx) => (
                <span
                  key={crop.id}
                  className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-text-main"
                >
                  <span
                    className={`w-2.5 h-2.5 rounded-[3px] ${seriesColors[idx % 3].bg}`}
                  />
                  <span>{crop.shortName}</span>
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-4 flex-1 justify-center">
            {[
              {
                label: isTe ? 'అనుకూలత స్కోరు (%)' : 'Suitability Score (%)',
                max: 100,
                unit: '%',
                getValue: (c: RankedCrop) => c.score,
              },
              {
                label: isTe ? 'అంచనా దిగుబడి (q/ha)' : 'Expected Yield (q/ha)',
                max: 70,
                unit: ' q/ha',
                getValue: (c: RankedCrop) => c.yieldQha,
              },
              {
                label: isTe ? 'నీటి సామర్థ్య సూచిక' : 'Water Efficiency Index',
                max: 100,
                unit: '/100',
                getValue: (c: RankedCrop) => c.waterEff,
              },
              {
                label: isTe ? 'నికర ఆదాయ సామర్థ్యం' : 'Net Return Potential',
                max: 100,
                unit: '/100',
                getValue: (c: RankedCrop) => c.returnIndex,
              },
            ].map((metric) => (
              <div key={metric.label} className="flex flex-col gap-1.5">
                <span className="text-[12px] font-semibold text-text-main">
                  {metric.label}
                </span>
                <div className="flex flex-col gap-1.5">
                  {activeCompare.map((crop, idx) => {
                    const value = metric.getValue(crop);
                    const pct = Math.max(8, Math.min(100, Math.round((value / metric.max) * 100)));
                    return (
                      <div
                        key={crop.id}
                        className="grid grid-cols-[78px_1fr_56px] gap-2.5 items-center"
                      >
                        <span className="text-[12px] text-text-muted truncate">
                          {crop.shortName}
                        </span>
                        <div className="h-3 rounded-full bg-surface-subtle overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all duration-300 ${seriesColors[idx % 3].bg}`}
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                        <span className="font-mono text-[12px] font-semibold text-text-main text-right tabular-nums">
                          {value}
                          {metric.unit}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom Row: Tabbed Agronomy Notes + Dataset Explorer Link */}
      {focusCrop && (
        <section
          aria-labelledby="agronomy-heading"
          className="card-hover bg-card-surface border border-border-subtle rounded-[15px] p-5 sm:p-6 flex flex-col gap-5"
        >
          <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-border-subtle">
            <div>
              <h2 id="agronomy-heading" className="text-[18px] font-bold text-text-main flex items-center gap-2">
                <Sprout className="w-5 h-5 text-brand-forest" strokeWidth={1.9} />
                {t.agronomyTitle}: <span className="text-brand-forest">{focusCrop.name}</span>
              </h2>
              <p className="text-[13px] text-text-muted mt-0.5">{t.agronomySub}</p>
            </div>

            {/* Crop Switcher Pills */}
            <div className="flex flex-wrap items-center gap-1.5">
              {rankedCrops.map((crop) => (
                <button
                  key={crop.id}
                  type="button"
                  onClick={() => onFocusCrop(crop.id)}
                  className={`px-3 py-1.5 rounded-[10px] text-[12.5px] font-semibold transition-colors cursor-pointer ${
                    focusCrop.id === crop.id
                      ? 'bg-brand-forest text-white'
                      : 'bg-surface-subtle text-text-muted hover:text-text-main hover:bg-surface-muted'
                  }`}
                >
                  {crop.shortName}
                </button>
              ))}
            </div>
          </div>

          {/* Tabs: Water, Fertilizer/NPK, Pest Watch */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div
              role="tablist"
              aria-label="Agronomy note categories"
              className="inline-flex items-center gap-1 p-1 rounded-[10px] bg-surface-subtle border border-border-subtle"
            >
              <TabButton
                active={agronomyTab === 'water'}
                onClick={() => setAgronomyTab('water')}
                icon={<Droplets className="w-4 h-4" strokeWidth={1.8} />}
                label={t.tabWater}
              />
              <TabButton
                active={agronomyTab === 'fertilizer'}
                onClick={() => setAgronomyTab('fertilizer')}
                icon={<FlaskConical className="w-4 h-4" strokeWidth={1.8} />}
                label={t.tabFertilizer}
              />
              <TabButton
                active={agronomyTab === 'pest'}
                onClick={() => setAgronomyTab('pest')}
                icon={<Bug className="w-4 h-4" strokeWidth={1.8} />}
                label={t.tabPest}
              />
            </div>

            <button
              type="button"
              onClick={onOpenExplorer}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-[10px] border border-brand-forest/25 bg-brand-forest-soft text-brand-forest hover:bg-[#DDE9E2] text-[13px] font-semibold transition-colors cursor-pointer"
            >
              <span>{t.openDatasetBtn}</span>
              <ArrowRight className="w-4 h-4" strokeWidth={2} />
            </button>
          </div>

          {/* Tab Panels */}
          {agronomyTab === 'water' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <NoteBlock
                title={isTe ? 'నీటి తడుల షెడ్యూల్' : 'Irrigation Schedule'}
                body={isTe ? focusCrop.agronomy.water.scheduleTe : focusCrop.agronomy.water.schedule}
              />
              <div className="bg-surface-subtle/70 border border-border-subtle rounded-[12px] p-4">
                <h3 className="text-[13.5px] font-bold text-text-main mb-2">
                  {isTe ? 'కీలక తేమ దశలు' : 'Critical Moisture Stages'}
                </h3>
                <ul className="flex flex-col gap-1.5 text-[13px] text-text-muted">
                  {(isTe
                    ? focusCrop.agronomy.water.criticalStagesTe
                    : focusCrop.agronomy.water.criticalStages
                  ).map((stage) => (
                    <li key={stage} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent-leaf mt-1.5 shrink-0" />
                      <span>{stage}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <NoteBlock
                title={isTe ? 'నీటి ఆదా సూచన' : 'Water-Saving Practice'}
                body={isTe ? focusCrop.agronomy.water.savingTipTe : focusCrop.agronomy.water.savingTip}
                accent
              />
            </div>
          )}

          {agronomyTab === 'fertilizer' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-brand-forest-soft border border-brand-forest/20 rounded-[12px] p-4 flex flex-col justify-between gap-2">
                <div>
                  <span className="text-[12px] font-semibold text-brand-forest">
                    {isTe ? 'సిఫార్సు చేసిన NPK నిష్పత్తి' : 'Recommended NPK Ratio'}
                  </span>
                  <p className="font-mono text-[22px] font-bold text-brand-forest mt-1 tabular-nums">
                    {focusCrop.agronomy.fertilizer.npkRatio}
                  </p>
                </div>
                <p className="text-[13px] text-text-main leading-relaxed">
                  {isTe
                    ? focusCrop.agronomy.fertilizer.basalTe
                    : focusCrop.agronomy.fertilizer.basal}
                </p>
              </div>
              <NoteBlock
                title={isTe ? 'పైపాటు ఎరువులు' : 'Top-Dressing Splits'}
                body={
                  isTe
                    ? focusCrop.agronomy.fertilizer.topDressTe
                    : focusCrop.agronomy.fertilizer.topDress
                }
              />
              <NoteBlock
                title={isTe ? 'సూక్ష్మ పోషకాలు' : 'Micronutrient Advisory'}
                body={
                  isTe
                    ? focusCrop.agronomy.fertilizer.micronutrientsTe
                    : focusCrop.agronomy.fertilizer.micronutrients
                }
              />
            </div>
          )}

          {agronomyTab === 'pest' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {focusCrop.agronomy.pestWatch.majorPests.map((pest) => (
                <div
                  key={pest.name}
                  className="bg-surface-subtle/70 border border-border-subtle rounded-[12px] p-4"
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <h3 className="text-[14px] font-bold text-text-main">
                      {isTe ? pest.nameTe : pest.name}
                    </h3>
                    <span className="text-[11px] font-semibold text-harvest-amber-ink bg-harvest-amber-soft px-2 py-0.5 rounded-full">
                      {isTe ? 'నిఘా' : 'Watch'}
                    </span>
                  </div>
                  <p className="text-[13px] text-text-muted leading-relaxed">
                    {isTe ? pest.symptomTe : pest.symptom}
                  </p>
                </div>
              ))}
              <div className="bg-harvest-amber-soft/70 border border-harvest-amber/30 rounded-[12px] p-4 flex flex-col justify-between gap-2">
                <div>
                  <h3 className="text-[13.5px] font-bold text-harvest-amber-ink mb-1.5">
                    {isTe ? 'సమగ్ర సస్యరక్షణ (IPM)' : 'IPM Preventive Action'}
                  </h3>
                  <p className="text-[13px] text-text-main leading-relaxed">
                    {isTe
                      ? focusCrop.agronomy.pestWatch.ipmAdvisoryTe
                      : focusCrop.agronomy.pestWatch.ipmAdvisory}
                  </p>
                </div>
                <p className="text-[12px] font-semibold text-harvest-amber-ink pt-2 border-t border-harvest-amber/20">
                  {isTe
                    ? focusCrop.agronomy.pestWatch.scoutingWindowTe
                    : focusCrop.agronomy.pestWatch.scoutingWindow}
                </p>
              </div>
            </div>
          )}
        </section>
      )}
    </main>
  );
}

function LegendDot({ colorClass, label }: { colorClass: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span className={`w-2.5 h-2.5 rounded-[3px] inline-block ${colorClass}`} />
      <span>{label}</span>
    </span>
  );
}

function TabButton({
  active,
  onClick,
  icon,
  label,
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      onClick={onClick}
      className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[8px] text-[13px] font-semibold whitespace-nowrap transition-colors cursor-pointer ${
        active
          ? 'bg-card-surface text-brand-forest shadow-sm border border-border-subtle'
          : 'text-text-muted hover:text-text-main border border-transparent'
      }`}
    >
      {icon}
      <span>{label}</span>
    </button>
  );
}

function NoteBlock({
  title,
  body,
  accent,
}: {
  title: string;
  body: string;
  accent?: boolean;
}) {
  return (
    <div
      className={`border rounded-[12px] p-4 ${
        accent
          ? 'bg-accent-leaf-soft/75 border-accent-leaf/30'
          : 'bg-surface-subtle/70 border-border-subtle'
      }`}
    >
      <h3
        className={`text-[13.5px] font-bold mb-1.5 ${
          accent ? 'text-brand-forest' : 'text-text-main'
        }`}
      >
        {title}
      </h3>
      <p className="text-[13px] text-text-muted leading-relaxed">{body}</p>
    </div>
  );
}
