import { X, BookOpen, CheckCircle2, CloudSun, Layers } from 'lucide-react';
import { Language } from '../data/agrosenseData';

interface DataSourcesModalProps {
  lang: Language;
  onClose: () => void;
}

export function DataSourcesModal({ lang, onClose }: DataSourcesModalProps) {
  const isTe = lang === 'te';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="data-sources-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <div
        className="fixed inset-0 bg-[#1A1D1A]/40 backdrop-blur-[1px]"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative z-10 w-full max-w-[600px] max-h-[88vh] overflow-y-auto bg-card-surface border border-border-subtle rounded-[16px] p-6 shadow-xl">
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-border-subtle">
          <div>
            <h2 id="data-sources-title" className="text-[20px] font-bold text-text-main">
              {isTe ? 'డేటా మూలాలు & విశ్లేషణ పద్ధతి' : 'Data Sources & Methodology'}
            </h2>
            <p className="text-[13px] text-text-muted mt-1">
              {isTe
                ? 'ఆంధ్రప్రదేశ్ మరియు తెలంగాణ విశ్వవిద్యాలయాల సూచనల ఆధారంగా'
                : 'Agronomic references and scoring weights for AgroSense AP-TS'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="w-8 h-8 rounded-[10px] border border-border-subtle flex items-center justify-center text-text-muted hover:text-text-main hover:bg-surface-subtle cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex flex-col gap-5 py-5">
          <div className="flex flex-col gap-3">
            <SourceRow
              icon={<BookOpen className="w-4 h-4 text-brand-forest" />}
              title="ANGRAU (Acharya N.G. Ranga Agricultural University, Guntur)"
              desc={
                isTe
                  ? 'వ్యవసాయ పంచాంగం, లాం పరిశోధనా స్థానం మరియు కృష్ణా-గోదావరి డెల్టా రకాల సిఫార్సులు.'
                  : 'Vyavasaya Panchangam, Lam Research Station bulletins, and district cultivar recommendations for Andhra Pradesh.'
              }
            />
            <SourceRow
              icon={<BookOpen className="w-4 h-4 text-accent-leaf" />}
              title="PJTSAU (Prof. Jayashankar Telangana State Agricultural University)"
              desc={
                isTe
                  ? 'ఉత్తర, మధ్య, దక్షిణ తెలంగాణ మండలాలకు పంట క్యాలెండర్ మరియు సమగ్ర సస్యరక్షణ.'
                  : 'Zone-wise crop calendars, NPK doses, and IPM advisories for Northern, Central, and Southern Telangana.'
              }
            />
            <SourceRow
              icon={<CloudSun className="w-4 h-4 text-harvest-amber" />}
              title="IMD Historical Climate Normals"
              desc={
                isTe
                  ? 'ఆటో-ఫిల్ బటన్ 10 ఏళ్ల ఖరీఫ్, రబీ, వేసవి ఉష్ణోగ్రత, వర్షపాతం మరియు తేమ సగటులను ఉపయోగిస్తుంది.'
                  : 'District historical baseline button populates representative seasonal temperature, rainfall, and humidity averages.'
              }
            />
            <SourceRow
              icon={<Layers className="w-4 h-4 text-brand-forest" />}
              title="NBSS&LUP Soil Classification"
              desc={
                isTe
                  ? 'నల్లరేగడి (Vertisol), ఒండ్రు, ఎర్ర గరప (Alfisol) మరియు లాటరైట్ నేలల pH శ్రేణులు.'
                  : 'Dominant Vertisol (Black Cotton), Deltaic Alluvial, Alfisol (Red Loam), and Laterite soil profiles and pH windows.'
              }
            />
          </div>

          <div className="bg-surface-subtle border border-border-subtle rounded-[12px] p-4">
            <h3 className="text-[14px] font-bold text-text-main mb-2.5 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-accent-leaf" />
              {isTe ? 'అనుకూలత స్కోరు లెక్కింపు (100%)' : 'Suitability Score Weighting'}
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-[12px]">
              <WeightChip label={isTe ? 'సీజన్ సరిపోలిక' : 'Season Fit'} value="30%" />
              <WeightChip label={isTe ? 'నేల రకం' : 'Soil Type'} value="26%" />
              <WeightChip label={isTe ? 'నేల pH' : 'Soil pH'} value="14%" />
              <WeightChip label={isTe ? 'ఉష్ణోగ్రత' : 'Temperature'} value="11%" />
              <WeightChip label={isTe ? 'వర్షపాతం' : 'Rainfall'} value="11%" />
              <WeightChip label={isTe ? 'గాలిలో తేమ' : 'Humidity'} value="8%" />
            </div>
            <p className="text-[12px] text-text-muted mt-3 leading-relaxed">
              {isTe
                ? 'గమనిక: ఇది విద్యా మరియు నిర్ణయ సహాయక సాధనం మాత్రమే. విత్తే ముందు స్థానిక రైతు భరోసా / రైతు వేదిక అధికారులను సంప్రదించండి.'
                : 'Note: AgroSense AP-TS is a decision-support reference. Confirm final seed rates and local pest advisories with your Mandal Agricultural Officer / Rythu Vedika.'}
            </p>
          </div>
        </div>

        <div className="pt-3 border-t border-border-subtle flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-[10px] bg-brand-forest hover:bg-brand-forest-hover text-white text-[13px] font-semibold cursor-pointer"
          >
            {isTe ? 'సరే' : 'Got it'}
          </button>
        </div>
      </div>
    </div>
  );
}

function SourceRow({
  icon,
  title,
  desc,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <span className="w-8 h-8 rounded-[8px] bg-surface-subtle border border-border-subtle flex items-center justify-center shrink-0 mt-0.5">
        {icon}
      </span>
      <div>
        <h4 className="text-[13.5px] font-semibold text-text-main leading-snug">{title}</h4>
        <p className="text-[12.5px] text-text-muted leading-relaxed mt-0.5">{desc}</p>
      </div>
    </div>
  );
}

function WeightChip({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between px-3 py-2 rounded-[8px] bg-card-surface border border-border-subtle">
      <span className="text-text-muted font-medium">{label}</span>
      <span className="font-mono font-semibold text-brand-forest tabular-nums">{value}</span>
    </div>
  );
}
