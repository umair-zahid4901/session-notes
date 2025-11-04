// Custom hook for managing session notes state and operations

import {useState, useEffect, useCallback} from 'react'
import type {SessionNote, CreateSessionNoteInput} from '../types/note'
import {
  fetchNotes as fetchNotesService,
  createNote as createNoteService,
  deleteNote as deleteNoteService,
} from '../services/noteService'
import {validateSessionNote} from '../services/edgeFunction'

interface UseSessionNotesReturn {
  notes: SessionNote[]
  loading: boolean
  error: string | null
  createNote: (note: CreateSessionNoteInput) => Promise<void>
  deleteNote: (id: string) => Promise<void>
  refetch: () => Promise<void>
}

export function useSessionNotes(): UseSessionNotesReturn {
  const [notes, setNotes] = useState<SessionNote[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)

  // Fetch notes from the database
  const fetchNotes = useCallback(async (): Promise<void> => {
    try {
      setLoading(true)
      setError(null)
      const data = await fetchNotesService()
      setNotes(data)
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : 'Failed to fetch notes'
      setError(errorMessage)
      console.error('Error fetching notes:', err)
    } finally {
      setLoading(false)
    }
  }, [])

  // Fetch notes on mount
  useEffect(() => {
    fetchNotes()
  }, [fetchNotes])

  // Create a new note with validation
  const createNote = async (note: CreateSessionNoteInput): Promise<void> => {
    try {
      setError(null)

      // Validate note using edge function
      const validationResult = await validateSessionNote(note)

      if (!validationResult.valid) {
        throw new Error(
          validationResult.error || 'Validation failed'
        )
      }

      // Create the note
      const newNote = await createNoteService(note)

      // Add to local state (optimistic update)
      setNotes((prevNotes) => [newNote, ...prevNotes])
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : 'Failed to create note'
      setError(errorMessage)
      throw err // Re-throw so the UI can handle it
    }
  }

  // Delete a note
  const deleteNote = async (id: string): Promise<void> => {
    try {
      setError(null)
      await deleteNoteService(id)

      // Remove from local state (optimistic update)
      setNotes((prevNotes) => prevNotes.filter((note) => note.id !== id))
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : 'Failed to delete note'
      setError(errorMessage)
      throw err // Re-throw so the UI can handle it
    }
  }

  return {
    notes,
    loading,
    error,
    createNote,
    deleteNote,
    refetch: fetchNotes,
  }
}

