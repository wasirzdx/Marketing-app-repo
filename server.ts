import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.post('/api/strategy-analyze', async (req, res) => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      res.status(503).json({
        error:
          'GEMINI_API_KEY is not configured. Add a Gemini API key in Settings > Secrets to run strategic reasoning.',
      });
      return;
    }

    const { brandContext, targetObjective, monthlyBudget } = req.body ?? {};
    if (typeof brandContext !== 'string' || brandContext.trim().length < 8) {
      res.status(400).json({
        error: 'Provide a brand and market description of at least 8 characters.',
      });
      return;
    }

    try {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });

      const prompt = [
        `Brand & Bottleneck: ${brandContext.trim()}`,
        `90-Day Objective: ${String(targetObjective || 'Scale qualified revenue pipeline').trim()}`,
        `Monthly Budget: ${String(monthlyBudget || '$35,000 / mo').trim()}`,
      ].join('\n');

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: prompt,
        config: {
          thinkingConfig: {
            thinkingLevel: ThinkingLevel.HIGH,
          },
          systemInstruction:
            'You are the Chief Growth Architect at RZDX MARKETING BEE, a luxury-tech marketing agency. Given a client brief, construct a concrete, unit-economics-driven 90-day channel allocation and execution blueprint. Keep prose crisp, authoritative, and quantitative. Avoid vague marketing buzzwords.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              executiveSummary: {
                type: Type.STRING,
                description:
                  'A concise 2-3 sentence strategic thesis grounded in unit economics.',
              },
              projectedLiftRange: {
                type: Type.STRING,
                description:
                  'Realistic 90-day improvement estimate, e.g. "+140% to +210% Pipeline" or "3.4x - 4.1x ROAS".',
              },
              riskMitigation: {
                type: Type.STRING,
                description:
                  'One concise sentence identifying the primary acquisition risk and how to hedge it.',
              },
              channelAllocation: {
                type: Type.ARRAY,
                description: 'Exactly 3 channels summing to 100% of budget.',
                items: {
                  type: Type.OBJECT,
                  properties: {
                    channel: { type: Type.STRING },
                    sharePercent: { type: Type.INTEGER },
                    rationale: { type: Type.STRING },
                  },
                  required: ['channel', 'sharePercent', 'rationale'],
                },
              },
              ninetyDayRoadmap: {
                type: Type.ARRAY,
                description: 'Exactly 3 sequential 30-day phases.',
                items: {
                  type: Type.OBJECT,
                  properties: {
                    phase: { type: Type.STRING },
                    focus: { type: Type.STRING },
                    keyDeliverables: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING },
                    },
                  },
                  required: ['phase', 'focus', 'keyDeliverables'],
                },
              },
            },
            required: [
              'executiveSummary',
              'projectedLiftRange',
              'riskMitigation',
              'channelAllocation',
              'ninetyDayRoadmap',
            ],
          },
        },
      });

      const rawText = (response.text ?? '').trim();
      if (!rawText) {
        res.status(502).json({ error: 'Empty response received from strategy model.' });
        return;
      }

      const analysis = JSON.parse(rawText);
      res.json({ analysis });
    } catch (error: unknown) {
      const message =
        error instanceof Error ? error.message : 'Strategy generation failed.';
      res.status(500).json({ error: message });
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distPath, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Production bundle not found. Run npm run build first.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`RZDX MARKETING BEE server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
