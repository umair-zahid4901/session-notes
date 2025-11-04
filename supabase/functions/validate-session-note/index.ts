// Supabase Edge Function: validate-session-note
// Validates session note data before saving

import {serve} from 'https://deno.land/std@0.168.0/http/server.ts'

interface SessionNoteInput {
  client_name: string
  session_date: string
  notes: string
  duration_minutes: number
}

interface ValidationResult {
  valid: boolean
  error?: string
}

serve(async (req) => {
  // Handle CORS preflight
  if (req.method === 'OPTIONS') {
    return new Response(null, {
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type, Authorization',
      },
    })
  }

  try {
    const noteData: SessionNoteInput = await req.json()

    // Validate duration_minutes
    if (
      typeof noteData.duration_minutes !== 'number' ||
      noteData.duration_minutes < 15 ||
      noteData.duration_minutes > 120
    ) {
      const result: ValidationResult = {
        valid: false,
        error: 'Session duration must be between 15 and 120 minutes',
      }
      return new Response(JSON.stringify(result), {
        status: 200,
        headers: {
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*',
        },
      })
    }

    // Validate client_name
    if (!noteData.client_name || noteData.client_name.trim().length === 0) {
      const result: ValidationResult = {
        valid: false,
        error: 'Client name is required',
      }
      return new Response(JSON.stringify(result), {
        status: 200,
        headers: {
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*',
        },
      })
    }

    // Validate client name contains only letters, spaces, hyphens, and apostrophes
    const namePattern = /^[a-zA-Z\s'-]+$/
    if (!namePattern.test(noteData.client_name.trim())) {
      const result: ValidationResult = {
        valid: false,
        error: 'Client name should only contain letters',
      }
      return new Response(JSON.stringify(result), {
        status: 200,
        headers: {
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*',
        },
      })
    }

    // Validate notes
    if (!noteData.notes || noteData.notes.trim().length === 0) {
      const result: ValidationResult = {
        valid: false,
        error: 'Notes are required',
      }
      return new Response(JSON.stringify(result), {
        status: 200,
        headers: {
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*',
        },
      })
    }

    if (noteData.notes.length > 500) {
      const result: ValidationResult = {
        valid: false,
        error: 'Notes must not exceed 500 characters',
      }
      return new Response(JSON.stringify(result), {
        status: 200,
        headers: {
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*',
        },
      })
    }

    // Validate session_date
    if (!noteData.session_date) {
      const result: ValidationResult = {
        valid: false,
        error: 'Session date is required',
      }
      return new Response(JSON.stringify(result), {
        status: 200,
        headers: {
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*',
        },
      })
    }

    // All validations passed
    const result: ValidationResult = {
      valid: true,
    }

    return new Response(JSON.stringify(result), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
      },
    })
  } catch (error) {
    const result: ValidationResult = {
      valid: false,
      error: error instanceof Error ? error.message : 'Validation error',
    }

    return new Response(JSON.stringify(result), {
      status: 400,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
      },
    })
  }
})

