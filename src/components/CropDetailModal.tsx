import { X, Droplets, FlaskConical, Bug, MapPin, Sprout, Calendar } from 'lucide-react';
import { CropVariety, Language, RankedCrop } from '../data/agrosenseData';

interface CropDetailModalProps {
  crop: CropVariety | RankedCrop;
  lang: Language;
  onClose: () => void;
}

export function CropDetailModal({ crop, lang, onClose }: CropDetailModalProps) {
  const isTe = lang === 'te';
  const score = 'score' in crop ? crop.score : null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="crop-detail-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <div
        className="fixed inset-0 bg-[#1A1D1A]/40 backdrop-blur-[1px]"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative z-10 w-full max-w-[680px] max-h-[90vh] overflow-y-auto thin-scroll bg-card-surface border border-border-subtle rounded-[16px] p-6 shadow-xl">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-border-subtle">
          <div className="min-w-0">
            <p className="text-[12px] font-semibold text-text-muted">
              {isTe ? crop.categoryTe : crop.category} · {crop.telugu}
            </p>
            <h2 id="crop-detail-title" className="text-[22px] font-bold text-text-main mt-0.5 leading-tight">
              {crop.name}
            </h2>
            <p className="text-[13px] text-text-muted mt-1">{isTe ? crop.noteTe : crop.note}</p>
          </div>
          <div className="flex items-start gap-2.5 shrink-0">
            {score !== null && (
              <div className="px-3 py-1.5 rounded-[12px] bg-accent-leaf-soft border border-accent-leaf/35 text-brand-forest text-right">
                <span className="block text-[22px] font-extrabold leading-none tabular-nums">
                  {score}%
                </span>
                <span className="block text-[10.5px] font-semibold mt-0.5">
                  {isTe ? 'అనుకూలత' : 'Match'}
                </span>
              </div>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="w-8 h-8 rounded-[10px] border border-border-subtle flex items-center justify-center text-text-muted hover:text-text-main hover:bg-surface-subtle cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Key Specs */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 py-4 border-b border-border-subtle">
          <SpecBox label={isTe ? 'అంచనా దిగుబడి' : 'Expected Yield'} value={`${crop.yieldQha} q/ha`} />
          <SpecBox label={isTe ? 'నీటి అవసరం' : 'Water Need'} value={`${crop.waterMm} mm`} />
          <SpecBox label={isTe ? 'విత్తన మోతాదు' : 'Seed Rate'} value={crop.seedRate} />
          <SpecBox label={isTe ? 'దూరం / స్పేసింగ్' : 'Spacing'} value={crop.spacing} />
        </div>

        {/* Agronomic Windows */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 py-4 border-b border-border-subtle text-[12.5px]">
          <RangeItem label="pH" value={`${crop.phRange[0]}–${crop.phRange[1]}`} />
          <RangeItem label={isTe ? 'ఉష్ణోగ్రత' : 'Temperature'} value={`${crop.tempRange[0]}–${crop.tempRange[1]} °C`} />
          <RangeItem label={isTe ? 'వర్షపాతం' : 'Rainfall'} value={`${crop.rainRange[0]}–${crop.rainRange[1]} mm`} />
          <RangeItem label={isTe ? 'గాలిలో తేమ' : 'Humidity'} value={`${crop.humidityRange[0]}–${crop.humidityRange[1]}%`} />
        </div>

        {/* Detailed Practice Sections */}
        <div className="flex flex-col gap-4 py-4">
          <DetailSection
            icon={<Droplets className="w-4 h-4 text-accent-leaf" />}
            title={isTe ? 'నీటి యాజమాన్యం' : 'Water Management'}
          >
            <p className="text-[13px] text-text-muted leading-relaxed">
              {isTe ? crop.agronomy.water.scheduleTe : crop.agronomy.water.schedule}
            </p>
            <p className="text-[13px] font-medium text-brand-forest mt-1.5">
              {isTe ? crop.agronomy.water.savingTipTe : crop.agronomy.water.savingTip}
            </p>
          </DetailSection>

          <DetailSection
            icon={<FlaskConical className="w-4 h-4 text-brand-forest" />}
            title={`${isTe ? 'ఎరువులు / NPK' : 'Fertilizer / NPK'} (${crop.agronomy.fertilizer.npkRatio})`}
          >
            <p className="text-[13px] text-text-muted leading-relaxed">
              <strong className="text-text-main">{isTe ? 'దుక్కి: ' : 'Basal: '}</strong>
              {isTe ? crop.agronomy.fertilizer.basalTe : crop.agronomy.fertilizer.basal}
            </p>
            <p className="text-[13px] text-text-muted leading-relaxed mt-1">
              <strong className="text-text-main">{isTe ? 'పైపాటు: ' : 'Top-dress: '}</strong>
              {isTe ? crop.agronomy.fertilizer.topDressTe : crop.agronomy.fertilizer.topDress}
            </p>
          </DetailSection>

          <DetailSection
            icon={<Bug className="w-4 h-4 text-harvest-amber" />}
            title={isTe ? 'ప్రధాన తెగుళ్లు & సస్యరక్షణ' : 'Pest Watch & IPM'}
          >
            <div className="flex flex-col gap-2">
              {crop.agronomy.pestWatch.majorPests.map((p) => (
                <p key={p.name} className="text-[13px] text-text-muted leading-relaxed">
                  <strong className="text-text-main">{isTe ? p.nameTe : p.name}: </strong>
                  {isTe ? p.symptomTe : p.symptom}
                </p>
              ))}
              <p className="text-[12.5px] font-medium text-harvest-amber-ink bg-harvest-amber-soft px-3 py-2 rounded-[8px] mt-1">
                {isTe ? crop.agronomy.pestWatch.ipmAdvisoryTe : crop.agronomy.pestWatch.ipmAdvisory}
              </p>
            </div>
          </DetailSection>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-[12.5px] text-text-muted">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-brand-forest" />
              <strong className="text-text-main">{isTe ? 'జిల్లాలు:' : 'Top Districts:'}</strong>{' '}
              {crop.topDistricts.join(', ')}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-harvest-amber" />
              <strong className="text-text-main">{isTe ? 'కాలం:' : 'Duration:'}</strong>{' '}
              {crop.duration}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Sprout className="w-3.5 h-3.5 text-accent-leaf" />
              {crop.sourceRef}
            </span>
          </div>
        </div>

        <div className="pt-3 border-t border-border-subtle flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-[10px] bg-brand-forest hover:bg-brand-forest-hover text-white text-[13px] font-semibold cursor-pointer"
          >
            {isTe ? 'మూసివేయి' : 'Close'}
          </button>
        </div>
      </div>
    </div>
  );
}

function SpecBox({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-surface-subtle rounded-[10px] px-3 py-2.5 border border-border-subtle">
      <span className="block text-[11px] font-medium text-text-muted">{label}</span>
      <span className="block font-mono text-[13.5px] font-bold text-text-main mt-0.5 tabular-nums">
        {value}
      </span>
    </div>
  );
}

function RangeItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <span className="block text-[11.5px] text-text-muted">{label}</span>
      <span className="block font-mono font-semibold text-text-main tabular-nums mt-0.5">
        {value}
      </span>
    </div>
  );
}

function DetailSection({
  icon,
  title,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-page-bg border border-border-subtle rounded-[12px] p-4">
      <h3 className="text-[14px] font-bold text-text-main flex items-center gap-2 mb-2">
        {icon}
        <span>{title}</span>
      </h3>
      {children}
    </div>
  );
}
