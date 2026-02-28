export interface PBPQuestion {
  id: string
  text: string
  factor: 'PW' | 'IR' | 'AS' | 'EVAL'
  factorLabel: string
}

export const PBP_Q_ITEMS: PBPQuestion[] = [
  // Factor 1: Psychological Well-being (PW)
  { id: '33', text: 'Frequenza dell\'attivit\u00E0 sessuale', factor: 'PW', factorLabel: 'Benessere Psicologico' },
  { id: '31', text: 'Qualit\u00E0 dell\'attivit\u00E0 sessuale', factor: 'PW', factorLabel: 'Benessere Psicologico' },
  { id: '32', text: 'Desiderio sessuale', factor: 'PW', factorLabel: 'Benessere Psicologico' },
  { id: '41', text: 'Soddisfazione per il proprio peso', factor: 'PW', factorLabel: 'Benessere Psicologico' },
  { id: '2', text: 'Qualit\u00E0 del sonno', factor: 'PW', factorLabel: 'Benessere Psicologico' },
  // Factor 2: Interpersonal Relationships (IR)
  { id: '13', text: 'Qualit\u00E0 dei rapporti familiari', factor: 'IR', factorLabel: 'Relazioni Interpersonali' },
  { id: '7', text: 'Quantit\u00E0 di relazioni sociali', factor: 'IR', factorLabel: 'Relazioni Interpersonali' },
  { id: '30', text: 'Qualit\u00E0 del rapporto di coppia', factor: 'IR', factorLabel: 'Relazioni Interpersonali' },
  // Factor 4: Autonomy and Safety (AS)
  { id: '35', text: 'Livello di Autonomia', factor: 'AS', factorLabel: 'Autonomia e Sicurezza' },
  { id: '38', text: 'Senso di sicurezza', factor: 'AS', factorLabel: 'Autonomia e Sicurezza' },
  { id: '44', text: 'Interferenza con le abilit\u00E0 domestiche', factor: 'AS', factorLabel: 'Autonomia e Sicurezza' },
  // Final evaluation
  { id: '64', text: 'Miglioramento della qualit\u00E0 di vita grazie alla protesi/dispositivo', factor: 'EVAL', factorLabel: 'Valutazione Finale' },
]

export const LIKERT_OPTIONS = [
  { value: 1, label: 'Per nulla' },
  { value: 2, label: 'Poco' },
  { value: 3, label: 'Abbastanza' },
  { value: 4, label: 'Molto' },
  { value: 5, label: 'Moltissimo' },
]

export function getPBPQuestions(): PBPQuestion[] {
  return PBP_Q_ITEMS
}
