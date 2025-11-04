// NoteForm component - form for creating new session notes

import {useState} from 'react'
import {
  Box,
  TextField,
  Button,
  Typography,
  Paper,
  Alert,
  CircularProgress,
} from '@mui/material'
import type {CreateSessionNoteInput} from '../types/note'
import {getTodayDate} from '../utils/dateFormatter'

interface NoteFormProps {
  onSubmit: (note: CreateSessionNoteInput) => Promise<void>
}

export function NoteForm({onSubmit}: NoteFormProps): JSX.Element {
  const [clientName, setClientName] = useState<string>('')
  const [sessionDate, setSessionDate] = useState<string>(getTodayDate())
  const [notes, setNotes] = useState<string>('')
  const [durationMinutes, setDurationMinutes] = useState<string>('')
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string | null>(null)

  const notesMaxLength = 500
  const notesLength = notes.length

  const handleSubmit = async (e: React.FormEvent): Promise<void> => {
    e.preventDefault()
    setError(null)

    // Client-side validation
    if (!clientName.trim()) {
      setError('Client name is required')
      return
    }

    // Validate client name contains only letters, spaces, hyphens, and apostrophes
    const namePattern = /^[a-zA-Z\s'-]+$/
    if (!namePattern.test(clientName.trim())) {
      setError('Client name should only contain letters')
      return
    }

    if (!sessionDate) {
      setError('Session date is required')
      return
    }

    if (!notes.trim()) {
      setError('Notes are required')
      return
    }

    if (notes.length > notesMaxLength) {
      setError(`Notes must not exceed ${notesMaxLength} characters`)
      return
    }

    const duration = parseInt(durationMinutes, 10)
    if (isNaN(duration) || duration < 15 || duration > 120) {
      setError('Duration must be between 15 and 120 minutes')
      return
    }

    try {
      setLoading(true)

      const noteData: CreateSessionNoteInput = {
        client_name: clientName.trim(),
        session_date: sessionDate,
        notes: notes.trim(),
        duration_minutes: duration,
      }

      await onSubmit(noteData)

      // Clear form on success
      setClientName('')
      setSessionDate(getTodayDate())
      setNotes('')
      setDurationMinutes('')
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Failed to create note'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <Paper elevation={2} sx={{p: 3, mb: 3}}>
      <Typography variant="h5" component="h2" gutterBottom>
        Create Session Note
      </Typography>

      {error && (
        <Alert severity="error" sx={{mb: 2}} onClose={() => setError(null)}>
          {error}
        </Alert>
      )}

      <Box component="form" onSubmit={handleSubmit} noValidate>
        <TextField
          label="Client Name"
          value={clientName}
          onChange={(e) => setClientName(e.target.value)}
          fullWidth
          required
          margin="normal"
          disabled={loading}
          helperText="Letters only (no numbers)"
        />

        <TextField
          label="Session Date"
          type="date"
          value={sessionDate}
          onChange={(e) => setSessionDate(e.target.value)}
          fullWidth
          required
          margin="normal"
          disabled={loading}
          InputLabelProps={{
            shrink: true,
          }}
          inputProps={{
            min: getTodayDate(),
          }}
          helperText="Select today or a future date"
        />

        <Box sx={{position: 'relative'}}>
          <TextField
            label="Quick Notes"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            fullWidth
            required
            multiline
            rows={4}
            margin="normal"
            disabled={loading}
            inputProps={{
              maxLength: notesMaxLength,
            }}
            helperText={`${notesLength}/${notesMaxLength} characters`}
          />
        </Box>

        <TextField
          label="Session Duration (minutes)"
          type="number"
          value={durationMinutes}
          onChange={(e) => setDurationMinutes(e.target.value)}
          fullWidth
          required
          margin="normal"
          disabled={loading}
          inputProps={{
            min: 15,
            max: 120,
          }}
          helperText="Duration must be between 15 and 120 minutes"
        />

        <Box sx={{mt: 2, display: 'flex', justifyContent: 'flex-end'}}>
          <Button
            type="submit"
            variant="contained"
            color="primary"
            disabled={loading}
            startIcon={loading ? <CircularProgress size={20} /> : null}
          >
            {loading ? 'Creating...' : 'Create Note'}
          </Button>
        </Box>
      </Box>
    </Paper>
  )
}
