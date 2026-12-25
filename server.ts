import 'dotenv/config';
import express from 'express';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI } from '@google/genai';
import {
  CROPS,
  DISTRICT_BASELINES,
  FieldFilters,
  MONTHS_EN,
  SeasonName,
  SoilType,
  StateName,
  computeSuitability,
} from './src/data/agrosenseData.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProd = process.env.NODE_ENV === 'production';

const VALID_STATES = new Set<StateName>(['Andhra Pradesh', 'Telangana']);
const VALID_SEASONS = new Set<SeasonName>(['Kharif', 'Rabi', 'Zaid']);
const VALID_SOILS = new Set<SoilType>(['Black Cotton', 'Alluvial', 'Red Loam', 'Laterite']);

function getAiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

function monthNames(nums: number[]): string {
  return nums.map((n) => MONTHS_EN[n - 1] ?? '').filter(Boolean).join(', ');
}

function sanitizeFilters(raw: unknown): FieldFilters | null {
  if (!raw || typeof raw !== 'object') return null;
  const f = raw as Record<string, unknown>;
  const state = typeof f.state === 'string' && VALID_STATES.has(f.state as StateName)
    ? (f.state as StateName)
    : 'Andhra Pradesh';
  const district = typeof f.district === 'string' && f.district in DISTRICT_BASELINES
    ? f.district
    : 'Guntur';
  const season = typeof f.season === 'string' && VALID_SEASONS.has(f.season as SeasonName)
    ? (f.season as SeasonName)
    : 'Kharif';
  const soil = typeof f.soil === 'string' && VALID_SOILS.has(f.soil as SoilType)
    ? (f.soil as SoilType)
    : 'Black Cotton';
  const ph = Math.min(9.0, Math.max(4.5, Number(f.ph) || 6.8));
  const temp = Math.min(42, Math.max(15, Number(f.temp) || 29));
  const rainfall = Math.min(1600, Math.max(80, Number(f.rainfall) || 880));
  const humidity = Math.min(95, Math.max(30, Number(f.humidity) || 72));
  return { state, district, season, soil, ph, temp, rainfall, humidity };
}

function buildDatasetSummary(filters: FieldFilters | null): string {
  const cropLines = CROPS.map((c) => {
    const pests = c.agronomy.pestWatch.majorPests
      .map((p) => `${p.name} (${p.symptom})`)
      .join('; ');
    return [
      `- ${c.name} [${c.telugu}] (${c.category})`,
      `  Seasons: ${c.seasons.join('/')} | Soils: ${c.soils.join('/')}`,
      `  pH: ${c.phRange[0]}–${c.phRange[1]} | Temp: ${c.tempRange[0]}–${c.tempRange[1]}°C | Rainfall: ${c.rainRange[0]}–${c.rainRange[1]}mm | Humidity: ${c.humidityRange[0]}–${c.humidityRange[1]}%`,
      `  Duration: ${c.duration} | Avg Yield: ${c.yieldQha} q/ha | Water Need: ${c.waterMm} mm | Water Efficiency: ${c.waterEff}/100 | Net Return Index: ${c.returnIndex}/100`,
      `  Seed Rate: ${c.seedRate} | Spacing: ${c.spacing} | Top Districts: ${c.topDistricts.join(', ')}`,
      `  Calendar: Prep(${monthNames(c.prepMonths)}) | Sow(${monthNames(c.sowMonths)}) | Grow(${monthNames(c.growMonths)}) | Harvest(${monthNames(c.harvestMonths)})`,
      `  Water Note: ${c.agronomy.water.schedule} Tip: ${c.agronomy.water.savingTip}`,
      `  NPK: ${c.agronomy.fertilizer.npkRatio}. Basal: ${c.agronomy.fertilizer.basal} Top-dress: ${c.agronomy.fertilizer.topDress}`,
      `  Pests: ${pests}. IPM: ${c.agronomy.pestWatch.ipmAdvisory}`,
      `  Source: ${c.sourceRef}`,
    ].join('\n');
  }).join('\n\n');

  const baselineLines = Object.entries(DISTRICT_BASELINES)
    .map(([district, b]) => {
      return `- ${district} (${b.agroZone}): Dominant soil ${b.soil}, pH ${b.ph} | Kharif(${b.seasons.Kharif.temp}°C, ${b.seasons.Kharif.rainfall}mm, ${b.seasons.Kharif.humidity}% RH) | Rabi(${b.seasons.Rabi.temp}°C, ${b.seasons.Rabi.rainfall}mm, ${b.seasons.Rabi.humidity}% RH) | Zaid(${b.seasons.Zaid.temp}°C, ${b.seasons.Zaid.rainfall}mm, ${b.seasons.Zaid.humidity}% RH)`;
    })
    .join('\n');

  let activeSection = '';
  if (filters) {
    const ranked = CROPS.map((c) => computeSuitability(c, filters))
      .sort((a, b) => b.score - a.score)
      .slice(0, 6);
    const rankedText = ranked
      .map((c, i) => `  #${i + 1} ${c.name}: ${c.score}% match (Yield ${c.yieldQha} q/ha, Water ${c.waterMm} mm, Return ${c.returnIndex}/100)`)
      .join('\n');
    activeSection = `\n\nCURRENT USER FIELD SELECTION:\n- Location: ${filters.district}, ${filters.state}\n- Season: ${filters.season} | Soil: ${filters.soil}\n- pH: ${filters.ph.toFixed(1)} | Temp: ${filters.temp}°C | Rainfall: ${filters.rainfall} mm | Humidity: ${filters.humidity}%\n- Live Suitability Ranking:\n${rankedText}`;
  }

  return `CURATED AGROSENSE AP-TS CROP DATASET (${CROPS.length} benchmark cultivars aligned with ANGRAU & PJTSAU):\n\n${cropLines}\n\nDISTRICT HISTORICAL BASELINES (12 districts across AP & TS):\n${baselineLines}${activeSection}`;
}

