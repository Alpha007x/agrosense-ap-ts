export type Language = 'en' | 'te';

export type StateName = 'Andhra Pradesh' | 'Telangana';
export type SeasonName = 'Kharif' | 'Rabi' | 'Zaid';
export type SoilType = 'Black Cotton' | 'Alluvial' | 'Red Loam' | 'Laterite';

export interface FieldFilters {
  state: StateName;
  district: string;
  season: SeasonName;
  soil: SoilType;
  ph: number;
  temp: number;
  rainfall: number;
  humidity: number;
}

export interface DistrictBaseline {
  soil: SoilType;
  ph: number;
  seasons: Record<
    SeasonName,
    {
      temp: number;
      rainfall: number;
      humidity: number;
    }
  >;
  agroZone: string;
  agroZoneTe: string;
}

export interface CropAgronomy {
  water: {
    schedule: string;
    scheduleTe: string;
    criticalStages: string[];
    criticalStagesTe: string[];
    savingTip: string;
    savingTipTe: string;
  };
  fertilizer: {
    npkRatio: string;
    basal: string;
    basalTe: string;
    topDress: string;
    topDressTe: string;
    micronutrients: string;
    micronutrientsTe: string;
  };
  pestWatch: {
    majorPests: Array<{ name: string; nameTe: string; symptom: string; symptomTe: string }>;
    ipmAdvisory: string;
    ipmAdvisoryTe: string;
    scoutingWindow: string;
    scoutingWindowTe: string;
  };
}

export interface CropVariety {
  id: string;
  name: string;
  shortName: string;
  telugu: string;
  category: 'Cereal' | 'Pulse' | 'Commercial' | 'Oilseed' | 'Spice' | 'Horticulture';
  categoryTe: string;
  seasons: SeasonName[];
  soils: SoilType[];
  phRange: [number, number];
  tempRange: [number, number];
  rainRange: [number, number];
  humidityRange: [number, number];
  duration: string;
  yieldQha: number;
  waterMm: number;
  returnIndex: number;
  waterEff: number;
  seedRate: string;
  spacing: string;
  prepMonths: number[];
  sowMonths: number[];
  growMonths: number[];
  harvestMonths: number[];
  note: string;
  noteTe: string;
  sourceRef: string;
  topDistricts: string[];
  agronomy: CropAgronomy;
}

export interface RankedCrop extends CropVariety {
  score: number;
  reasons: Array<{ en: string; te: string; tone: 'positive' | 'neutral' | 'caution' }>;
}

export const DISTRICTS: Record<StateName, string[]> = {
  'Andhra Pradesh': ['Guntur', 'Krishna', 'West Godavari', 'Kurnool', 'Prakasam', 'Anantapur'],
  Telangana: ['Warangal', 'Nizamabad', 'Karimnagar', 'Nalgonda', 'Khammam', 'Adilabad'],
};

export const DISTRICT_BASELINES: Record<string, DistrictBaseline> = {
  Guntur: {
    soil: 'Black Cotton',
    ph: 6.9,
    seasons: {
      Kharif: { temp: 29, rainfall: 880, humidity: 74 },
      Rabi: { temp: 24, rainfall: 220, humidity: 62 },
      Zaid: { temp: 34, rainfall: 110, humidity: 54 },
    },
    agroZone: 'Krishna Zone (ANGRAU)',
    agroZoneTe: 'కృష్ణా జోన్ (ANGRAU)',
  },
  Krishna: {
    soil: 'Alluvial',
    ph: 6.8,
    seasons: {
      Kharif: { temp: 29, rainfall: 1020, humidity: 79 },
      Rabi: { temp: 25, rainfall: 240, humidity: 66 },
      Zaid: { temp: 33, rainfall: 140, humidity: 58 },
    },
    agroZone: 'Krishna Delta Zone (ANGRAU)',
    agroZoneTe: 'కృష్ణా డెల్టా జోన్ (ANGRAU)',
  },
  'West Godavari': {
    soil: 'Alluvial',
    ph: 6.5,
    seasons: {
      Kharif: { temp: 28, rainfall: 1160, humidity: 82 },
      Rabi: { temp: 25, rainfall: 260, humidity: 70 },
      Zaid: { temp: 33, rainfall: 160, humidity: 62 },
    },
    agroZone: 'Godavari Zone (ANGRAU)',
    agroZoneTe: 'గోదావరి జోన్ (ANGRAU)',
  },
  Kurnool: {
    soil: 'Black Cotton',
    ph: 7.4,
    seasons: {
      Kharif: { temp: 30, rainfall: 620, humidity: 62 },
      Rabi: { temp: 24, rainfall: 140, humidity: 48 },
      Zaid: { temp: 35, rainfall: 80, humidity: 40 },
    },
    agroZone: 'Scarce Rainfall Zone (ANGRAU)',
    agroZoneTe: 'తక్కువ వర్షపాతం జోన్ (ANGRAU)',
  },
  Prakasam: {
    soil: 'Black Cotton',
    ph: 7.2,
    seasons: {
      Kharif: { temp: 30, rainfall: 760, humidity: 68 },
      Rabi: { temp: 25, rainfall: 210, humidity: 58 },
      Zaid: { temp: 34, rainfall: 95, humidity: 49 },
    },
    agroZone: 'Krishna–Southern Transition',
    agroZoneTe: 'కృష్ణా–దక్షిణ పరివర్తన మండలం',
  },
  Anantapur: {
    soil: 'Red Loam',
    ph: 6.5,
    seasons: {
      Kharif: { temp: 30, rainfall: 540, humidity: 56 },
      Rabi: { temp: 23, rainfall: 130, humidity: 46 },
      Zaid: { temp: 36, rainfall: 90, humidity: 36 },
    },
    agroZone: 'Scarce Rainfall Zone (ANGRAU)',
    agroZoneTe: 'తక్కువ వర్షపాతం జోన్ (ANGRAU)',
  },
  Warangal: {
    soil: 'Black Cotton',
    ph: 6.8,
    seasons: {
      Kharif: { temp: 29, rainfall: 940, humidity: 74 },
      Rabi: { temp: 23, rainfall: 120, humidity: 52 },
      Zaid: { temp: 35, rainfall: 80, humidity: 42 },
    },
    agroZone: 'Central Telangana Zone (PJTSAU)',
    agroZoneTe: 'మధ్య తెలంగాణ జోన్ (PJTSAU)',
  },
  Nizamabad: {
    soil: 'Red Loam',
    ph: 6.6,
    seasons: {
      Kharif: { temp: 28, rainfall: 1010, humidity: 76 },
      Rabi: { temp: 22, rainfall: 110, humidity: 50 },
      Zaid: { temp: 34, rainfall: 90, humidity: 40 },
    },
    agroZone: 'Northern Telangana Zone (PJTSAU)',
    agroZoneTe: 'ఉత్తర తెలంగాణ జోన్ (PJTSAU)',
  },
  Karimnagar: {
    soil: 'Red Loam',
    ph: 6.7,
    seasons: {
      Kharif: { temp: 29, rainfall: 920, humidity: 72 },
      Rabi: { temp: 23, rainfall: 100, humidity: 49 },
      Zaid: { temp: 36, rainfall: 75, humidity: 39 },
    },
    agroZone: 'Northern Telangana Zone (PJTSAU)',
    agroZoneTe: 'ఉత్తర తెలంగాణ జోన్ (PJTSAU)',
  },
  Nalgonda: {
    soil: 'Red Loam',
    ph: 6.9,
    seasons: {
      Kharif: { temp: 30, rainfall: 710, humidity: 65 },
      Rabi: { temp: 24, rainfall: 120, humidity: 51 },
      Zaid: { temp: 35, rainfall: 80, humidity: 41 },
    },
    agroZone: 'Southern Telangana Zone (PJTSAU)',
    agroZoneTe: 'దక్షిణ తెలంగాణ జోన్ (PJTSAU)',
  },
  Khammam: {
    soil: 'Black Cotton',
    ph: 6.7,
    seasons: {
      Kharif: { temp: 29, rainfall: 1040, humidity: 78 },
      Rabi: { temp: 24, rainfall: 140, humidity: 56 },
      Zaid: { temp: 35, rainfall: 110, humidity: 46 },
    },
    agroZone: 'Central Telangana Zone (PJTSAU)',
    agroZoneTe: 'మధ్య తెలంగాణ జోన్ (PJTSAU)',
  },
  Adilabad: {
    soil: 'Black Cotton',
    ph: 7.0,
    seasons: {
      Kharif: { temp: 28, rainfall: 1090, humidity: 77 },
      Rabi: { temp: 21, rainfall: 95, humidity: 47 },
      Zaid: { temp: 35, rainfall: 70, humidity: 37 },
    },
    agroZone: 'Northern Telangana Zone (PJTSAU)',
    agroZoneTe: 'ఉత్తర తెలంగాణ జోన్ (PJTSAU)',
  },
};

