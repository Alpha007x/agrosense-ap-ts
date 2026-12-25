import { useMemo, useState } from 'react';
import {
  Search,
  Download,
  ArrowUpDown,
  ArrowLeft,
  RotateCcw,
  ChevronRight,
} from 'lucide-react';
import {
  CROPS,
  CropVariety,
  Language,
  SEASON_LABELS,
  SOIL_LABELS,
  SeasonName,
  SoilType,
  UI_COPY,
} from '../data/agrosenseData';

interface DatasetExplorerViewProps {
  lang: Language;
  onOpenCropDetail: (crop: CropVariety) => void;
  onBackToRecommendations: () => void;
}

type SortKey = 'name' | 'yieldQha' | 'waterMm' | 'waterEff' | 'returnIndex';
type WaterFilter = 'all' | 'low' | 'medium' | 'high';

export function DatasetExplorerView({
  lang,
  onOpenCropDetail,
  onBackToRecommendations,
}: DatasetExplorerViewProps) {
  const t = UI_COPY[lang];
  const isTe = lang === 'te';

  const [query, setQuery] = useState('');
  const [seasonFilter, setSeasonFilter] = useState<'all' | SeasonName>('all');
  const [soilFilter, setSoilFilter] = useState<'all' | SoilType>('all');
  const [waterFilter, setWaterFilter] = useState<WaterFilter>('all');
  const [sortKey, setSortKey] = useState<SortKey>('returnIndex');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');

  const filteredCrops = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CROPS.filter((c) => {
      if (q) {
        const hay = `${c.name} ${c.telugu} ${c.category} ${c.categoryTe} ${c.topDistricts.join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (seasonFilter !== 'all' && !c.seasons.includes(seasonFilter)) return false;
      if (soilFilter !== 'all' && !c.soils.includes(soilFilter)) return false;
      if (waterFilter === 'low' && c.waterMm > 500) return false;
      if (waterFilter === 'medium' && (c.waterMm <= 500 || c.waterMm > 850)) return false;
      if (waterFilter === 'high' && c.waterMm <= 850) return false;
      return true;
    }).sort((a, b) => {
      const mul = sortDir === 'asc' ? 1 : -1;
      if (sortKey === 'name') return a.name.localeCompare(b.name) * mul;
      return (a[sortKey] - b[sortKey]) * mul;
    });
  }, [query, seasonFilter, soilFilter, waterFilter, sortKey, sortDir]);

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDir(key === 'name' ? 'asc' : 'desc');
    }
  };

  const resetFilters = () => {
    setQuery('');
    setSeasonFilter('all');
    setSoilFilter('all');
    setWaterFilter('all');
    setSortKey('returnIndex');
    setSortDir('desc');
  };

  const exportCsv = () => {
    const headers = [
      'Variety',
      'Telugu Name',
      'Category',
      'Seasons',
      'Soils',
      'pH Min',
      'pH Max',
      'Temp Min C',
      'Temp Max C',
      'Rainfall Min mm',
      'Rainfall Max mm',
      'Humidity Min %',
      'Humidity Max %',
      'Duration',
      'Yield q/ha',
      'Water Need mm',
      'Water Efficiency Index',
      'Net Return Index',
      'NPK Ratio',
      'Top Districts',
    ];
    const rows = filteredCrops.map((c) => [
      `"${c.name}"`,
      `"${c.telugu}"`,
      `"${c.category}"`,
      `"${c.seasons.join(' / ')}"`,
      `"${c.soils.join(' / ')}"`,
      c.phRange[0],
      c.phRange[1],
      c.tempRange[0],
      c.tempRange[1],
      c.rainRange[0],
      c.rainRange[1],
      c.humidityRange[0],
      c.humidityRange[1],
      `"${c.duration}"`,
      c.yieldQha,
      c.waterMm,
      c.waterEff,
      c.returnIndex,
      `"${c.agronomy.fertilizer.npkRatio}"`,
      `"${c.topDistricts.join(', ')}"`,
    ]);
    const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'agrosense-ap-ts-crop-dataset.csv';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const avgYield = filteredCrops.length
    ? Math.round(filteredCrops.reduce((s, c) => s + c.yieldQha, 0) / filteredCrops.length)
    : 0;
  const avgWater = filteredCrops.length
    ? Math.round(filteredCrops.reduce((s, c) => s + c.waterMm, 0) / filteredCrops.length)
    : 0;
  const waterSavers = filteredCrops.filter((c) => c.waterEff >= 88).length;

  return (
    <main className="flex flex-col gap-6 min-w-0">
      {/* Header */}
      <section className="flex flex-wrap items-end justify-between gap-4 pb-4 border-b border-border-subtle">
        <div>
          <button
            type="button"
            onClick={onBackToRecommendations}
            className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-brand-forest hover:text-brand-forest-hover mb-2 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t.backToRecommend}</span>
          </button>
          <h1 className="text-[24px] sm:text-[28px] font-bold tracking-tight text-text-main leading-tight">
            {t.explorerTitle}
          </h1>
          <p className="text-[14px] text-text-muted mt-1">{t.explorerSub}</p>
        </div>

        <button
          type="button"
          onClick={exportCsv}
          disabled={filteredCrops.length === 0}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[10px] bg-brand-forest hover:bg-brand-forest-hover disabled:opacity-50 text-white text-[13px] font-semibold transition-colors cursor-pointer shrink-0"
        >
          <Download className="w-4 h-4" strokeWidth={1.9} />
          <span>{t.exportCsv}</span>
        </button>
      </section>

      {/* Summary KPI Strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <KpiCard
          label={isTe ? 'మొత్తం పంట రకాలు' : 'Matching Cultivars'}
          value={`${filteredCrops.length}`}
          sub={isTe ? `మొత్తం ${CROPS.length} లో` : `of ${CROPS.length} total`}
        />
        <KpiCard
          label={isTe ? 'సగటు దిగుబడి' : 'Average Yield'}
          value={`${avgYield}`}
          unit="q/ha"
          sub={isTe ? 'AP & TS బెంచ్‌మార్క్' : 'AP & TS benchmark'}
        />
        <KpiCard
          label={isTe ? 'సగటు నీటి అవసరం' : 'Avg Water Need'}
          value={`${avgWater}`}
          unit="mm"
          sub={isTe ? 'ప్రతి సీజన్‌కు' : 'per crop cycle'}
        />
        <KpiCard
          label={isTe ? 'నీటి ఆదా రకాలు' : 'High Water Efficiency'}
          value={`${waterSavers}`}
          sub={isTe ? 'సూచిక ≥ 88/100' : 'Efficiency index ≥ 88'}
        />
      </section>

      {/* Filter Bar */}
      <section className="bg-card-surface border border-border-subtle rounded-[15px] p-4 flex flex-col lg:flex-row gap-3 items-stretch lg:items-center">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="w-4 h-4 text-text-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.searchPlaceholder}
            className="w-full h-10 pl-9 pr-3 rounded-[10px] border border-border-subtle bg-page-bg text-[14px] text-text-main placeholder:text-text-muted focus:border-brand-forest focus:bg-card-surface focus:outline-none focus:ring-2 focus:ring-brand-forest/15 transition-colors"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 lg:flex gap-2.5">
          <select
            aria-label={t.season}
            value={seasonFilter}
            onChange={(e) => setSeasonFilter(e.target.value as 'all' | SeasonName)}
            className="h-10 px-3 rounded-[10px] border border-border-subtle bg-card-surface text-[13px] font-medium text-text-main focus:border-brand-forest focus:outline-none cursor-pointer"
          >
            <option value="all">{t.allSeasons}</option>
            {(Object.keys(SEASON_LABELS) as SeasonName[]).map((s) => (
              <option key={s} value={s}>
                {SEASON_LABELS[s][lang]}
              </option>
            ))}
          </select>

          <select
            aria-label={t.soilType}
            value={soilFilter}
            onChange={(e) => setSoilFilter(e.target.value as 'all' | SoilType)}
            className="h-10 px-3 rounded-[10px] border border-border-subtle bg-card-surface text-[13px] font-medium text-text-main focus:border-brand-forest focus:outline-none cursor-pointer"
          >
            <option value="all">{t.allSoils}</option>
            {(Object.keys(SOIL_LABELS) as SoilType[]).map((s) => (
              <option key={s} value={s}>
                {SOIL_LABELS[s][lang]}
              </option>
            ))}
          </select>

          <select
            aria-label={t.waterNeed}
            value={waterFilter}
            onChange={(e) => setWaterFilter(e.target.value as WaterFilter)}
            className="h-10 px-3 rounded-[10px] border border-border-subtle bg-card-surface text-[13px] font-medium text-text-main focus:border-brand-forest focus:outline-none cursor-pointer"
          >
            <option value="all">{t.allWater}</option>
            <option value="low">{isTe ? 'తక్కువ (≤ 500 mm)' : 'Low (≤ 500 mm)'}</option>
            <option value="medium">{isTe ? 'మధ్యస్థం (500–850 mm)' : 'Medium (500–850 mm)'}</option>
            <option value="high">{isTe ? 'ఎక్కువ (> 850 mm)' : 'High (> 850 mm)'}</option>
          </select>
        </div>

        {(query || seasonFilter !== 'all' || soilFilter !== 'all' || waterFilter !== 'all') && (
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center justify-center gap-1.5 h-10 px-3 rounded-[10px] border border-border-subtle text-text-muted hover:text-text-main text-[13px] font-semibold cursor-pointer shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{t.reset}</span>
          </button>
        )}
      </section>

      {/* Data Table */}
      <section className="bg-card-surface border border-border-subtle rounded-[15px] overflow-hidden">
        {filteredCrops.length === 0 ? (
          <div className="py-16 px-6 text-center flex flex-col items-center gap-3">
            <p className="text-[15px] font-semibold text-text-main">{t.noMatches}</p>
            <button
              type="button"
              onClick={resetFilters}
              className="px-4 py-2 rounded-[10px] bg-brand-forest text-white text-[13px] font-semibold cursor-pointer"
            >
              {t.clearFilters}
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto thin-scroll">
            <table className="w-full min-w-[960px] text-left border-collapse">
              <thead>
                <tr className="bg-surface-subtle/80 border-b border-border-subtle text-[12px] font-semibold text-text-muted">
                  <th className="py-3.5 pl-5 pr-3">
                    <SortButton
                      label={isTe ? 'పంట రకం' : 'Crop Variety'}
                      active={sortKey === 'name'}
                      onClick={() => handleSort('name')}
                    />
                  </th>
                  <th className="py-3.5 px-3">{t.season}</th>
                  <th className="py-3.5 px-3">{isTe ? 'నేలలు' : 'Soils'}</th>
                  <th className="py-3.5 px-3 text-right font-mono">pH</th>
                  <th className="py-3.5 px-3 text-right font-mono">
                    {isTe ? 'తేమ %' : 'RH %'}
                  </th>
                  <th className="py-3.5 px-3 text-right">
                    <SortButton
                      label={isTe ? 'దిగుబడి' : 'Yield'}
                      active={sortKey === 'yieldQha'}
                      onClick={() => handleSort('yieldQha')}
                      alignRight
                    />
                  </th>
                  <th className="py-3.5 px-3 text-right">
                    <SortButton
                      label={isTe ? 'నీరు' : 'Water'}
                      active={sortKey === 'waterMm'}
                      onClick={() => handleSort('waterMm')}
                      alignRight
                    />
                  </th>
                  <th className="py-3.5 px-3 text-right">
                    <SortButton
                      label={isTe ? 'నీటి సామర్థ్యం' : 'Water Eff.'}
                      active={sortKey === 'waterEff'}
                      onClick={() => handleSort('waterEff')}
                      alignRight
                    />
                  </th>
                  <th className="py-3.5 px-3 text-right">
                    <SortButton
                      label={isTe ? 'ఆదాయ సూచిక' : 'Return'}
                      active={sortKey === 'returnIndex'}
                      onClick={() => handleSort('returnIndex')}
                      alignRight
                    />
                  </th>
                  <th className="py-3.5 pl-3 pr-5 text-right">{isTe ? 'చర్య' : 'Details'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle text-[13.5px]">
                {filteredCrops.map((crop) => (
                  <tr
                    key={crop.id}
                    onClick={() => onOpenCropDetail(crop)}
                    className="hover:bg-page-bg/80 transition-colors cursor-pointer"
                  >
                    <td className="py-3.5 pl-5 pr-3">
                      <div className="font-semibold text-text-main">{crop.name}</div>
                      <div className="text-[12px] text-text-muted mt-0.5">
                        {crop.telugu} · {isTe ? crop.categoryTe : crop.category}
                      </div>
                    </td>
                    <td className="py-3.5 px-3 text-[12.5px] text-text-muted">
                      {crop.seasons.join(', ')}
                    </td>
                    <td className="py-3.5 px-3 text-[12.5px] text-text-muted">
                      {crop.soils.join(', ')}
                    </td>
                    <td className="py-3.5 px-3 text-right font-mono text-[12.5px] text-text-main tabular-nums whitespace-nowrap">
                      {crop.phRange[0].toFixed(1)}–{crop.phRange[1].toFixed(1)}
                    </td>
                    <td className="py-3.5 px-3 text-right font-mono text-[12.5px] text-text-muted tabular-nums whitespace-nowrap">
                      {crop.humidityRange[0]}–{crop.humidityRange[1]}%
                    </td>
                    <td className="py-3.5 px-3 text-right font-mono font-semibold text-text-main tabular-nums whitespace-nowrap">
                      {crop.yieldQha} q/ha
                    </td>
                    <td className="py-3.5 px-3 text-right font-mono text-text-muted tabular-nums whitespace-nowrap">
                      {crop.waterMm} mm
                    </td>
                    <td className="py-3.5 px-3 text-right tabular-nums whitespace-nowrap">
                      <span
                        className={`inline-flex px-2 py-0.5 rounded-full font-mono text-[12px] font-semibold ${
                          crop.waterEff >= 88
                            ? 'bg-accent-leaf-soft text-brand-forest'
                            : 'bg-surface-subtle text-text-muted'
                        }`}
                      >
                        {crop.waterEff}/100
                      </span>
                    </td>
                    <td className="py-3.5 px-3 text-right font-mono font-semibold text-brand-forest tabular-nums whitespace-nowrap">
                      {crop.returnIndex}/100
                    </td>
                    <td className="py-3.5 pl-3 pr-5 text-right">
                      <span className="inline-flex items-center gap-0.5 text-[12.5px] font-semibold text-brand-forest">
                        {isTe ? 'చూడు' : 'View'}
                        <ChevronRight className="w-4 h-4" />
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </main>
  );
}

function KpiCard({
  label,
  value,
  unit,
  sub,
}: {
  label: string;
  value: string;
  unit?: string;
  sub: string;
}) {
  return (
    <div className="bg-card-surface border border-border-subtle rounded-[14px] p-4 sm:p-5">
      <span className="text-[12px] font-semibold text-text-muted block">{label}</span>
      <div className="flex items-baseline gap-1 mt-1.5">
        <span className="text-[28px] font-extrabold text-text-main leading-none tracking-tight tabular-nums">
          {value}
        </span>
        {unit && <span className="text-[12.5px] font-semibold text-text-muted">{unit}</span>}
      </div>
      <span className="text-[11.5px] text-text-muted mt-1 block">{sub}</span>
    </div>
  );
}

function SortButton({
  label,
  active,
  onClick,
  alignRight,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
  alignRight?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center gap-1 cursor-pointer transition-colors ${
        active ? 'text-brand-forest' : 'text-text-muted hover:text-text-main'
      } ${alignRight ? 'justify-end w-full' : ''}`}
    >
      <span>{label}</span>
      <ArrowUpDown className="w-3.5 h-3.5 shrink-0" />
    </button>
  );
}
