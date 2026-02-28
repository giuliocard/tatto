import { z } from 'zod'

// ---- Login ----
export const loginSchema = z.object({
  email: z
    .string()
    .min(1, 'L\'email è obbligatoria')
    .email('Email non valida'),
  password: z
    .string()
    .min(6, 'La password deve contenere almeno 6 caratteri'),
})

export type LoginData = z.infer<typeof loginSchema>

// ---- Register ----
export const registerSchema = z.object({
  name: z
    .string()
    .min(2, 'Il nome deve contenere almeno 2 caratteri'),
  email: z
    .string()
    .min(1, 'L\'email è obbligatoria')
    .email('Email non valida'),
  password: z
    .string()
    .min(8, 'La password deve contenere almeno 8 caratteri')
    .regex(/[A-Z]/, 'La password deve contenere almeno una lettera maiuscola')
    .regex(/[0-9]/, 'La password deve contenere almeno un numero'),
  confirmPassword: z
    .string()
    .min(1, 'Conferma la password'),
  role: z.enum(['patient', 'clinician', 'admin'], {
    error: 'Seleziona un ruolo valido',
  }),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Le password non coincidono',
  path: ['confirmPassword'],
})

export type RegisterData = z.infer<typeof registerSchema>

// ---- Intake (Step 1 — Dati Personali) ----
const CODICE_FISCALE_REGEX = /^[A-Z]{6}[0-9]{2}[A-Z][0-9]{2}[A-Z][0-9]{3}[A-Z]$/i
const ITALIAN_PHONE_REGEX = /^(\+39\s?)?3[0-9]{2}\s?[0-9]{6,7}$/

export const intakeSchema = z.object({
  firstName: z
    .string()
    .min(2, 'Il nome deve contenere almeno 2 caratteri'),
  lastName: z
    .string()
    .min(2, 'Il cognome deve contenere almeno 2 caratteri'),
  fiscalCode: z
    .string()
    .length(16, 'Il codice fiscale deve essere di 16 caratteri')
    .regex(CODICE_FISCALE_REGEX, 'Formato codice fiscale non valido'),
  phone: z
    .string()
    .min(1, 'Il numero di telefono è obbligatorio')
    .regex(ITALIAN_PHONE_REGEX, 'Formato telefono non valido (es. +39 333 1234567)'),
  birthDate: z
    .string()
    .min(1, 'La data di nascita è obbligatoria')
    .refine((val) => {
      const date = new Date(val)
      return !isNaN(date.getTime()) && date < new Date()
    }, 'La data di nascita deve essere nel passato'),
  deviceType: z.enum(
    ['prosthesis-upper', 'prosthesis-lower', 'cardiac-pacemaker', 'cardiac-icd', 'other'],
    { error: 'Seleziona un tipo di dispositivo' }
  ),
  deviceDate: z
    .string()
    .min(1, 'La data dell\'intervento è obbligatoria')
    .refine((val) => {
      const date = new Date(val)
      return !isNaN(date.getTime())
    }, 'Data non valida'),
  notes: z
    .string()
    .max(500, 'Le note non possono superare i 500 caratteri')
    .optional()
    .or(z.literal('')),
})

export type IntakeData = z.infer<typeof intakeSchema>

// Schema parziale per validazione solo Step 1 (Dati Personali)
export const intakeStep1Schema = intakeSchema.pick({
  firstName: true,
  lastName: true,
  fiscalCode: true,
  phone: true,
  birthDate: true,
})

export type IntakeStep1Data = z.infer<typeof intakeStep1Schema>

// ---- Profile (Clinician) ----
export const profileSchema = z.object({
  name: z
    .string()
    .min(2, 'Il nome deve contenere almeno 2 caratteri'),
  specialization: z
    .string()
    .min(2, 'La specializzazione deve contenere almeno 2 caratteri'),
  location: z
    .string()
    .min(2, 'La localita deve contenere almeno 2 caratteri'),
  bio: z
    .string()
    .max(1000, 'La bio non può superare i 1000 caratteri')
    .optional()
    .or(z.literal('')),
  hourlyRate: z
    .number({ error: 'Inserisci un importo valido' })
    .min(30, 'La tariffa minima è di 30 euro/ora')
    .max(500, 'La tariffa massima è di 500 euro/ora'),
  modality: z.enum(['in-person', 'online', 'hybrid'], {
    error: 'Seleziona una modalita valida',
  }),
})

export type ProfileData = z.infer<typeof profileSchema>

// ---- Password Reset ----
export const passwordResetSchema = z.object({
  email: z
    .string()
    .min(1, 'L\'email è obbligatoria')
    .email('Email non valida'),
})

export type PasswordResetData = z.infer<typeof passwordResetSchema>
