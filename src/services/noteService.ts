// Service layer for session notes CRUD operations

import {supabase} from './supabase'
import type {SessionNote, CreateSessionNoteInput} from '../types/note'

/**
 * Fetch all session notes from the database
 * @returns Promise with array of session notes
 */
export async function fetchNotes(): Promise<SessionNote[]> {
  const {data, error} = await supabase
    .from('session_notes')
    .select('*')
    .order('session_date', {ascending: false})

  if (error) {
    throw new Error(`Failed to fetch notes: ${error.message}`)
  }

  return data || []
}

/**
 * Create a new session note
 * @param note - Note data to create
 * @returns Promise with the created note
 */
export async function createNote(
  note: CreateSessionNoteInput
): Promise<SessionNote> {
  const {data, error} = await supabase
    .from('session_notes')
    .insert([note])
    .select()
    .single()

  if (error) {
    throw new Error(`Failed to create note: ${error.message}`)
  }

  if (!data) {
    throw new Error('No data returned after creating note')
  }

  return data
}

/**
 * Delete a session note by ID
 * @param id - UUID of the note to delete
 * @returns Promise that resolves when deletion is complete
 */
export async function deleteNote(id: string): Promise<void> {
  const {error} = await supabase.from('session_notes').delete().eq('id', id)

  if (error) {
    throw new Error(`Failed to delete note: ${error.message}`)
  }
}

