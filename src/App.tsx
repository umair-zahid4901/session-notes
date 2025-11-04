// Main application component - Session Notes

import {Container, Typography, Box, Alert} from '@mui/material';
import {NoteForm} from './components/NoteForm';
import {NoteList} from './components/NoteList';
import {useSessionNotes} from './hooks/useSessionNotes';
import './App.css';

function App() {
 const {notes, loading, error, createNote, deleteNote} = useSessionNotes();

 return (
  <div className="app-root">
   <Container maxWidth="md" sx={{py: 4}}>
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

    <div className="form-container">
     <NoteForm onSubmit={createNote} />
    </div>

    <div className="form-container">
     <NoteList
      notes={notes}
      loading={loading}
      error={null}
      onDelete={deleteNote}
     />
    </div>
   </Container>
  </div>
 );
}

export default App;
