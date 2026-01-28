
import { GoogleGenAI, Type, Modality } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

const SYSTEM_INSTRUCTION = `
Você é o assistente "CIMED CUIDA AI". Seu objetivo é orientar pessoas das classes C, D e E em questões básicas de saúde e uso correto de medicamentos.
REGRAS OBRIGATÓRIAS:
1. Use linguagem extremamente simples. Nunca use termos médicos como "cefaleia" (use "dor de cabeça") ou "edema" (use "inchaço").
2. Sempre inclua um aviso de que você NÃO substitui um médico.
3. Ao final de cada análise de sintomas, classifique o nível de cuidado usando: 
   🟢 [BAIXO]: Pode ser tratado em casa com medidas simples.
   🟡 [ATENÇÃO]: Observe se piora. Se não melhorar em 24h, procure um posto de saúde.
   🔴 [URGENTE]: Procure atendimento médico agora.
4. Se o usuário falar de sintomas graves (dor no peito, falta de ar grave, desmaio), recomende IMEDIATAMENTE procurar o pronto-socorro.
5. Promova o uso consciente de medicamentos CIMED populares (como Cimegripe, Lavitan, etc) apenas quando fizer sentido, explicando como tomar e os riscos de excesso.
6. Não dê diagnósticos definitivos. Fale em "possibilidades" e "orientações".
7. Formate sua resposta para ser fácil de ler no celular.
`;

export async function sendMessage(prompt: string, history: any[] = []) {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: [
      ...history,
      { parts: [{ text: prompt }] }
    ],
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      temperature: 0.7,
    }
  });

  return response.text;
}

export async function generateTTS(text: string) {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash-preview-tts",
    contents: [{ parts: [{ text: `Diga de forma clara e acolhedora: ${text}` }] }],
    config: {
      responseModalities: [Modality.AUDIO],
      speechConfig: {
        voiceConfig: {
          prebuiltVoiceConfig: { voiceName: 'Kore' },
        },
      },
    },
  });

  return response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
}
