# PRD: Session Notes Application

## Introduction/Overview

A simple, functional note-taking application designed for therapists to quickly document client sessions. The application allows therapists to create, view, and delete session notes with essential information including client name, session date, notes, and duration. The system emphasizes functionality over aesthetics and uses Supabase as the backend with one edge function for validation.

**Problem**: Therapists need a quick, reliable way to document session notes without complex features getting in the way of their workflow.

**Goal**: Build a minimal viable product (MVP) that allows therapists to efficiently manage session notes with proper validation and data persistence.

## Goals

1. Enable therapists to create session notes in under 30 seconds
2. Provide clear visibility of all session notes with key information at a glance
3. Implement proper validation to ensure data quality (session duration between 15-120 minutes)
4. Ensure data persistence and reliability using Supabase
5. Deliver a responsive, functional interface that works on desktop and mobile devices

## User Stories

1. **As a therapist**, I want to create a session note immediately after a client meeting so that I can document important information while it's fresh in my mind.

2. **As a therapist**, I want to see all my session notes in one view so that I can quickly review my client history.

3. **As a therapist**, I want to see truncated notes in the list view so that I can scan multiple sessions without being overwhelmed by text.

4. **As a therapist**, I want to delete old or incorrect notes so that I can maintain an accurate record of my sessions.

5. **As a therapist**, I want to be prevented from entering invalid session durations so that my data remains accurate and consistent.

6. **As a therapist**, I want to see loading states when data is being fetched so that I know the application is working.

7. **As a therapist**, I want to confirm before deleting a note so that I don't accidentally remove important session data.

## Functional Requirements

### FR1: Create Session Note

1.1. The system must provide a form to create a new session note with the following fields:

- Client name (required, text input)
- Session date (required, date picker)
- Quick notes (required, textarea, maximum 500 characters)
- Session duration (required, number input, in minutes)

1.2. The system must show character count for the notes field (e.g., "250/500")

1.3. The system must call the `validate-session-note` edge function before saving

1.4. The system must validate that session duration is between 15-120 minutes via the edge function

1.5. If validation fails, the system must display an error message and prevent the note from being saved

1.6. If validation succeeds, the system must save the note to the Supabase `session_notes` table

1.7. After successful save, the system must clear the form and show the new note in the list

1.8. The system must show a loading indicator while saving

### FR2: View Session Notes

2.1. The system must display all session notes in a list/card format

2.2. Each note card must display:

- Client name
- Session date (formatted as readable date, e.g., "Jan 15, 2025")
- Truncated notes (first 100 characters with "..." if longer)
- Session duration in minutes (e.g., "45 min")

2.3. The system must sort notes by session date (newest first) by default

2.4. The system must show a loading indicator while fetching notes

2.5. If there are no notes, the system must display a simple message: "No notes yet. Create your first note!"

2.6. The system must automatically refresh the list when a note is created or deleted

### FR3: Delete Session Note

3.1. Each note card must have a delete button/icon

3.2. When the delete button is clicked, the system must show a confirmation dialog

3.3. The confirmation dialog must display: "Are you sure you want to delete this session note for [Client Name]?"

3.4. The confirmation dialog must have "Cancel" and "Delete" action buttons

3.5. If the user confirms, the system must delete the note from the database

3.6. If the user cancels, the dialog must close without deleting

3.7. After successful deletion, the note must be removed from the list

3.8. The system must show a loading state during deletion

### FR4: Error Handling

4.1. The system must display user-friendly error messages if database operations fail

4.2. The system must handle and display errors from the edge function validation

4.3. The system must display an error state if initial data fetch fails

4.4. All error messages must be displayed using Material-UI Alert or Snackbar components

### FR5: Data Persistence

5.1. The system must store all notes in a Supabase table called `session_notes`

5.2. The `session_notes` table must have the following columns:

- `id` (UUID, primary key, auto-generated)
- `client_name` (text, not null)
- `session_date` (date, not null)
- `notes` (text, not null, max 500 chars)
- `duration_minutes` (integer, not null)
- `created_at` (timestamp, auto-generated)

5.3. Row Level Security (RLS) can be disabled for this demo OR a simple policy allowing all operations

### FR6: Edge Function Validation

6.1. A Supabase edge function named `validate-session-note` must be created

6.2. The function must accept a note object with: `client_name`, `session_date`, `notes`, `duration_minutes`

6.3. The function must validate that `duration_minutes` is between 15 and 120 (inclusive)

6.4. The function must return: `{ valid: boolean, error?: string }`

6.5. If validation fails, the error message should be clear (e.g., "Session duration must be between 15 and 120 minutes")

## Non-Goals (Out of Scope)

1. **User Authentication**: Assume the user is already logged in. No login/logout functionality needed.

2. **Edit Functionality**: Notes cannot be edited once created. Only create, read, and delete operations.

3. **Complex State Management**: No Redux, Context API, or other complex state management libraries. Use React hooks (useState, useEffect) only.

4. **Beautiful Styling**: Focus on functional, clean UI. Material-UI default styling is sufficient. No custom themes or elaborate designs.

