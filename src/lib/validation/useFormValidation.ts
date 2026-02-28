'use client'

import { useState, useCallback } from 'react'
import { ZodSchema, ZodError } from 'zod'

type FieldErrors = Record<string, string>

interface ValidationResult<T> {
  success: boolean
  data?: T
  errors?: FieldErrors
}

export function useFormValidation<T>(schema: ZodSchema<T>) {
  const [errors, setErrors] = useState<FieldErrors>({})

  const validate = useCallback(
    (data: unknown): ValidationResult<T> => {
      try {
        const parsed = schema.parse(data)
        setErrors({})
        return { success: true, data: parsed }
      } catch (err) {
        if (err instanceof ZodError) {
          const fieldErrors: FieldErrors = {}
          for (const issue of err.issues) {
            const path = issue.path.join('.')
            if (!fieldErrors[path]) {
              fieldErrors[path] = issue.message
            }
          }
          setErrors(fieldErrors)
          return { success: false, errors: fieldErrors }
        }
        throw err
      }
    },
    [schema]
  )

  const clearErrors = useCallback(() => {
    setErrors({})
  }, [])

  const clearFieldError = useCallback((field: string) => {
    setErrors((prev) => {
      const next = { ...prev }
      delete next[field]
      return next
    })
  }, [])

  return { errors, validate, clearErrors, clearFieldError }
}
