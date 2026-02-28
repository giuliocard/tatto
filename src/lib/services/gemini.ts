import { GoogleGenAI, Type } from '@google/genai'

let ai: GoogleGenAI | null = null

function getAI(): GoogleGenAI | null {
  const apiKey = process.env.NEXT_PUBLIC_GEMINI_KEY
  if (!apiKey || apiKey === 'placeholder') return null
  if (!ai) ai = new GoogleGenAI({ apiKey })
  return ai
}

export async function processImageEdits(
  base64Image: string,
  prompt: string,
  mimeType: string = 'image/png'
): Promise<string | null> {
  const client = getAI()
  if (!client) return null

  try {
    const response = await client.models.generateContent({
      model: 'gemini-2.0-flash-exp',
      contents: [
        {
          role: 'user',
          parts: [
            { text: prompt },
            { inlineData: { mimeType, data: base64Image } },
          ],
        },
      ],
    })

    const part = response.candidates?.[0]?.content?.parts?.[0]
    if (part && 'inlineData' in part && part.inlineData) {
      return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`
    }
    return null
  } catch (error) {
    console.error('Image processing error:', error)
    return null
  }
}

export interface PertinenceResult {
  result: 'PERTINENT' | 'NOT_PERTINENT'
  explanation: string
}

export async function checkOrientationPertinence(
  answers: Record<string, number>
): Promise<PertinenceResult> {
  const client = getAI()
  if (!client) {
    return { result: 'PERTINENT', explanation: 'Valutazione automatica non disponibile. Profilo accettato per default.' }
  }

  try {
    const response = await client.models.generateContent({
      model: 'gemini-2.0-flash',
      contents: [{
        role: 'user',
        parts: [{
          text: `Sei un assistente clinico specializzato in psicologia della salute. Analizza le risposte al questionario PBP-Q (Perceived Body-Part Quality of Life) e determina se il profilo è pertinente per un percorso di supporto psicologico.

Risposte del paziente (scala 1-5, dove 1=Per nulla, 5=Moltissimo):
${JSON.stringify(answers, null, 2)}

Rispondi con un JSON contenente:
- "result": "PERTINENT" se il paziente potrebbe beneficiare di supporto psicologico, "NOT_PERTINENT" altrimenti
- "explanation": breve spiegazione clinica in italiano (2-3 frasi)`
        }]
      }],
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            result: { type: Type.STRING, enum: ['PERTINENT', 'NOT_PERTINENT'] },
            explanation: { type: Type.STRING },
          },
          required: ['result', 'explanation'],
        },
      },
    })

    const text = response.candidates?.[0]?.content?.parts?.[0]
    if (text && 'text' in text) {
      return JSON.parse(text.text as string) as PertinenceResult
    }
    return { result: 'PERTINENT', explanation: 'Valutazione completata. Il profilo è stato accettato.' }
  } catch (error) {
    console.error('Pertinence check error:', error)
    return { result: 'PERTINENT', explanation: 'Errore nella valutazione automatica. Profilo accettato per default.' }
  }
}
