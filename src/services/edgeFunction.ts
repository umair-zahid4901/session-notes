// Service for calling Supabase edge functions

import {supabase} from './supabase'
import type {ValidationResult, CreateSessionNoteInput} from '../types/note'

/**
 * Validate a session note using the Supabase edge function
 * @param note - Note data to validate
 * @returns Promise with validation result
 */
export async function validateSessionNote(
  note: CreateSessionNoteInput
): Promise<ValidationResult> {
  try {
    const {data, error} = await supabase.functions.invoke(
      'validate-session-note',
      {
        body: note,
      }
    )

    if (error) {
      return {
        valid: false,
        error: `Validation service error: ${error.message}`,
      }
    }

    return data as ValidationResult
  } catch (err) {
    return {
      valid: false,
      error:
        err instanceof Error
          ? err.message
          : 'Unknown error during validation',
    }
  }
}