export const CROPS: CropVariety[] = [
  {
    id: 'cotton-bt',
    name: 'Cotton (Bt Hybrid)',
    shortName: 'Cotton',
    telugu: 'పత్తి (Bt)',
    category: 'Commercial',
    categoryTe: 'వాణిజ్య పంట',
    seasons: ['Kharif'],
    soils: ['Black Cotton', 'Red Loam'],
    phRange: [6.0, 8.0],
    tempRange: [24, 35],
    rainRange: [650, 1100],
    humidityRange: [55, 80],
    duration: '150–165 days',
    yieldQha: 26,
    waterMm: 780,
    returnIndex: 86,
    waterEff: 82,
    seedRate: '1.1–1.3 kg/ha',
    spacing: '90 × 60 cm',
    prepMonths: [5],
    sowMonths: [6, 7],
    growMonths: [8, 9, 10],
    harvestMonths: [11, 12],
    note: 'High boll retention in deep Black Cotton vertisols across Guntur, Prakasam, and Warangal.',
    noteTe: 'గుంటూరు, ప్రకాశం, వరంగల్ లోతైన నల్లరేగడి నేలల్లో అధిక కాయ నిలకడ మరియు దిగుబడి.',
    sourceRef: 'ANGRAU Cotton Bulletin & PJTSAU Vyavasaya Panchangam',
    topDistricts: ['Guntur', 'Warangal', 'Adilabad', 'Prakasam', 'Khammam'],
    agronomy: {
      water: {
        schedule: 'Protective irrigation every 12–15 days post-monsoon if soil cracks develop.',
        scheduleTe: 'వర్షాకాలం అనంతరం నేల పగుళ్లు కనిపిస్తే ప్రతి 12–15 రోజులకు రక్షిత తడి ఇవ్వాలి.',
        criticalStages: ['Square initiation (40–45 DAS)', 'Flowering & boll setting (60–90 DAS)', 'Boll development (95–120 DAS)'],
        criticalStagesTe: ['మొగ్గ దశ (40–45 రోజులు)', 'పూత మరియు కాయ దశ (60–90 రోజులు)', 'కాయ ఎదుగుదల దశ (95–120 రోజులు)'],
        savingTip: 'Adopt alternate furrow irrigation or inline drip fertigation to cut water use by 30%.',
        savingTipTe: 'మార్చి మార్చి బోదెల తడి లేదా డ్రిప్ ఫర్టిగేషన్ ద్వారా 30% నీటిని ఆదా చేయవచ్చు.',
      },
      fertilizer: {
        npkRatio: '120 : 60 : 60 kg/ha',
        basal: 'Apply 100% P₂O₅ + 25% K₂O + 10 t/ha FYM during final ploughing.',
        basalTe: 'ఆఖరి దుక్కిలో పూర్తి భాస్వరం + 25% పొటాష్ + హెక్టారుకు 10 టన్నుల పశువుల ఎరువు.',
        topDress: 'Split N and remaining K at 30, 60, and 90 DAS matching soil moisture.',
        topDressTe: 'నత్రజని మరియు మిగిలిన పొటాష్‌ను 30, 60, 90 రోజుల్లో నేల తేమను బట్టి వేయాలి.',
        micronutrients: 'Foliar spray 1% MgSO₄ + 0.15% Boron at flowering to limit square drop.',
        micronutrientsTe: 'పూత రాలకుండా 1% మెగ్నీషియం సల్ఫేట్ + 0.15% బోరాన్ పిచికారీ చేయాలి.',
      },
      pestWatch: {
        majorPests: [
          { name: 'Pink Bollworm', nameTe: 'గులాబీ రంగు పురుగు', symptom: 'Rosette flowers and damaged seeds inside unopened bolls.', symptomTe: 'రోజెట్ పూలు మరియు కాయ లోపల దెబ్బతిన్న గింజలు.' },
          { name: 'Whitefly & Jassids', nameTe: 'తెల్లదోమ & పచ్చదోమ', symptom: 'Yellowing leaf margins, upward curling, and honeydew deposit.', symptomTe: 'ఆకు అంచులు పసుపు పారడం, ముడుచుకోవడం.' },
        ],
        ipmAdvisory: 'Install pheromone traps (8/ha) from 45 DAS; apply Neem Oil 5 ml/L as preventive spray.',
        ipmAdvisoryTe: '45 రోజుల నుంచి హెక్టారుకు 8 లింగాకర్షక బుట్టలు పెట్టాలి; నివారణకు వేప నూనె 5 మి.లీ/లీ.',
        scoutingWindow: 'Weekly scouting from 40 to 130 DAS',
        scoutingWindowTe: '40 నుండి 130 రోజుల వరకు వారానికోసారి పరిశీలన',
      },
    },
  },
  {
    id: 'chilli-guntur',
    name: 'Chilli (Guntur Sannam S4)',
    shortName: 'Chilli',
    telugu: 'మిరప (గుంటూరు సన్నం)',
    category: 'Spice',
    categoryTe: 'సుగంధ ద్రవ్యాలు',
    seasons: ['Kharif', 'Rabi'],
    soils: ['Black Cotton', 'Red Loam'],
    phRange: [6.0, 7.5],
    tempRange: [20, 32],
    rainRange: [600, 1000],
    humidityRange: [60, 82],
    duration: '160–180 days',
    yieldQha: 42,
    waterMm: 720,
    returnIndex: 94,
    waterEff: 79,
    seedRate: '1.5 kg/ha (nursery)',
    spacing: '75 × 30 cm',
    prepMonths: [6],
    sowMonths: [7, 8],
    growMonths: [9, 10, 11],
    harvestMonths: [12, 1],
    note: 'Export-grade pungency and color; thrives in well-drained Guntur and Khammam soils.',
    noteTe: 'ఎగుమతి నాణ్యత గల ఘాటు మరియు రంగు; గుంటూరు, ఖమ్మం మురుగు నీరు పోయే నేలలకు అనువైనది.',
    sourceRef: 'ANGRAU Lam Research Station Advisory',
    topDistricts: ['Guntur', 'Khammam', 'Prakasam', 'Warangal', 'Kurnool'],
    agronomy: {
      water: {
        schedule: 'Light irrigation every 7–10 days in Red Loam and 10–12 days in Black Cotton.',
        scheduleTe: 'ఎర్ర నేలల్లో 7–10 రోజులకు, నల్లరేగడి నేలల్లో 10–12 రోజులకు తేలికపాటి తడులు.',
        criticalStages: ['Transplanting recovery (1–15 DAT)', 'Flowering & fruit set (45–75 DAT)', 'Red pod ripening'],
        criticalStagesTe: ['నాటిన తొలి దశ (1–15 రోజులు)', 'పూత మరియు పిందె దశ (45–75 రోజులు)', 'కాయ పండు దశ'],
        savingTip: 'Avoid waterlogging at all stages; raised beds with drip reduce wilt incidence dramatically.',
        savingTipTe: 'నీరు నిల్వకుండా చూసుకోండి; ఎత్తు మడులు మరియు డ్రిప్ వలన ఎండుతెగులు తగ్గుతుంది.',
      },
      fertilizer: {
        npkRatio: '300 : 60 : 120 kg/ha (irrigated)',
        basal: 'Full P₂O₅ + 25 t/ha FYM + 500 kg Neem cake before transplanting.',
        basalTe: 'నాటే ముందు పూర్తి భాస్వరం + 25 టన్నుల పశువుల ఎరువు + 500 కిలోల వేప పిండి.',
        topDress: 'Apply N and K in 4 equal splits every 25–30 days after transplanting.',
        topDressTe: 'నత్రజని, పొటాష్‌ను నాటిన తర్వాత ప్రతి 25–30 రోజులకు 4 దఫాలుగా వేయాలి.',
        micronutrients: 'Zinc sulphate 50 kg/ha basal once in 3 years; Calcium nitrate foliar at fruiting.',
        micronutrientsTe: '3 ఏళ్లకోసారి జింక్ సల్ఫేట్ 50 కిలోలు; కాయ దశలో కాల్షియం నైట్రేట్ పిచికారీ.',
      },
      pestWatch: {
        majorPests: [
          { name: 'Black Thrips & Yellow Mites', nameTe: 'నల్ల తామర పురుగు & నల్లి', symptom: 'Upward or downward leaf curling, scarred flowers, stunted shoot tips.', symptomTe: 'ఆకులు పైకి లేదా కిందికి ముడుచుకోవడం, పూత వాడిపోవడం.' },
          { name: 'Powdery Mildew / Leaf Spot', nameTe: 'బూడిద తెగులు / ఆకుమచ్చ', symptom: 'White dusty patches or concentric necrotic spots leading to leaf drop.', symptomTe: 'ఆకులపై తెల్లని పొడి మచ్చలు, ఆకు రాలడం.' },
        ],
        ipmAdvisory: 'Use blue & yellow sticky traps (25/ha) and grow 2 border rows of maize/sorghum.',
        ipmAdvisoryTe: 'హెక్టారుకు 25 నీలం, పసుపు జిగురు అట్టలు; పొలం చుట్టూ మొక్కజొన్న/జొన్న కంచె.',
        scoutingWindow: 'Twice weekly during warm dry spells',
        scoutingWindowTe: 'వేడి, పొడి వాతావరణంలో వారానికి రెండుసార్లు',
      },
    },
  },
  {
    id: 'redgram-lrg52',
    name: 'Red Gram / Tur (LRG-52)',
    shortName: 'Red Gram',
    telugu: 'కంది (LRG-52)',
    category: 'Pulse',
    categoryTe: 'పప్పు ధాన్యాలు',
    seasons: ['Kharif'],
    soils: ['Red Loam', 'Black Cotton', 'Laterite'],
    phRange: [5.8, 7.8],
    tempRange: [22, 35],
    rainRange: [550, 950],
    humidityRange: [50, 78],
    duration: '145–155 days',
    yieldQha: 18,
    waterMm: 540,
    returnIndex: 76,
    waterEff: 91,
    seedRate: '7.5–10 kg/ha',
    spacing: '150 × 20 cm',
    prepMonths: [5],
    sowMonths: [6, 7],
    growMonths: [8, 9, 10],
    harvestMonths: [11, 12],
    note: 'Drought-tolerant pulse ideal for rainfed Kurnool, Nalgonda, and Anantapur.',
    noteTe: 'కర్నూలు, నల్గొండ, అనంతపురం వర్షాధార ప్రాంతాలకు అనువైన బెట్టను తట్టుకునే పప్పు పంట.',
    sourceRef: 'ANGRAU Dryland & PJTSAU Pulse Bulletin',
    topDistricts: ['Kurnool', 'Nalgonda', 'Anantapur', 'Prakasam', 'Adilabad'],
    agronomy: {
      water: {
        schedule: 'Mostly rainfed; give 2 life-saving irrigations during flowering and pod filling if dry.',
        scheduleTe: 'ప్రధానంగా వర్షాధార పంట; పూత, కాయ దశలో బెట్ట ఉంటే 2 రక్షిత తడులు ఇవ్వాలి.',
        criticalStages: ['Branching & bud initiation', '50% flowering', 'Pod filling'],
        criticalStagesTe: ['కొమ్మలు, మొగ్గ దశ', '50% పూత దశ', 'కాయ నిండే దశ'],
        savingTip: 'Opening conservation furrows every 3–4 rows retains late monsoon moisture.',
        savingTipTe: 'ప్రతి 3–4 సాళ్లకూ నీటి సంరక్షణ కాలువలు తీస్తే తేమ బాగా నిల్వ ఉంటుంది.',
      },
      fertilizer: {
        npkRatio: '20 : 50 : 20 kg/ha (rainfed)',
        basal: 'Apply entire NPK dose + 250 kg Gypsum/ha at sowing; treat seed with Rhizobium.',
        basalTe: 'విత్తేటప్పుడు పూర్తి NPK + హెక్టారుకు 250 కిలోల జిప్సం; రైజోబియం విత్తనశుద్ధి.',
        topDress: 'Avoid excess nitrogen; spray 2% DAP or urea during moisture stress at flowering.',
        topDressTe: 'అదనపు నత్రజని వద్దు; పూత దశలో 2% DAP ద్రావణం పిచికారీ చేయాలి.',
        micronutrients: 'Foliar 0.2% Borax + 0.5% ZnSO₄ at bud initiation for uniform pod set.',
        micronutrientsTe: 'మొగ్గ దశలో 0.2% బోరాక్స్ + 0.5% జింక్ సల్ఫేట్ పిచికారీ.',
      },
      pestWatch: {
        majorPests: [
          { name: 'Maruca Pod Borer', nameTe: 'మరుకా మచ్చల పురుగు', symptom: 'Webbed flowers and pods with circular entry holes and frass.', symptomTe: 'గూడు కట్టిన పూలు, కాయలపై రంధ్రాలు.' },
          { name: 'Helicoverpa Pod Borer', nameTe: 'శనగపచ్చ పురుగు', symptom: 'Larvae feed half-inside developing pods reducing grain fill.', symptomTe: 'కాయలను తొలిచి గింజలను తినే లార్వాలు.' },
        ],
        ipmAdvisory: 'Erect bird perches (20/ha) and shake plants during larval peak; NSKE 5% spray at 50% flowering.',
        ipmAdvisoryTe: 'హెక్టారుకు 20 పక్షి స్థావరాలు; 50% పూత వద్ద 5% వేపగింజల కషాయం పిచికారీ.',
        scoutingWindow: 'Every 5 days from flower initiation',
        scoutingWindowTe: 'పూత మొదలైనప్పటి నుండి ప్రతి 5 రోజులకు',
      },
    },
  },
  {
    id: 'maize-dhm117',
    name: 'Maize (DHM-117)',
    shortName: 'Maize',
    telugu: 'మొక్కజొన్న',
    category: 'Cereal',
    categoryTe: 'తృణధాన్యాలు',
    seasons: ['Kharif', 'Rabi', 'Zaid'],
    soils: ['Red Loam', 'Alluvial', 'Black Cotton'],
    phRange: [5.8, 7.5],
    tempRange: [21, 33],
    rainRange: [500, 900],
    humidityRange: [55, 78],
    duration: '100–110 days',
    yieldQha: 64,
    waterMm: 580,
    returnIndex: 80,
    waterEff: 88,
    seedRate: '20 kg/ha',
    spacing: '60 × 20 cm',
    prepMonths: [5],
    sowMonths: [6, 7],
    growMonths: [8, 9],
    harvestMonths: [10],
    note: 'Short-duration high-yield hybrid suited for Karimnagar and West Godavari.',
    noteTe: 'కరీంనగర్, పశ్చిమ గోదావరి జిల్లాలకు అనువైన స్వల్పకాలిక అధిక దిగుబడి సంకర రకం.',
    sourceRef: 'PJTSAU Maize Research Centre (Hyderabad)',
    topDistricts: ['Karimnagar', 'Nizamabad', 'West Godavari', 'Warangal', 'Khammam'],
    agronomy: {
      water: {
        schedule: 'Keep soil moist during knee-high, tasseling, and silking stages; avoid waterlogging.',
        scheduleTe: 'మోకాళ్ల ఎత్తు, మగపూత, పీచు దశల్లో తేమ కాపాడాలి; నీరు నిల్వకూడదు.',
        criticalStages: ['Knee-high (30–35 DAS)', 'Tasseling & Silking (50–65 DAS)', 'Milky grain stage'],
        criticalStagesTe: ['మోకాళ్ల ఎత్తు దశ (30–35 రోజులు)', 'మగపూత & పీచు దశ (50–65 రోజులు)', 'పాలు పోసుకునే దశ'],
        savingTip: 'Ridge-and-furrow sowing handles both excess monsoon rain and dry spells efficiently.',
        savingTipTe: 'బోదెలు-కాలువల పద్ధతిలో విత్తడం వలన అధిక వర్షం, బెట్ట రెండింటినీ తట్టుకుంటుంది.',
      },
      fertilizer: {
        npkRatio: '200 : 60 : 50 kg/ha',
        basal: 'Apply 25% N + full P₂O₅ + 50% K₂O as basal band placement.',
        basalTe: 'విత్తే ముందు 25% నత్రజని + పూర్తి భాస్వరం + 50% పొటాష్.',
        topDress: 'Remaining N at knee-high (30 DAS) and tasseling (50 DAS); rest K at tasseling.',
        topDressTe: 'మిగిలిన నత్రజని 30, 50 రోజుల్లో; మిగిలిన పొటాష్ పూత దశలో వేయాలి.',
        micronutrients: 'Soil apply ZnSO₄ 25 kg/ha if deficiency stripes appear on young leaves.',
        micronutrientsTe: 'లేత ఆకులపై చారలు కనిపిస్తే హెక్టారుకు 25 కిలోల జింక్ సల్ఫేట్.',
      },
      pestWatch: {
        majorPests: [
          { name: 'Fall Armyworm (FAW)', nameTe: 'కత్తెర పురుగు', symptom: 'Windowpane leaf scraping and sawdust-like frass inside central whorl.', symptomTe: 'ఆకులలో కిటికీ వంటి రంధ్రాలు, సుడిలో పొడి విసర్జన.' },
          { name: 'Stem Borer', nameTe: 'కాండం తొలిచే పురుగు', symptom: 'Pinholes across unfurled leaves and occasional dead hearts.', symptomTe: 'విచ్చుకున్న ఆకులపై వరుస రంధ్రాలు, మొవ్వు ఎండడం.' },
        ],
        ipmAdvisory: 'Whorl application of Azadirachtin 1500 ppm (5 ml/L) at 15–20 DAS; keep sand + lime mix ready.',
        ipmAdvisoryTe: '15–20 రోజులకు సుడిలో అజాడిరక్టిన్ (5 మి.లీ/లీ) పిచికారీ చేయాలి.',
        scoutingWindow: 'Every 4–5 days between 15 and 45 DAS',
        scoutingWindowTe: '15 నుండి 45 రోజుల మధ్య ప్రతి 4–5 రోజులకు',
      },
    },
  },
  {
    id: 'paddy-bpt',
    name: 'Paddy (BPT-5204 Samba Mahsuri)',
    shortName: 'Paddy',
    telugu: 'వరి (సాంబ మసూరి)',
    category: 'Cereal',
    categoryTe: 'తృణధాన్యాలు',
    seasons: ['Kharif', 'Rabi'],
    soils: ['Alluvial', 'Black Cotton'],
    phRange: [5.5, 7.5],
    tempRange: [22, 34],
    rainRange: [950, 1500],
    humidityRange: [70, 92],
    duration: '135–145 days',
    yieldQha: 58,
    waterMm: 1180,
    returnIndex: 84,
    waterEff: 58,
    seedRate: '50 kg/ha (transplanted)',
    spacing: '20 × 15 cm',
    prepMonths: [5],
    sowMonths: [6, 7],
    growMonths: [8, 9, 10],
    harvestMonths: [11],
    note: 'Fine-grain benchmark cultivar for Krishna-Godavari delta and Nizamabad canal-irrigated tracts.',
    noteTe: 'కృష్ణా-గోదావరి డెల్టా మరియు నిజామాబాద్ కాలువ ఆయకట్టు ప్రాంతాలకు సన్నబియ్యం ప్రామాణిక రకం.',
    sourceRef: 'ANGRAU Rice Research Unit (Bapatla)',
    topDistricts: ['West Godavari', 'Krishna', 'Nizamabad', 'Guntur', 'Karimnagar'],
    agronomy: {
      water: {
        schedule: 'Maintain thin film (2–3 cm) during establishment; drain 10 days before harvest.',
        scheduleTe: 'నాటిన తర్వాత 2–3 సెం.మీ పల్చని నీరు; కోతకు 10 రోజుల ముందు నీరు తీసివేయాలి.',
        criticalStages: ['Active tillering', 'Panicle initiation', 'Booting & flowering'],
        criticalStagesTe: ['పిలకలు వచ్చే దశ', 'చిరుపొట్ట దశ', 'పూత మరియు గింజ కట్టే దశ'],
        savingTip: 'Alternate Wetting and Drying (AWD) saves 20–25% water without losing grain yield.',
        savingTipTe: 'నీటిని తడి-ఆరి పద్ధతిలో (AWD) ఇస్తే దిగుబడి తగ్గకుండా 20–25% నీరు ఆదా అవుతుంది.',
      },
      fertilizer: {
        npkRatio: '120 : 60 : 40 kg/ha',
        basal: 'Apply 1/3 N + full P₂O₅ + 1/2 K₂O before puddling and levelling.',
        basalTe: 'దమ్ము చేసినప్పుడు 1/3 నత్రజని + పూర్తి భాస్వరం + 1/2 పొటాష్.',
        topDress: 'Apply remaining N at active tillering and panicle initiation; rest K at PI.',
        topDressTe: 'మిగిలిన నత్రజని పిలక, చిరుపొట్ట దశల్లో; పొటాష్ చిరుపొట్ట దశలో వేయాలి.',
        micronutrients: 'Zinc sulphate 50 kg/ha basal or 2 g/L foliar spray during Kharif.',
        micronutrientsTe: 'ఖరీఫ్‌లో జింక్ సల్ఫేట్ హెక్టారుకు 50 కిలోలు లేదా 2 గ్రా/లీ పిచికారీ.',
      },
      pestWatch: {
        majorPests: [
          { name: 'Brown Planthopper (BPH)', nameTe: 'సుడిదోమ', symptom: 'Circular hopperburn patches spreading outward near base of stems.', symptomTe: 'మొదళ్ల వద్ద సుడులుగా పంట ఎండిపోవడం.' },
          { name: 'Rice Blast', nameTe: 'అగ్గి తెగులు', symptom: 'Spindle-shaped grey spots with brown margins on leaves and neck.', symptomTe: 'ఆకులు, మెడ వద్ద కదురు ఆకారపు మచ్చలు.' },
        ],
        ipmAdvisory: 'Provide alleyways (30 cm every 2 m) for airflow and avoid excess nitrogen doses.',
        ipmAdvisoryTe: 'ప్రతి 2 మీటర్లకు 30 సెం.మీ కాలిబాటలు తీసి గాలి-వెలుతురు తగిలేలా చూడాలి.',
        scoutingWindow: 'Weekly after 35 DAT, especially during humid nights',
        scoutingWindowTe: 'నాటిన 35 రోజుల తర్వాత వారానికోసారి',
      },
    },
  },
  {
    id: 'bengalgram-jg11',
    name: 'Bengal Gram (JG-11)',
    shortName: 'Bengal Gram',
    telugu: 'శనగ (JG-11)',
    category: 'Pulse',
    categoryTe: 'పప్పు ధాన్యాలు',
    seasons: ['Rabi'],
    soils: ['Black Cotton'],
    phRange: [6.0, 8.0],
    tempRange: [16, 28],
    rainRange: [350, 650],
    humidityRange: [40, 62],
    duration: '95–105 days',
    yieldQha: 20,
    waterMm: 360,
    returnIndex: 82,
    waterEff: 95,
    seedRate: '75–85 kg/ha',
    spacing: '30 × 10 cm',
    prepMonths: [9],
    sowMonths: [10, 11],
    growMonths: [12, 1],
    harvestMonths: [2],
    note: 'Leading Rabi residual-moisture pulse for Kurnool, Prakasam, and Adilabad.',
    noteTe: 'కర్నూలు, ప్రకాశం, ఆదిలాబాద్ రబీ నేల తేమ పంటల్లో అగ్రగామి శనగ రకం.',
    sourceRef: 'ANGRAU Regional Research Station (Nandyal)',
    topDistricts: ['Kurnool', 'Prakasam', 'Adilabad', 'Anantapur', 'Guntur'],
    agronomy: {
      water: {
        schedule: 'Grows on residual soil moisture; one light irrigation at 35–40 DAS boosts pod count.',
        scheduleTe: 'నేలలోని నిల్వ తేమపై పెరుగుతుంది; 35–40 రోజులకు ఒక తేలికపాటి తడి దిగుబడి పెంచుతుంది.',
        criticalStages: ['Branching (35 DAS)', 'Pod initiation (55–60 DAS)'],
        criticalStagesTe: ['కొమ్మలు వచ్చే దశ (35 రోజులు)', 'కాయ ప్రారంభ దశ (55–60 రోజులు)'],
        savingTip: 'Over-irrigation causes vegetative excess and root rot; keep irrigation brief.',
        savingTipTe: 'ఎక్కువ నీరు ఇస్తే వేరుకుళ్లు వస్తుంది; తేలికపాటి తడులకే పరిమితం చేయాలి.',
      },
      fertilizer: {
        npkRatio: '20 : 50 : 0 kg/ha',
        basal: 'Drill full basal NPK before sowing; treat seed with Trichoderma + Rhizobium.',
        basalTe: 'విత్తే ముందు పూర్తి NPK; ట్రైకోడెర్మా, రైజోబియం విత్తనశుద్ధి చేయాలి.',
        topDress: 'Foliar spray 2% Urea + 0.5% KNO₃ at flowering in dry vertisols.',
        topDressTe: 'పూత సమయంలో 2% యూరియా + 0.5% పొటాషియం నైట్రేట్ పిచికారీ.',
        micronutrients: 'Use 20 kg Sulphur/ha in deficient black soils for plumper bold seeds.',
        micronutrientsTe: 'సల్ఫర్ లోపం ఉన్న నేలల్లో హెక్టారుకు 20 కిలోల గంధకం.',
      },
      pestWatch: {
        majorPests: [
          { name: 'Gram Pod Borer', nameTe: 'శనగపచ్చ పురుగు', symptom: 'Greenish caterpillars chewing leaves and hollowing out pods.', symptomTe: 'ఆకులను, కాయల గింజలను తినే ఆకుపచ్చ లార్వాలు.' },
          { name: 'Fusarium Wilt', nameTe: 'ఎండు తెగులు', symptom: 'Drooping and yellowing of seedlings in patches with dark vascular ring.', symptomTe: 'మొలకలు మచ్చలుగా వాడిపోయి ఎండిపోవడం.' },
        ],
        ipmAdvisory: 'Set up pheromone traps (10/ha) at 30 DAS and sow coriander as intercrop border.',
        ipmAdvisoryTe: '30 రోజులకు లింగాకర్షక బుట్టలు (10/హె); అంతరపంటగా ధనియాలు సాగు.',
        scoutingWindow: 'Every 5 days from 30 to 75 DAS',
        scoutingWindowTe: '30 నుండి 75 రోజుల వరకు ప్రతి 5 రోజులకు',
      },
    },
  },
  {
    id: 'groundnut-k6',
    name: 'Groundnut (Kadiri-6)',
    shortName: 'Groundnut',
    telugu: 'వేరుశనగ (కదిరి-6)',
    category: 'Oilseed',
    categoryTe: 'నూనె గింజలు',
    seasons: ['Kharif', 'Rabi', 'Zaid'],
    soils: ['Red Loam', 'Laterite'],
    phRange: [5.8, 7.2],
    tempRange: [23, 35],
    rainRange: [450, 800],
    humidityRange: [48, 72],
    duration: '105–115 days',
    yieldQha: 24,
    waterMm: 520,
    returnIndex: 79,
    waterEff: 86,
    seedRate: '125 kg/ha (kernels)',
    spacing: '30 × 10 cm',
    prepMonths: [5],
    sowMonths: [6, 7],
    growMonths: [8, 9],
    harvestMonths: [10],
    note: 'Reliable pod filling in friable red sandy loams across Anantapur and Nalgonda.',
    noteTe: 'అనంతపురం, నల్గొండ ఎర్ర ఇసుక నేలల్లో నమ్మకమైన కాయ నిండుదల మరియు నాణ్యత.',
    sourceRef: 'ANGRAU Agricultural Research Station (Kadiri)',
    topDistricts: ['Anantapur', 'Kurnool', 'Nalgonda', 'Prakasam', 'Karimnagar'],
    agronomy: {
      water: {
        schedule: 'Moderate sprinkler irrigation every 10 days during Rabi/Zaid; rainfed in Kharif.',
        scheduleTe: 'రబీ/వేసవిలో 10 రోజులకు తుంపర్ల తడి; ఖరీఫ్‌లో వర్షాధార సాగు.',
        criticalStages: ['Pegging (35–45 DAS)', 'Pod formation (50–70 DAS)'],
        criticalStagesTe: ['ఊడలు దిగే దశ (35–45 రోజులు)', 'కాయ ఏర్పడే దశ (50–70 రోజులు)'],
        savingTip: 'Sprinkler irrigation maintains friable surface soil for smooth peg penetration.',
        savingTipTe: 'స్ప్రింక్లర్ తడి వలన పై మట్టి గుల్లగా ఉండి ఊడలు సులభంగా దిగుతాయి.',
      },
      fertilizer: {
        npkRatio: '20 : 40 : 50 kg/ha',
        basal: 'Apply full NPK before sowing; incorporate Gypsum 500 kg/ha at flowering (40 DAS).',
        basalTe: 'విత్తే ముందు పూర్తి NPK; పూత దశలో (40 రోజులు) 500 కిలోల జిప్సం వేయాలి.',
        topDress: 'Earthing up after gypsum boosts calcium uptake into developing shells.',
        topDressTe: 'జిప్సం వేసిన తర్వాత మట్టి ఎగదోస్తే కాయల్లో కాల్షియం శోషణ పెరుగుతుంది.',
        micronutrients: 'Foliar 0.5% FeSO₄ + 0.1% Citric acid if iron chlorosis turns top leaves pale.',
        micronutrientsTe: 'ఇనుప లోపం వలన ఆకులు తెల్లబడితే 0.5% ఫెర్రస్ సల్ఫేట్ పిచికారీ.',
      },
      pestWatch: {
        majorPests: [
          { name: 'Spodoptera / Leaf Miner', nameTe: 'పొగాకు లద్దెపురుగు / ఆకుముడత', symptom: 'Skeletonized leaves and silken tunnels across leaflets.', symptomTe: 'ఆకులలో పచ్చదనం తినేసి జల్లెడగా మారడం.' },
          { name: 'Tikka Leaf Spot', nameTe: 'టిక్కా ఆకుమచ్చ', symptom: 'Dark brown circular spots with yellow halo causing early defoliation.', symptomTe: 'పసుపు వలయంతో కూడిన గోధుమ మచ్చలు.' },
        ],
        ipmAdvisory: 'Intercrop red gram (7:1) and place pheromone traps for Spodoptera monitoring.',
        ipmAdvisoryTe: 'కందిని అంతరపంటగా (7:1) వేసి లద్దెపురుగు లింగాకర్షక బుట్టలు పెట్టాలి.',
        scoutingWindow: 'Weekly from 25 DAS through pod fill',
        scoutingWindowTe: '25 రోజుల నుండి కాయ నిండే వరకు వారానికోసారి',
      },
    },
  },
  {
    id: 'blackgram-lbg752',
    name: 'Black Gram / Urad (LBG-752)',
    shortName: 'Black Gram',
    telugu: 'మినుము (LBG-752)',
    category: 'Pulse',
    categoryTe: 'పప్పు ధాన్యాలు',
    seasons: ['Rabi', 'Zaid'],
    soils: ['Alluvial', 'Black Cotton'],
    phRange: [6.0, 7.8],
    tempRange: [22, 34],
    rainRange: [350, 750],
    humidityRange: [50, 76],
    duration: '75–85 days',
    yieldQha: 14,
    waterMm: 340,
    returnIndex: 78,
    waterEff: 93,
    seedRate: '20–25 kg/ha',
    spacing: '30 × 10 cm',
    prepMonths: [10],
    sowMonths: [11, 12],
    growMonths: [1],
    harvestMonths: [2],
    note: 'Ideal rice-fallow pulse for Krishna, West Godavari, and coastal Guntur tracts.',
    noteTe: 'కృష్ణా, పశ్చిమ గోదావరి మరియు గుంటూరు వరి మాగాణికి అత్యుత్తమ మినుము రకం.',
    sourceRef: 'ANGRAU Lam Pulse Division',
    topDistricts: ['Krishna', 'West Godavari', 'Guntur', 'Prakasam'],
    agronomy: {
      water: {
        schedule: 'Grows mostly on residual rice-fallow moisture; 1 irrigation at pod set if sandy.',
        scheduleTe: 'వరి మాగాణిలోని నిల్వ తేమపై పెరుగుతుంది; అవసరమైతే కాయ దశలో ఒక తడి.',
        criticalStages: ['Flowering (35 DAS)', 'Pod filling (50 DAS)'],
        criticalStagesTe: ['పూత దశ (35 రోజులు)', 'కాయ నిండే దశ (50 రోజులు)'],
        savingTip: 'Zero-tillage relay broadcast into standing paddy saves moisture and diesel cost.',
        savingTipTe: 'వరి కోతకు ముందే వెదజల్లడం వలన తేమ మరియు దుక్కి ఖర్చు ఆదా అవుతుంది.',
      },
      fertilizer: {
        npkRatio: '20 : 50 : 0 kg/ha (upland)',
        basal: 'In rice fallows, no basal is needed; apply DAP spray during vegetative phase.',
        basalTe: 'వరి మాగాణిలో ఆఖరి దుక్కి ఎరువు అక్కర్లేదు; పూత దశలో DAP పిచికారీ.',
        topDress: 'Spray 2% Urea at 30 DAS and 2% DAP at 45 DAS for stronger pod retention.',
        topDressTe: '30 రోజులకు 2% యూరియా, 45 రోజులకు 2% DAP పిచికారీ చేయాలి.',
        micronutrients: '0.1% Boron spray at flowering reduces flower shedding in warm spells.',
        micronutrientsTe: 'పూత రాలకుండా 0.1% బోరాన్ పిచికారీ.',
      },
      pestWatch: {
        majorPests: [
          { name: 'Yellow Mosaic Virus (YMV)', nameTe: 'పల్లాకు తెగులు', symptom: 'Bright yellow mottling spread by whiteflies across young leaflets.', symptomTe: 'తెల్లదోమ ద్వారా వ్యాపించే పసుపు మచ్చలు.' },
          { name: 'Maruca Pod Borer', nameTe: 'మరుకా పురుగు', symptom: 'Webbed floral clusters damaging young pods.', symptomTe: 'పూతను గూడు కట్టి కాయలను నష్టపరచడం.' },
        ],
        ipmAdvisory: 'Use YMV-tolerant seed (LBG-752 / PU-31) and rogue infected plants immediately.',
        ipmAdvisoryTe: 'తట్టుకునే విత్తనం వాడి, వ్యాధి సోకిన మొక్కలను వెంటనే పీకివేయాలి.',
        scoutingWindow: 'Weekly during seedling & pre-flowering stage',
        scoutingWindowTe: 'మొలక మరియు పూతకు ముందు వారానికోసారి',
      },
    },
  },
  {
    id: 'turmeric-armoor',
    name: 'Turmeric (Armoor / Salem)',
    shortName: 'Turmeric',
    telugu: 'పసుపు (ఆర్మూర్)',
    category: 'Spice',
    categoryTe: 'సుగంధ ద్రవ్యాలు',
    seasons: ['Kharif'],
    soils: ['Red Loam', 'Alluvial'],
    phRange: [5.5, 7.2],
    tempRange: [20, 32],
    rainRange: [900, 1450],
    humidityRange: [68, 88],
    duration: '240–260 days',
    yieldQha: 62,
    waterMm: 980,
    returnIndex: 91,
    waterEff: 72,
    seedRate: '2,000–2,500 kg/ha (rhizomes)',
    spacing: '45 × 20 cm',
    prepMonths: [4, 5],
    sowMonths: [6],
    growMonths: [7, 8, 9, 10, 11, 12, 1],
    harvestMonths: [2, 3],
    note: 'High-curcumin cash spice flourishing across Nizamabad, Guntur, and Karimnagar valleys.',
    noteTe: 'నిజామాబాద్, గుంటూరు, కరీంనగర్ ప్రాంతాల్లో అధిక కర్క్యుమిన్ నాణ్యత గల పసుపు రకం.',
    sourceRef: 'PJTSAU Turmeric Research Station (Kammarpally)',
    topDistricts: ['Nizamabad', 'Karimnagar', 'Guntur', 'Warangal'],
    agronomy: {
      water: {
        schedule: 'Frequent light drip irrigations keeping beds moist but never waterlogged.',
        scheduleTe: 'మడులు తేమగా ఉండేలా డ్రిప్ ద్వారా తరచుగా తేలికపాటి తడులు ఇవ్వాలి.',
        criticalStages: ['Sprouting (15–30 DAP)', 'Rhizome bulking (120–180 DAP)'],
        criticalStagesTe: ['మొలక దశ (15–30 రోజులు)', 'కొమ్ము ఊరే దశ (120–180 రోజులు)'],
        savingTip: 'Green-leaf mulching (10 t/ha) suppresses weeds and saves 3–4 irrigations.',
        savingTipTe: 'పచ్చి ఆకు మల్చింగ్ వలన కలుపు తగ్గి 3–4 తడులు ఆదా అవుతాయి.',
      },
      fertilizer: {
        npkRatio: '180 : 60 : 120 kg/ha',
        basal: 'Apply 25 t/ha FYM + full P₂O₅ + 25% K₂O during bed preparation.',
        basalTe: 'మడుల తయారీలో 25 టన్నుల పశువుల ఎరువు + పూర్తి భాస్వరం + 25% పొటాష్.',
        topDress: 'Split N and K at 40, 80, and 120 DAP followed by earthing up.',
        topDressTe: 'నత్రజని, పొటాష్‌ను 40, 80, 120 రోజుల్లో వేసి మట్టి ఎగదోయాలి.',
        micronutrients: 'Apply FeSO₄ 25 kg/ha + ZnSO₄ 25 kg/ha in high-pH red soils.',
        micronutrientsTe: 'ఇనుప, జింక్ లోపం ఉన్న నేలల్లో 25 కిలోల ఫెర్రస్ మరియు జింక్ సల్ఫేట్.',
      },
      pestWatch: {
        majorPests: [
          { name: 'Rhizome Rot', nameTe: 'దుంప కుళ్లు', symptom: 'Yellowing lower leaves and soft, water-soaked decaying rhizomes.', symptomTe: 'కింది ఆకులు పసుపుబారి దుంపలు మెత్తబడి కుళ్లడం.' },
          { name: 'Shoot Borer', nameTe: 'కాండం తొలిచే పురుగు', symptom: 'Boreholes on pseudostem with yellowing central leaf.', symptomTe: 'కాండంపై రంధ్రాలు మరియు సుడి ఆకు ఎండిపోవడం.' },
        ],
        ipmAdvisory: 'Treat seed rhizomes with Trichoderma viride; maintain raised beds with drainage.',
        ipmAdvisoryTe: 'విత్తన దుంపలకు ట్రైకోడెర్మా విరిడి శుద్ధి చేసి ఎత్తు మడులపై నాటాలి.',
        scoutingWindow: 'Bi-weekly during peak monsoon months',
        scoutingWindowTe: 'భారీ వర్షాల సమయంలో పక్షానికోసారి',
      },
    },
  },
  {
    id: 'greengram-wgg42',
    name: 'Green Gram / Moong (WGG-42)',
    shortName: 'Green Gram',
    telugu: 'పెసర (WGG-42)',
    category: 'Pulse',
    categoryTe: 'పప్పు ధాన్యాలు',
    seasons: ['Kharif', 'Zaid'],
    soils: ['Red Loam', 'Alluvial', 'Laterite'],
    phRange: [6.0, 7.6],
    tempRange: [24, 38],
    rainRange: [400, 750],
    humidityRange: [42, 72],
    duration: '65–70 days',
    yieldQha: 13,
    waterMm: 310,
    returnIndex: 77,
    waterEff: 96,
    seedRate: '18–20 kg/ha',
    spacing: '30 × 10 cm',
    prepMonths: [2],
    sowMonths: [3],
    growMonths: [4],
    harvestMonths: [5],
    note: 'Ultra-short summer catch crop improving soil nitrogen between paddy or cotton cycles.',
    noteTe: 'వరి లేదా పత్తి పంటల మధ్య నేల నత్రజనిని పెంచే అతి స్వల్పకాలిక వేసవి పంట.',
    sourceRef: 'PJTSAU Regional Agricultural Research Station (Warangal)',
    topDistricts: ['Warangal', 'Nalgonda', 'Khammam', 'Karimnagar'],
    agronomy: {
      water: {
        schedule: 'Requires 3–4 light irrigations at 15-day intervals during Zaid summer.',
        scheduleTe: 'వేసవిలో 15 రోజుల వ్యవధిలో 3–4 తేలికపాటి తడులు సరిపోతాయి.',
        criticalStages: ['Pre-flowering (25 DAS)', 'Pod development (40–45 DAS)'],
        criticalStagesTe: ['పూతకు ముందు (25 రోజులు)', 'కాయ అభివృద్ధి (40–45 రోజులు)'],
        savingTip: 'Irrigate early morning or dusk during summer to minimize evaporation loss.',
        savingTipTe: 'వేసవిలో ఉదయం లేదా సాయంత్రం తడి ఇస్తే ఆవిరి నష్టం తగ్గుతుంది.',
      },
      fertilizer: {
        npkRatio: '20 : 50 : 0 kg/ha',
        basal: 'Apply entire NPK at sowing with Rhizobium culture seed treatment.',
        basalTe: 'విత్తేటప్పుడే పూర్తి NPK మరియు రైజోబియం విత్తనశుద్ధి.',
        topDress: 'Spray 2% Urea at flowering if foliage looks pale.',
        topDressTe: 'ఆకులు పాలిపోతే పూత దశలో 2% యూరియా పిచికారీ.',
        micronutrients: 'Use 15 kg Sulphur/ha in light red sandy soils.',
        micronutrientsTe: 'తేలికపాటి ఎర్ర ఇసుక నేలల్లో హెక్టారుకు 15 కిలోల సల్ఫర్.',
      },
      pestWatch: {
        majorPests: [
          { name: 'Whitefly (YMV vector)', nameTe: 'తెల్లదోమ', symptom: 'Tiny white insects under leaves transmitting mosaic yellowing.', symptomTe: 'ఆకుల కింద ఉండి పల్లాకు తెగులును వ్యాపింపజేస్తాయి.' },
          { name: 'Thrips', nameTe: 'తామర పురుగులు', symptom: 'Flower dropping and shrivelled tender pods.', symptomTe: 'పూత రాలడం మరియు లేత కాయలు వంకర్లు తిరగడం.' },
        ],
        ipmAdvisory: 'Yellow sticky traps (15/ha) + Neem oil spray at 20 and 35 DAS.',
        ipmAdvisoryTe: 'పసుపు జిగురు అట్టలు మరియు 20, 35 రోజులకు వేప నూనె పిచికారీ.',
        scoutingWindow: 'Every 5 days from 15 to 50 DAS',
        scoutingWindowTe: '15 నుండి 50 రోజుల వరకు ప్రతి 5 రోజులకు',
      },
    },
  },
  {
    id: 'sesame-swetha',
    name: 'Sesame / Gingelly (Swetha Til)',
    shortName: 'Sesame',
    telugu: 'నువ్వులు (శ్వేత)',
    category: 'Oilseed',
    categoryTe: 'నూనె గింజలు',
    seasons: ['Zaid', 'Kharif'],
    soils: ['Red Loam', 'Laterite', 'Alluvial'],
    phRange: [5.5, 7.8],
    tempRange: [26, 40],
    rainRange: [320, 680],
    humidityRange: [35, 68],
    duration: '85–95 days',
    yieldQha: 11,
    waterMm: 290,
    returnIndex: 83,
    waterEff: 97,
    seedRate: '5 kg/ha',
    spacing: '30 × 15 cm',
    prepMonths: [1],
    sowMonths: [2, 3],
    growMonths: [4],
    harvestMonths: [5],
    note: 'Heat-hardy low-water oilseed prized in Zaid summer rotations across Telangana & Coastal AP.',
    noteTe: 'తక్కువ నీటితో వేసవి ఎండలను తట్టుకునే అధిక లాభదాయక నువ్వుల పంట.',
    sourceRef: 'PJTSAU Oilseed Scheme & ANGRAU',
    topDistricts: ['Karimnagar', 'Adilabad', 'West Godavari', 'Nalgonda'],
    agronomy: {
      water: {
        schedule: 'Light irrigation every 12–15 days; never allow water to stand at stem base.',
        scheduleTe: 'ప్రతి 12–15 రోజులకు తేలికపాటి తడి; కాండం వద్ద నీరు నిల్వకూడదు.',
        criticalStages: ['Branching (25–30 DAS)', 'Flowering & capsule filling (45–60 DAS)'],
        criticalStagesTe: ['కొమ్మల దశ (25–30 రోజులు)', 'పూత, కాయ నిండే దశ (45–60 రోజులు)'],
        savingTip: 'Thin seedlings at 15 DAS to prevent overcrowding and cut moisture demand.',
        savingTipTe: '15 రోజులకు పలుచ చేస్తే మొక్కల మధ్య నీటి పోటీ తగ్గుతుంది.',
      },
      fertilizer: {
        npkRatio: '40 : 20 : 20 kg/ha',
        basal: 'Apply 50% N + full P₂O₅ + full K₂O before sowing.',
        basalTe: 'విత్తే ముందు సగం నత్రజని + పూర్తి భాస్వరం, పొటాష్.',
        topDress: 'Top dress remaining 50% N at 30 DAS followed by light irrigation.',
        topDressTe: 'మిగిలిన సగం నత్రజనిని 30 రోజులకు వేసి తేలికపాటి తడి ఇవ్వాలి.',
        micronutrients: 'Apply Sulphur 20 kg/ha to raise seed oil content by 2–3%.',
        micronutrientsTe: 'నూనె శాతం పెంచేందుకు హెక్టారుకు 20 కిలోల గంధకం.',
      },
      pestWatch: {
        majorPests: [
          { name: 'Leaf Webbler / Capsule Borer', nameTe: 'ఆకుగూడు / కాయ తొలిచే పురుగు', symptom: 'Webbed tender shoots and hollowed seed capsules.', symptomTe: 'లేత చిగుళ్లు గూడు కట్టి కాయలు తొలచడం.' },
          { name: 'Phyllody Disease', nameTe: 'ఫిల్లొడీ తెగులు', symptom: 'Floral parts transformed into green leafy structures.', symptomTe: 'పూలు ఆకుపచ్చని ఆకుల్లా మారిపోవడం.' },
        ],
        ipmAdvisory: 'Control leafhoppers early with Neem oil to curb phyllody transmission.',
        ipmAdvisoryTe: 'ఫిల్లొడీ నివారణకు పచ్చదోమను ముందుగానే వేప నూనెతో నియంత్రించాలి.',
        scoutingWindow: 'Weekly between 20 and 65 DAS',
        scoutingWindowTe: '20 నుండి 65 రోజుల మధ్య వారానికోసారి',
      },
    },
  },
  {
    id: 'jowar-ntj2',
    name: 'Sorghum / Jowar (NTJ-2)',
    shortName: 'Sorghum',
    telugu: 'జొన్న (NTJ-2)',
    category: 'Cereal',
    categoryTe: 'తృణధాన్యాలు',
    seasons: ['Rabi', 'Kharif'],
    soils: ['Black Cotton', 'Red Loam'],
    phRange: [6.0, 8.2],
    tempRange: [18, 34],
    rainRange: [350, 700],
    humidityRange: [38, 65],
    duration: '105–115 days',
    yieldQha: 32,
    waterMm: 410,
    returnIndex: 74,
    waterEff: 92,
    seedRate: '10 kg/ha',
    spacing: '45 × 15 cm',
    prepMonths: [9],
    sowMonths: [10],
    growMonths: [11, 12],
    harvestMonths: [1],
    note: 'Resilient grain + fodder staple tailored to dryland Kurnool, Nalgonda, and Adilabad winters.',
    noteTe: 'కర్నూలు, నల్గొండ, ఆదిలాబాద్ మెట్ట ప్రాంతాలకు ధాన్యం మరియు పశుగ్రాసం ఇచ్చే దృఢమైన పంట.',
    sourceRef: 'IIMR Hyderabad & ANGRAU',
    topDistricts: ['Kurnool', 'Nalgonda', 'Adilabad', 'Anantapur', 'Prakasam'],
    agronomy: {
      water: {
        schedule: 'Thrives on residual soil moisture; 1–2 supplemental irrigations double fodder + grain.',
        scheduleTe: 'నిల్వ తేమపై బాగా పెరుగుతుంది; 1–2 తడులతో గింజ, పశుగ్రాసం రెట్టింపు అవుతుంది.',
        criticalStages: ['Panicle initiation (35–40 DAS)', 'Booting & flowering (55–65 DAS)'],
        criticalStagesTe: ['కంకి దశ (35–40 రోజులు)', 'పొట్ట, పూత దశ (55–65 రోజులు)'],
        savingTip: 'Dust mulching through inter-cultivation closes soil cracks and locks in moisture.',
        savingTipTe: 'అంతరకృషి చేస్తే నేల పగుళ్లు మూసుకుపోయి తేమ నిల్వ ఉంటుంది.',
      },
      fertilizer: {
        npkRatio: '60 : 40 : 30 kg/ha (Rabi)',
        basal: 'Band-place 50% N + full P₂O₅ and K₂O at sowing.',
        basalTe: 'విత్తే ముందు సగం నత్రజని + పూర్తి భాస్వరం, పొటాష్.',
        topDress: 'Apply remaining N at 30 DAS after light shower or irrigation.',
        topDressTe: 'మిగిలిన నత్రజనిని 30 రోజులకు తేలికపాటి తడి తర్వాత వేయాలి.',
        micronutrients: 'Zinc sulphate 15 kg/ha in calcareous black soils.',
        micronutrientsTe: 'సున్నపు నల్లరేగడి నేలల్లో హెక్టారుకు 15 కిలోల జింక్ సల్ఫేట్.',
      },
      pestWatch: {
        majorPests: [
          { name: 'Shoot Fly', nameTe: 'మొవ్వు ఈగ', symptom: 'Dead heart in young seedlings under 28 DAS with foul smell.', symptomTe: '28 రోజులలోపు మొలకల్లో మొవ్వు ఎండిపోయి దుర్వాసన రావడం.' },
          { name: 'Stem Borer', nameTe: 'కాండం తొలిచే పురుగు', symptom: 'Shot holes on expanding leaves and tunneled stalks.', symptomTe: 'విచ్చుకుంటున్న ఆకులపై రంధ్రాలు మరియు కాండం నష్టం.' },
        ],
        ipmAdvisory: 'Complete sowing early in the window to escape shoot fly; apply higher seed rate slightly.',
        ipmAdvisoryTe: 'మొవ్వు ఈగను తప్పించుకోవడానికి సరైన సమయంలో త్వరగా విత్తుకోవాలి.',
        scoutingWindow: 'Weekly during first 35 days',
        scoutingWindowTe: 'తొలి 35 రోజుల వరకు వారానికోసారి',
      },
    },
  },
];

