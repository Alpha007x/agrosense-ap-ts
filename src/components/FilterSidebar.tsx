import {
  SlidersHorizontal,
  RotateCcw,
  History,
  MapPin,
  Calendar,
  Layers,
  FlaskConical,
  Thermometer,
  CloudRain,
  Droplets,
  X,
  Check,
} from 'lucide-react';
import {
  DISTRICTS,
  DISTRICT_BASELINES,
  FieldFilters,
  Language,
  SEASON_LABELS,
  SOIL_LABELS,
  SeasonName,
  SoilType,
  StateName,
  UI_COPY,
} from '../data/agrosenseData';

interface FilterSidebarProps {
  lang: Language;
  filters: FieldFilters;
  onChange: (next: FieldFilters) => void;
  onAutoFillBaseline: () => void;
  onReset: () => void;
  baselineLoadedNotice: string | null;
  mobileOpen: boolean;
  onMobileClose: () => void;
}

export function FilterSidebar({
  lang,
  filters,
  onChange,
  onAutoFillBaseline,
  onReset,
  baselineLoadedNotice,
  mobileOpen,
  onMobileClose,
}: FilterSidebarProps) {
  const t = UI_COPY[lang];
  const districts = DISTRICTS[filters.state];
  const baseline = DISTRICT_BASELINES[filters.district];

  const handleStateChange = (state: StateName) => {
    const nextDistrict = DISTRICTS[state][0];
    onChange({
      ...filters,
      state,
      district: nextDistrict,
    });
  };

  const sidebarContent = (
    <div className="flex flex-col gap-5">
      {/* Header */}
      <div className="flex items-center justify-between pb-3.5 border-b border-border-subtle">
        <div className="flex items-center gap-2 min-w-0">
          <SlidersHorizontal className="w-4 h-4 text-brand-forest shrink-0" strokeWidth={1.9} />
          <h2 className="text-[16px] font-bold text-text-main truncate">{t.filtersTitle}</h2>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-[10px] border border-border-subtle bg-card-surface text-text-muted hover:text-text-main hover:border-border-strong text-[12px] font-semibold transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.8} />
            <span>{t.reset}</span>
          </button>
          <button
            type="button"
            onClick={onMobileClose}
            aria-label={t.closeFilters}
            className="lg:hidden inline-flex items-center justify-center w-8 h-8 rounded-[10px] border border-border-subtle bg-card-surface text-text-muted hover:text-text-main cursor-pointer"
          >
            <X className="w-4 h-4" strokeWidth={1.8} />
          </button>
        </div>
      </div>

      {/* Auto-Fill Historical Baseline */}
      <div className="flex flex-col gap-2">
        <button
          type="button"
          onClick={onAutoFillBaseline}
          className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-[10px] bg-harvest-amber-soft border border-harvest-amber/40 text-harvest-amber-ink hover:bg-[#F7E9CA] text-[13px] font-semibold transition-colors cursor-pointer"
        >
          <History className="w-4 h-4 shrink-0" strokeWidth={2} />
          <span>{t.autoFill}</span>
        </button>
        {baselineLoadedNotice ? (
          <div className="flex items-center gap-1.5 text-[12px] font-medium text-brand-forest bg-accent-leaf-soft px-3 py-1.5 rounded-[8px]">
            <Check className="w-3.5 h-3.5 shrink-0" strokeWidth={2.2} />
            <span className="truncate">{baselineLoadedNotice}</span>
          </div>
        ) : (
          <p className="text-[12px] text-text-muted px-0.5 leading-snug">
            {t.autoFillSub}
            {baseline ? ` · ${lang === 'te' ? baseline.agroZoneTe : baseline.agroZone}` : ''}
          </p>
        )}
      </div>

      {/* Location & Season Selects */}
      <div className="flex flex-col gap-3.5">
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="filter-state"
            className="flex items-center gap-1.5 text-[13px] font-semibold text-text-main"
          >
            <MapPin className="w-3.5 h-3.5 text-text-muted" strokeWidth={1.8} />
            <span>{t.state}</span>
          </label>
          <select
            id="filter-state"
            value={filters.state}
            onChange={(e) => handleStateChange(e.target.value as StateName)}
            className="w-full h-10 px-3 rounded-[10px] border border-border-subtle bg-card-surface text-text-main text-[14px] font-medium focus:border-brand-forest focus:outline-none focus:ring-2 focus:ring-brand-forest/15 transition-colors cursor-pointer"
          >
            <option value="Andhra Pradesh">
              {lang === 'te' ? 'ఆంధ్రప్రదేశ్ (Andhra Pradesh)' : 'Andhra Pradesh'}
            </option>
            <option value="Telangana">
              {lang === 'te' ? 'తెలంగాణ (Telangana)' : 'Telangana'}
            </option>
          </select>
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="filter-district"
            className="text-[13px] font-semibold text-text-main"
          >
            {t.district}
          </label>
          <select
            id="filter-district"
            value={filters.district}
            onChange={(e) => onChange({ ...filters, district: e.target.value })}
            className="w-full h-10 px-3 rounded-[10px] border border-border-subtle bg-card-surface text-text-main text-[14px] font-medium focus:border-brand-forest focus:outline-none focus:ring-2 focus:ring-brand-forest/15 transition-colors cursor-pointer"
          >
            {districts.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="filter-season"
            className="flex items-center gap-1.5 text-[13px] font-semibold text-text-main"
          >
            <Calendar className="w-3.5 h-3.5 text-text-muted" strokeWidth={1.8} />
            <span>{t.season}</span>
          </label>
          <select
            id="filter-season"
            value={filters.season}
            onChange={(e) => onChange({ ...filters, season: e.target.value as SeasonName })}
            className="w-full h-10 px-3 rounded-[10px] border border-border-subtle bg-card-surface text-text-main text-[14px] font-medium focus:border-brand-forest focus:outline-none focus:ring-2 focus:ring-brand-forest/15 transition-colors cursor-pointer"
          >
            {(Object.keys(SEASON_LABELS) as SeasonName[]).map((s) => (
              <option key={s} value={s}>
                {SEASON_LABELS[s][lang]}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="filter-soil"
            className="flex items-center gap-1.5 text-[13px] font-semibold text-text-main"
          >
            <Layers className="w-3.5 h-3.5 text-text-muted" strokeWidth={1.8} />
            <span>{t.soilType}</span>
          </label>
          <select
            id="filter-soil"
            value={filters.soil}
            onChange={(e) => onChange({ ...filters, soil: e.target.value as SoilType })}
            className="w-full h-10 px-3 rounded-[10px] border border-border-subtle bg-card-surface text-text-main text-[14px] font-medium focus:border-brand-forest focus:outline-none focus:ring-2 focus:ring-brand-forest/15 transition-colors cursor-pointer"
          >
            {(Object.keys(SOIL_LABELS) as SoilType[]).map((soil) => (
              <option key={soil} value={soil}>
                {SOIL_LABELS[soil][lang]}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Sliders Section */}
      <div className="pt-4 border-t border-border-subtle flex flex-col gap-4">
        {/* Soil pH */}
        <SliderField
          id="filter-ph"
          icon={<FlaskConical className="w-3.5 h-3.5 text-text-muted" strokeWidth={1.8} />}
          label={t.soilPh}
          valueDisplay={`${filters.ph.toFixed(1)} pH`}
          min={4.5}
          max={9.0}
          step={0.1}
          value={filters.ph}
          minLabel="4.5"
          midLabel="7.0"
          maxLabel="9.0"
          onChange={(val) => onChange({ ...filters, ph: val })}
        />

        {/* Avg Temperature */}
        <SliderField
          id="filter-temp"
          icon={<Thermometer className="w-3.5 h-3.5 text-text-muted" strokeWidth={1.8} />}
          label={t.temperature}
          valueDisplay={`${filters.temp} °C`}
          min={15}
          max={42}
          step={1}
          value={filters.temp}
          minLabel="15°C"
          midLabel="28°C"
          maxLabel="42°C"
          onChange={(val) => onChange({ ...filters, temp: Math.round(val) })}
        />

        {/* Rainfall */}
        <SliderField
          id="filter-rain"
          icon={<CloudRain className="w-3.5 h-3.5 text-text-muted" strokeWidth={1.8} />}
          label={t.rainfall}
          valueDisplay={`${filters.rainfall.toLocaleString()} mm`}
          min={80}
          max={1600}
          step={20}
          value={filters.rainfall}
          minLabel="80 mm"
          midLabel="850 mm"
          maxLabel="1,600 mm"
          onChange={(val) => onChange({ ...filters, rainfall: Math.round(val) })}
        />

        {/* Humidity */}
        <SliderField
          id="filter-humidity"
          icon={<Droplets className="w-3.5 h-3.5 text-text-muted" strokeWidth={1.8} />}
          label={t.humidity}
          valueDisplay={`${filters.humidity}%`}
          min={30}
          max={95}
          step={1}
          value={filters.humidity}
          minLabel="30%"
          midLabel="62%"
          maxLabel="95%"
          onChange={(val) => onChange({ ...filters, humidity: Math.round(val) })}
        />
      </div>

      {/* Mobile Done Button */}
      <button
        type="button"
        onClick={onMobileClose}
        className="lg:hidden w-full py-2.5 px-4 rounded-[10px] bg-brand-forest hover:bg-brand-forest-hover text-white text-[14px] font-semibold transition-colors cursor-pointer"
      >
        {t.updateBtn}
      </button>
    </div>
  );

  return (
    <>
      {/* Desktop Sticky Sidebar */}
      <aside
        aria-label={t.filtersTitle}
        className="hidden lg:block sticky top-20 self-start bg-card-surface border border-border-subtle rounded-[16px] p-5"
      >
        {sidebarContent}
      </aside>

      {/* Mobile Collapsible Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#1A1D1A]/35 backdrop-blur-[1px]"
            onClick={onMobileClose}
            aria-hidden="true"
          />
          <aside
            aria-label={t.filtersTitle}
            className="relative z-10 w-full max-w-[340px] h-full overflow-y-auto bg-card-surface border-r border-border-subtle p-5 shadow-xl"
          >
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  );
}

interface SliderFieldProps {
  id: string;
  icon: React.ReactNode;
  label: string;
  valueDisplay: string;
  min: number;
  max: number;
  step: number;
  value: number;
  minLabel: string;
  midLabel: string;
  maxLabel: string;
  onChange: (value: number) => void;
}

function SliderField({
  id,
  icon,
  label,
  valueDisplay,
  min,
  max,
  step,
  value,
  minLabel,
  midLabel,
  maxLabel,
  onChange,
}: SliderFieldProps) {
  const pct = ((value - min) / (max - min)) * 100;

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between gap-2">
        <label htmlFor={id} className="flex items-center gap-1.5 text-[13px] font-semibold text-text-main">
          {icon}
          <span>{label}</span>
        </label>
        <span className="font-mono text-[12px] font-semibold text-brand-forest bg-brand-forest-soft px-2 py-0.5 rounded-[6px] tabular-nums">
          {valueDisplay}
        </span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="agro-slider"
        style={{
          background: `linear-gradient(to right, #4C956C 0%, #4C956C ${pct}%, #E5E0D5 ${pct}%, #E5E0D5 100%)`,
        }}
      />
      <div className="flex justify-between font-mono text-[11px] text-text-muted tabular-nums">
        <span>{minLabel}</span>
        <span>{midLabel}</span>
        <span>{maxLabel}</span>
      </div>
    </div>
  );
}
