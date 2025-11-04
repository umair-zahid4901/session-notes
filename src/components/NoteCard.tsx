// NoteCard component - displays a single session note

import {Card, CardContent, Typography, IconButton, Box} from '@mui/material'
import DeleteIcon from '@mui/icons-material/Delete'
import type {SessionNote} from '../types/note'
import {formatSessionDate} from '../utils/dateFormatter'

interface NoteCardProps {
  note: SessionNote
  onDelete: (id: string) => void
}

export function NoteCard({note, onDelete}: NoteCardProps): JSX.Element {
  const truncateNotes = (text: string, maxLength: number): string => {
    if (!text || text.length <= maxLength) {
      return text
    }
    return text.substring(0, maxLength).trim() + '...'
  }

  const truncatedNotes = truncateNotes(note.notes, 100)

  return (
    <Card sx={{mb: 2}}>
      <CardContent>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
          }}
        >
          <Box sx={{flex: 1}}>
            <Typography variant="h6" component="h2" gutterBottom>
              {note.client_name}
            </Typography>

            <Typography variant="body2" color="text.secondary" gutterBottom>
              {formatSessionDate(note.session_date)} • {note.duration_minutes}{' '}
              min
            </Typography>

            <Typography variant="body1" sx={{mt: 1, wordBreak: 'break-word'}}>
              {truncatedNotes}
            </Typography>
          </Box>

          <IconButton
            aria-label="delete note"
            onClick={() => onDelete(note.id)}
            color="error"
            sx={{ml: 2}}
          >
            <DeleteIcon />
          </IconButton>
        </Box>
      </CardContent>
    </Card>
  )
}