export const MONTHS_EN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export const MONTHS_TE = ['జన', 'ఫిబ్ర', 'మార్చి', 'ఏప్రి', 'మే', 'జూన్', 'జూలై', 'ఆగ', 'సెప్టె', 'అక్టో', 'నవం', 'డిసె'];

export function computeSuitability(crop: CropVariety, filters: FieldFilters): RankedCrop {
  let score = 46;
  const reasons: RankedCrop['reasons'] = [];

  // Season match (+16)
  if (crop.seasons.includes(filters.season)) {
    score += 16;
    reasons.push({
      en: `${filters.season} optimal`,
      te: `${filters.season} అనుకూలం`,
      tone: 'positive',
    });
  } else {
    score -= 10;
    reasons.push({
      en: `Best in ${crop.seasons[0]}`,
      te: `${crop.seasons[0]} లో ఉత్తమం`,
      tone: 'caution',
    });
  }

  // Soil match (+14 primary, +9 secondary)
  if (crop.soils.includes(filters.soil)) {
    if (crop.soils[0] === filters.soil) {
      score += 14;
      reasons.push({
        en: `${filters.soil} ideal`,
        te: `${filters.soil} శ్రేష్ఠం`,
        tone: 'positive',
      });
    } else {
      score += 9;
      reasons.push({
        en: `${filters.soil} compatible`,
        te: `${filters.soil} సరిపోతుంది`,
        tone: 'neutral',
      });
    }
  } else {
    score -= 6;
    reasons.push({
      en: `Prefers ${crop.soils[0]}`,
      te: `${crop.soils[0]} మేలు`,
      tone: 'caution',
    });
  }

  // pH range (+7)
  const phMid = (crop.phRange[0] + crop.phRange[1]) / 2;
  if (filters.ph >= crop.phRange[0] && filters.ph <= crop.phRange[1]) {
    score += Math.max(2, Math.round(7 - Math.abs(filters.ph - phMid) * 3));
    reasons.push({
      en: `pH ${crop.phRange[0]}–${crop.phRange[1]} aligned`,
      te: `pH ${crop.phRange[0]}–${crop.phRange[1]} సరిపోయింది`,
      tone: 'positive',
    });
  } else {
    score -= Math.min(18, Math.round(Math.min(Math.abs(filters.ph - crop.phRange[0]), Math.abs(filters.ph - crop.phRange[1])) * 10));
    reasons.push({
      en: `Needs pH ${crop.phRange[0]}–${crop.phRange[1]}`,
      te: `pH ${crop.phRange[0]}–${crop.phRange[1]} అవసరం`,
      tone: 'caution',
    });
  }

  // Temperature (+6)
  const tempMid = (crop.tempRange[0] + crop.tempRange[1]) / 2;
  if (filters.temp >= crop.tempRange[0] && filters.temp <= crop.tempRange[1]) {
    score += Math.max(2, Math.round(6 - Math.abs(filters.temp - tempMid) * 0.4));
  } else {
    score -= Math.min(12, Math.round(Math.min(Math.abs(filters.temp - crop.tempRange[0]), Math.abs(filters.temp - crop.tempRange[1])) * 2));
  }

  // Rainfall (+6)
  const rainMid = (crop.rainRange[0] + crop.rainRange[1]) / 2;
  if (filters.rainfall >= crop.rainRange[0] && filters.rainfall <= crop.rainRange[1]) {
    score += Math.max(2, Math.round(6 - Math.abs(filters.rainfall - rainMid) / 90));
  } else {
    score -= Math.min(14, Math.round(Math.min(Math.abs(filters.rainfall - crop.rainRange[0]), Math.abs(filters.rainfall - crop.rainRange[1])) / 45));
  }

  // Humidity (+5)
  const humMid = (crop.humidityRange[0] + crop.humidityRange[1]) / 2;
  if (filters.humidity >= crop.humidityRange[0] && filters.humidity <= crop.humidityRange[1]) {
    score += Math.max(1, Math.round(5 - Math.abs(filters.humidity - humMid) / 6));
  } else {
    score -= Math.min(8, Math.round(Math.min(Math.abs(filters.humidity - crop.humidityRange[0]), Math.abs(filters.humidity - crop.humidityRange[1])) / 4));
  }

  if (crop.returnIndex >= 86) {
    reasons.push({ en: 'High return', te: 'అధిక ఆదాయం', tone: 'neutral' });
  } else if (crop.waterEff >= 90) {
    reasons.push({ en: 'Water saver', te: 'నీటి ఆదా', tone: 'neutral' });
  }

  return {
    ...crop,
    score: Math.max(38, Math.min(97, score)),
    reasons: reasons.slice(0, 3),
  };
}

