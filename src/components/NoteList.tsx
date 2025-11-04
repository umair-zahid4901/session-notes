// NoteList component - displays list of all session notes

import {useState, type JSX} from 'react'
import {Box, CircularProgress, Typography, Alert} from '@mui/material'
import {NoteCard} from './NoteCard'
import {DeleteConfirmDialog} from './DeleteConfirmDialog'
import type {SessionNote} from '../types/note'

interface NoteListProps {
  notes: SessionNote[]
  loading: boolean
  error: string | null
  onDelete: (id: string) => Promise<void>
}

export function NoteList({
  notes,
  loading,
  error,
  onDelete,
}: NoteListProps): JSX.Element {
  const [deleteDialogOpen, setDeleteDialogOpen] = useState<boolean>(false)
  const [noteToDelete, setNoteToDelete] = useState<SessionNote | null>(null)
  const [deleting, setDeleting] = useState<boolean>(false)

  const handleDeleteClick = (noteId: string): void => {
    const note = notes.find((n) => n.id === noteId)
    if (note) {
      setNoteToDelete(note)
      setDeleteDialogOpen(true)
    }
  }

  const handleDeleteConfirm = async (): Promise<void> => {
    if (!noteToDelete) return

    try {
      setDeleting(true)
      await onDelete(noteToDelete.id)
      setDeleteDialogOpen(false)
      setNoteToDelete(null)
    } catch (err) {
      console.error('Error deleting note:', err)
      // Error is handled by the hook and displayed elsewhere
    } finally {
      setDeleting(false)
    }
  }

  const handleDeleteCancel = (): void => {
    setDeleteDialogOpen(false)
    setNoteToDelete(null)
  }

  // Loading state
  if (loading) {
    return (
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          minHeight: 200,
        }}
      >
        <CircularProgress />
      </Box>
    )
  }

  // Error state
  if (error) {
    return (
      <Box sx={{mt: 2}}>
        <Alert severity="error">{error}</Alert>
      </Box>
    )
  }

  // Empty state
  if (notes.length === 0) {
    return (
      <Box
        sx={{
          textAlign: 'center',
          py: 8,
          px: 2,
        }}
      >
        <Typography variant="h6" color="text.secondary">
          No notes yet. Create your first note!
        </Typography>
      </Box>
    )
  }

  // Notes list
  return (
    <Box sx={{mt: 3}}>
      {notes.map((note) => (
        <NoteCard key={note.id} note={note} onDelete={handleDeleteClick} />
      ))}

      <DeleteConfirmDialog
        open={deleteDialogOpen}
        clientName={noteToDelete?.client_name || ''}
        onConfirm={handleDeleteConfirm}
        onCancel={handleDeleteCancel}
      />

      {deleting && (
        <Box
          sx={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: 'rgba(0, 0, 0, 0.3)',
            zIndex: 9999,
          }}
        >
          <CircularProgress />
        </Box>
      )}
    </Box>
  )
}