5. **Search and Filtering**: No search by client name, date range filtering, or advanced filtering options.

6. **Sorting Options**: No user-selectable sorting. Default sort (newest first) is sufficient.

7. **Export Functionality**: No PDF export, CSV export, or printing features.

8. **File Attachments**: No ability to attach documents, images, or other files to notes.

9. **Note Templates**: No pre-defined templates or note categories.

10. **Session Tags/Categories**: No tagging or categorization system for notes.

11. **Multi-user Support**: No user management or multi-therapist support in this version.

12. **Offline Support**: Application requires internet connection.

13. **Note History/Versioning**: No audit trail or version history for notes.

## Design Considerations

### UI Components (Material-UI)

- **Dialog**: For delete confirmation and potentially create note form
- **TextField**: For client name input
- **Date Picker**: For session date (from MUI X Date Pickers)
- **TextareaAutosize or TextField multiline**: For notes input
- **Button**: For create, delete, cancel actions
- **Card**: For displaying each note in the list
- **Alert/Snackbar**: For error and success messages
- **CircularProgress**: For loading states
- **Typography**: For text elements
- **Box/Container**: For layout

### Layout

- **Desktop**: Form on top or side, notes list below or beside
- **Mobile**: Stacked layout (form on top, list below), responsive cards

### Responsive Design

- Must work on desktop (1920px+), tablet (768px), and mobile (375px)
- Use MUI breakpoints (`xs`, `sm`, `md`, `lg`)
- Cards should stack on mobile, potentially grid on desktop

## Technical Considerations

### Frontend Architecture

```
/src
  /components
    NoteForm.tsx          - Form to create new note
    NoteCard.tsx          - Individual note display card
    NoteList.tsx          - List container for all notes
    DeleteConfirmDialog.tsx - Confirmation dialog
  /hooks
    useSessionNotes.ts    - Custom hook for CRUD operations
  /services
    supabase.ts           - Supabase client initialization
    noteService.ts        - API calls for notes
    edgeFunction.ts       - Call to validate-session-note function
  /types
    note.ts               - TypeScript interfaces for Note
  /utils
    dateFormatter.ts      - Date formatting utilities
```

### TypeScript Types

```typescript
interface SessionNote {
 id: string;
 client_name: string;
 session_date: string; // ISO date string
 notes: string;
 duration_minutes: number;
 created_at?: string;
}

interface ValidationResult {
 valid: boolean;
 error?: string;
}
```

### Custom Hook Pattern

The `useSessionNotes` hook should return:

```typescript
{
  notes: SessionNote[];
  loading: boolean;
  error: string | null;
  createNote: (note: Omit<SessionNote, 'id' | 'created_at'>) => Promise<void>;
  deleteNote: (id: string) => Promise<void>;
  refetch: () => Promise<void>;
}
```

### Supabase Integration

- Initialize Supabase client using environment variables (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`)
- Use `.env.local` for local development
- Use Supabase JavaScript client library
- Call edge function using `supabase.functions.invoke('validate-session-note', { body: noteData })`

### Edge Function

- Located in `/supabase/functions/validate-session-note/`
- Use Deno runtime
- Return proper CORS headers
- Handle errors gracefully

### Error Handling Strategy

1. API errors → Display user-friendly message
2. Validation errors → Display specific validation message from edge function
3. Network errors → Display "Connection error. Please try again."
4. Loading states → Show spinner or skeleton during async operations

## Success Metrics

1. **Functional Completeness**: All functional requirements (FR1-FR6) are implemented and working without bugs

2. **Code Quality**:

   - Zero `any` types in TypeScript
   - All components < 200 lines
   - Proper separation of concerns (hooks, services, components)
   - Error handling implemented for all async operations

3. **User Experience**:

   - Create note flow takes < 30 seconds
   - No confusion about how to use the application
   - Clear feedback for all user actions (loading, success, error)

4. **Validation Working**: Edge function correctly rejects durations outside 15-120 minute range

5. **Responsive Design**: Application is usable on desktop, tablet, and mobile without breaking

## Open Questions

1. **Session Date Validation**: Should we prevent selecting future dates? Or allow them for scheduled sessions?

2. **Character Counter Color**: Should the character counter turn red as it approaches 500 characters, or stay neutral?

3. **Delete Button Location**: Should delete button be visible on each card, or hidden in a menu/hover state?

4. **Success Feedback**: Should we show a success message (Snackbar) after creating/deleting a note, or is the list update sufficient?

5. **Supabase RLS**: Confirm whether to fully disable RLS or implement a simple policy for future authentication integration.

6. **Date Picker Library**: Confirm if MUI X Date Pickers is acceptable (requires additional package) or if native HTML date input is preferred.

7. **Form Location**: Should the create form be in a modal/dialog, or always visible on the page?

8. **Notes Display**: Should the full note text be expandable (click to read more), or is truncation with no expansion acceptable?

---

**Document Version**: 1.0
**Last Updated**: November 4, 2025
**Target Audience**: Junior Developer
**Estimated Effort**: 1-2 days for experienced developer, 3-5 days for junior developer