export const UI_COPY = {
  en: {
    brandSubtitle: 'Andhra Pradesh & Telangana',
    navRecommend: 'Recommendations',
    navExplorer: 'Dataset Explorer',
    dataSources: 'Data Sources',
    filtersTitle: 'Field & Climate Inputs',
    reset: 'Reset',
    autoFill: 'Auto-Fill Historical Baseline',
    autoFillSub: 'Loads ANGRAU / PJTSAU 10-year district averages',
    state: 'State',
    district: 'District',
    season: 'Season',
    soilType: 'Soil Type',
    soilPh: 'Soil pH',
    temperature: 'Avg Temperature',
    rainfall: 'Seasonal Rainfall',
    humidity: 'Relative Humidity',
    updateBtn: 'Update Recommendations',
    openFilters: 'Filters',
    closeFilters: 'Close',
    recommendedFor: 'Recommended Crops for',
    rankedMatches: 'Top 4 Ranked Matches',
    selectToCompare: 'Select up to 3 crops to compare',
    suitability: 'Suitability',
    expectedYield: 'Expected Yield',
    waterNeed: 'Water Need',
    duration: 'Duration',
    compare: 'Compare',
    viewDetails: 'Details',
    timelineTitle: 'Sowing-to-Harvest Timeline',
    timelineSub: '12-month crop calendar showing prep, sowing, growth, and harvest windows',
    prep: 'Prep',
    sow: 'Sowing',
    grow: 'Growth',
    harvest: 'Harvest',
    comparisonTitle: 'Side-by-Side Comparison',
    comparisonSub: 'Compare suitability, expected yield, water efficiency, and net return',
    agronomyTitle: 'Agronomy Notes',
    agronomySub: 'Practical field guidelines tailored to the selected crop variety',
    tabWater: 'Water',
    tabFertilizer: 'Fertilizer / NPK',
    tabPest: 'Pest Watch',
    openDatasetBtn: 'Explore Full Dataset',
    explorerTitle: 'AP-TS Crop Dataset Explorer',
    explorerSub: 'Search, filter, sort, and export 12 benchmark cultivars aligned with ANGRAU & PJTSAU',
    searchPlaceholder: 'Search crop, Telugu name, district, or category…',
    allSeasons: 'All Seasons',
    allSoils: 'All Soils',
    allWater: 'All Water Levels',
    exportCsv: 'Export CSV',
    backToRecommend: 'Back to Recommendations',
    noMatches: 'No cultivars match your active filters.',
    clearFilters: 'Clear Filters',
    footerNote: 'AgroSense AP-TS · Agronomic reference aligned with ANGRAU (Guntur) & PJTSAU (Hyderabad) seasonal advisories.',
  },
  te: {
    brandSubtitle: 'ఆంధ్రప్రదేశ్ & తెలంగాణ',
    navRecommend: 'సిఫార్సులు',
    navExplorer: 'డేటాసెట్ ఎక్స్‌ప్లోరర్',
    dataSources: 'డేటా మూలాలు',
    filtersTitle: 'పొలం & వాతావరణ వివరాలు',
    reset: 'రీసెట్',
    autoFill: 'చారిత్రక సగటు విలువలు నింపు',
    autoFillSub: 'ANGRAU / PJTSAU 10 ఏళ్ల జిల్లా సగటులు',
    state: 'రాష్ట్రం',
    district: 'జిల్లా',
    season: 'సీజన్ / కాలం',
    soilType: 'నేల రకం',
    soilPh: 'నేల pH',
    temperature: 'సగటు ఉష్ణోగ్రత',
    rainfall: 'సీజనల్ వర్షపాతం',
    humidity: 'గాలిలో తేమ',
    updateBtn: 'సిఫార్సులు చూపు',
    openFilters: 'ఫిల్టర్లు',
    closeFilters: 'మూసివేయి',
    recommendedFor: 'సిఫార్సు చేసిన పంటలు:',
    rankedMatches: 'టాప్ 4 ఉత్తమ పంటలు',
    selectToCompare: 'పోలిక కోసం గరిష్టంగా 3 పంటలు ఎంచుకోండి',
    suitability: 'అనుకూలత',
    expectedYield: 'అంచనా దిగుబడి',
    waterNeed: 'నీటి అవసరం',
    duration: 'పంట కాలం',
    compare: 'పోల్చు',
    viewDetails: 'వివరాలు',
    timelineTitle: 'విత్తనం నుండి కోత కాలక్రమం',
    timelineSub: '12 నెలల పంట క్యాలెండర్ (తయారీ, విత్తనం, ఎదుగుదల, కోత)',
    prep: 'తయారీ',
    sow: 'విత్తనం',
    grow: 'ఎదుగుదల',
    harvest: 'కోత',
    comparisonTitle: 'పంటల పోలిక చార్ట్',
    comparisonSub: 'అనుకూలత, దిగుబడి, నీటి సామర్థ్యం మరియు ఆదాయం పోలిక',
    agronomyTitle: 'సాగు సూచనలు',
    agronomySub: 'ఎంచుకున్న పంట రకానికి ఆచరణాత్మక పొలం మార్గదర్శకాలు',
    tabWater: 'నీటి యాజమాన్యం',
    tabFertilizer: 'ఎరువులు / NPK',
    tabPest: 'సస్యరక్షణ / తెగుళ్లు',
    openDatasetBtn: 'పూర్తి డేటాసెట్ చూడండి',
    explorerTitle: 'AP-TS పంట డేటాసెట్ ఎక్స్‌ప్లోరర్',
    explorerSub: 'ANGRAU & PJTSAU ఆధారిత 12 ప్రామాణిక పంట రకాలను వెతికి, ఎగుమతి చేయండి',
    searchPlaceholder: 'పంట పేరు, తెలుగు పేరు లేదా జిల్లా వెతకండి…',
    allSeasons: 'అన్ని సీజన్లు',
    allSoils: 'అన్ని నేలలు',
    allWater: 'అన్ని నీటి స్థాయిలు',
    exportCsv: 'CSV ఎగుమతి',
    backToRecommend: 'సిఫార్సులకు తిరిగి వెళ్ళు',
    noMatches: 'ఎంచుకున్న ఫిల్టర్లకు సరిపోయే పంటలు లేవు.',
    clearFilters: 'ఫిల్టర్లు తొలగించు',
    footerNote: 'AgroSense AP-TS · ANGRAU (గుంటూరు) & PJTSAU (హైదరాబాద్) కాలానుగుణ సలహాల ఆధారంగా.',
  },
};

export const SEASON_LABELS: Record<SeasonName, { en: string; te: string }> = {
  Kharif: { en: 'Kharif (Jun – Nov)', te: 'ఖరీఫ్ (జూన్ – నవంబర్)' },
  Rabi: { en: 'Rabi (Nov – Mar)', te: 'రబీ (నవంబర్ – మార్చి)' },
  Zaid: { en: 'Zaid / Summer (Mar – Jun)', te: 'వేసవి / జైద్ (మార్చి – జూన్)' },
};

export const SOIL_LABELS: Record<SoilType, { en: string; te: string }> = {
  'Black Cotton': { en: 'Black Cotton (Vertisol)', te: 'నల్లరేగడి (వర్టిసోల్)' },
  Alluvial: { en: 'Alluvial (Deltaic)', te: 'ఒండ్రు నేల (డెల్టా)' },
  'Red Loam': { en: 'Red Loam (Alfisol)', te: 'ఎర్ర గరప నేల (ఆల్ఫిసోల్)' },
  Laterite: { en: 'Laterite', te: 'లాటరైట్ నేల' },
};
