// Main application component - Session Notes

import {Container, Typography, Box, Alert} from '@mui/material'
import {NoteForm} from './components/NoteForm'
import {NoteList} from './components/NoteList'
import {useSessionNotes} from './hooks/useSessionNotes'

function App(): JSX.Element {
  const {notes, loading, error, createNote, deleteNote} = useSessionNotes()

  return (
    <Container
      maxWidth="md"
      sx={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        py: 4,
      }}
    >
      <Box sx={{mb: 4, textAlign: 'center'}}>
        <Typography variant="h3" component="h1" gutterBottom>
          Session Notes
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Manage your therapy session notes
        </Typography>
      </Box>

      {error && (
        <Alert severity="error" sx={{mb: 3}}>
          {error}
        </Alert>
      )}

      <NoteForm onSubmit={createNote} />

      <NoteList
        notes={notes}
        loading={loading}
        error={null}
        onDelete={deleteNote}
      />
    </Container>
  )
}

export default App
