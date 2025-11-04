// Service for calling Supabase edge functions

import {supabase} from './supabase';
import type {ValidationResult, CreateSessionNoteInput} from '../types/note';

/**
 * Validate a session note using the Supabase edge function
 * Falls back to client-side validation if edge function is not deployed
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
    body: note
   }
  );

  if (error) {
   // If edge function is not deployed, fall back to client-side validation
   console.warn(
    'Edge function not available, using client-side validation:',
    error.message
   );
   return clientSideValidation(note);
  }

  return data as ValidationResult;
 } catch (err) {
  // Fall back to client-side validation on error
  console.warn('Edge function error, using client-side validation:', err);
  return clientSideValidation(note);
 }
}

/**
 * Client-side validation fallback
 * @param note - Note data to validate
 * @returns Validation result
 */
function clientSideValidation(note: CreateSessionNoteInput): ValidationResult {
 // Validate duration_minutes
 if (
  typeof note.duration_minutes !== 'number' ||
  note.duration_minutes < 15 ||
  note.duration_minutes > 120
 ) {
  return {
   valid: false,
   error: 'Session duration must be between 15 and 120 minutes'
  };
 }

  // Validate client_name
  if (!note.client_name || note.client_name.trim().length === 0) {
    return {
      valid: false,
      error: 'Client name is required'
    };
  }

  // Validate client name contains only letters, spaces, hyphens, and apostrophes
  const namePattern = /^[a-zA-Z\s'-]+$/;
  if (!namePattern.test(note.client_name.trim())) {
    return {
      valid: false,
      error: 'Client name should only contain letters'
    };
  }

 // Validate notes
 if (!note.notes || note.notes.trim().length === 0) {
  return {
   valid: false,
   error: 'Notes are required'
  };
 }

 if (note.notes.length > 500) {
  return {
   valid: false,
   error: 'Notes must not exceed 500 characters'
  };
 }

 // Validate session_date
 if (!note.session_date) {
  return {
   valid: false,
   error: 'Session date is required'
  };
 }

 // All validations passed
 return {
  valid: true
 };
}
