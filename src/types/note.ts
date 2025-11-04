// TypeScript interfaces for Session Notes application

export interface SessionNote {
  id: string
  client_name: string
  session_date: string // ISO date string (YYYY-MM-DD)
  notes: string
  duration_minutes: number
  created_at?: string
}

export interface ValidationResult {
  valid: boolean
  error?: string
}

export interface CreateSessionNoteInput {
  client_name: string
  session_date: string
  notes: string
  duration_minutes: number
}