interface ChatMessageInput {
  role: 'user' | 'assistant';
  text: string;
}

function sanitizeMessages(raw: unknown): ChatMessageInput[] {
  if (!Array.isArray(raw)) return [];
  const clean: ChatMessageInput[] = [];
  for (const item of raw.slice(-16)) {
    if (!item || typeof item !== 'object') continue;
    const m = item as Record<string, unknown>;
    const role = m.role === 'assistant' ? 'assistant' : m.role === 'user' ? 'user' : null;
    const text = typeof m.text === 'string' ? m.text.trim().slice(0, 1500) : '';
    if (role && text) {
      clean.push({ role, text });
    }
  }
  return clean;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '64kb' }));

  app.post('/api/chat', async (req, res) => {
    try {
      const ai = getAiClient();
      if (!ai) {
        return res.status(503).json({
          error:
            'Gemini API key is not configured yet. Please check Settings > Secrets to attach GEMINI_API_KEY.',
        });
      }

      const body = req.body as Record<string, unknown> | undefined;
      const messages = sanitizeMessages(body?.messages);
      if (messages.length === 0 || messages[messages.length - 1].role !== 'user') {
        return res.status(400).json({ error: 'Please enter a valid question.' });
      }

      const lang = body?.lang === 'te' ? 'te' : 'en';
      const filters = sanitizeFilters(body?.filters);
      const datasetContext = buildDatasetSummary(filters);

      const systemInstruction = `You are AgroSense Advisor, a calm, practical agricultural assistant embedded inside the AgroSense AP-TS dashboard for farmers and students in Andhra Pradesh and Telangana.

STRICT GROUNDING RULES:
1. Answer primarily using the CURATED AGROSENSE AP-TS CROP DATASET and DISTRICT HISTORICAL BASELINES provided below.
2. Quote exact figures (suitability %, yield in q/ha, water need in mm, NPK kg/ha, pH/temp/rainfall/humidity windows, sowing/harvest months) from the dataset when relevant.
3. If the user asks about a crop, variety, market price, or chemical dose NOT included in the dataset below, clearly state that it is outside the curated 12-cultivar AgroSense AP-TS dataset and briefly suggest consulting their Mandal Agricultural Officer / Rythu Vedika or ANGRAU/PJTSAU bulletins.
4. Keep answers clear, concise, and easy to scan (short paragraphs or bullet points, max ~180 words unless the user asks for a detailed breakdown).
5. Language: Reply in ${lang === 'te' ? 'natural, simple Telugu (తెలుగు) using English units like q/ha, mm, kg/ha, and pH' : 'clear, friendly English (matching Telugu script if the user writes in Telugu)'}.

${datasetContext}`;

      const input =
        messages.length === 1
          ? messages[0].text
          : messages
              .map((m) => `${m.role === 'user' ? 'User' : 'AgroSense Advisor'}: ${m.text}`)
              .join('\n\n') + '\n\nAgroSense Advisor:';

      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        input,
        system_instruction: systemInstruction,
        generation_config: {
          thinking_level: 'low',
        },
        store: false,
      });

      const reply = interaction.output_text?.trim();
      if (!reply) {
        return res.status(502).json({
          error: 'No response text was returned by the advisor model. Please try again.',
        });
      }

      return res.json({ reply });
    } catch (err: unknown) {
      const errorObj = err as { status?: number; message?: string };
      const status = typeof errorObj?.status === 'number' ? errorObj.status : 500;
      const rawMessage = errorObj?.message || 'Unable to reach the advisor service.';

      if (status === 403 || rawMessage.includes('API_KEY_INVALID') || status === 401) {
        return res.status(403).json({
          error: 'Invalid or unauthorized Gemini API key. Please check Settings > Secrets.',
        });
      }
      if (status === 429) {
        return res.status(429).json({
          error: 'Rate limit reached. Please wait a moment and try again.',
        });
      }

      console.error('[/api/chat] Error:', rawMessage);
      return res.status(status >= 400 && status < 600 ? status : 500).json({
        error: 'The advisor could not process your request right now. Please try again.',
      });
    }
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir));
      app.get('*', (_req, res) => {
        res.sendFile(path.join(distDir, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`AgroSense AP-TS server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
