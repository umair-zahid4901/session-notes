# Session Notes Application

A simple, functional note-taking application for therapists to document client sessions. Built with React, TypeScript, Material-UI, and Supabase.

## Features

✅ **Create Session Notes** - Quick form to document client sessions with validation
✅ **View All Notes** - Clean list view with truncated notes and key information
✅ **Delete Notes** - Confirmation dialog before deletion
✅ **Edge Function Validation** - Server-side validation for session duration (15-120 minutes)
✅ **Real-time Updates** - Optimistic UI updates for better UX
✅ **Responsive Design** - Works on desktop, tablet, and mobile
✅ **TypeScript** - Fully typed with no `any` types
✅ **Material-UI** - Clean, professional interface

## Tech Stack

- **Frontend:** React 19 + TypeScript + Vite
- **UI Library:** Material-UI v7
- **Backend:** Supabase (PostgreSQL database + Edge Functions)
- **State Management:** React hooks (no Redux/Context needed)

## Project Structure

```
src/
├── components/          # UI components
│   ├── NoteForm.tsx           # Form for creating notes
│   ├── NoteCard.tsx           # Individual note display
│   ├── NoteList.tsx           # List of all notes
│   └── DeleteConfirmDialog.tsx # Delete confirmation
├── hooks/              # Custom React hooks
│   └── useSessionNotes.ts     # CRUD operations hook
├── services/           # API and service layer
│   ├── supabase.ts            # Supabase client
│   ├── noteService.ts         # Note CRUD operations
│   └── edgeFunction.ts        # Edge function calls
├── types/              # TypeScript definitions
│   └── note.ts                # Note interfaces
├── utils/              # Utility functions
│   └── dateFormatter.ts       # Date formatting
└── App.tsx             # Main application

supabase/
├── functions/          # Edge functions
│   └── validate-session-note/ # Validation logic
└── migrations/         # Database migrations
    └── 20250104_create_session_notes.sql
```

## Getting Started

### Prerequisites

- Node.js 18+ installed
- Supabase account (free tier works)
- Git

### 1. Clone and Install

```bash
git clone <your-repo-url>
cd session-notes
npm install
```

### 2. Set Up Supabase

#### Create a Supabase Project

1. Go to [supabase.com](https://supabase.com) and create a new project
2. Wait for the project to be ready (takes ~2 minutes)

#### Create the Database Table

1. In your Supabase dashboard, go to **SQL Editor**
2. Copy and paste the contents of `supabase/migrations/20250104_create_session_notes.sql`
3. Click **Run** to execute the migration
4. Verify the `session_notes` table was created in the **Table Editor**

#### Deploy the Edge Function

Install Supabase CLI:

```bash
npm install -g supabase
```

Login and link your project:

```bash
supabase login
supabase link --project-ref YOUR_PROJECT_REF
```

Deploy the validation function:

```bash
supabase functions deploy validate-session-note
```

See `supabase/README.md` for more details.

### 3. Configure Environment Variables

1. Copy `.env.local` template (already created)
2. Get your Supabase credentials:

   - Go to **Project Settings** → **API** in Supabase dashboard
   - Copy your **Project URL** and **anon/public key**

3. Update `.env.local`:

```env
VITE_SUPABASE_URL=https://wpwfrbarcrzpgwmowlaq.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

### 4. Run the Application

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Usage

### Creating a Note

1. Fill in the form:

   - **Client Name**: Name of the client
   - **Session Date**: Date of the session
   - **Quick Notes**: Session notes (max 500 characters)
   - **Duration**: Session duration in minutes (15-120)

2. Click **Create Note**
3. The note will be validated by the edge function
4. If valid, it will appear in the list below

### Viewing Notes

- All notes are displayed in reverse chronological order (newest first)
- Each card shows:
  - Client name
  - Formatted session date
  - First 100 characters of notes (with "..." if longer)
  - Session duration

### Deleting a Note

1. Click the delete icon (🗑️) on any note card
2. Confirm the deletion in the dialog
3. The note will be removed from the database and UI

## Validation Rules

- **Client Name**: Required, cannot be empty
- **Session Date**: Required
- **Notes**: Required, max 500 characters
- **Duration**: Required, must be between 15-120 minutes

Validation happens both client-side (for UX) and server-side (via edge function).

## Code Quality Standards

This project follows strict coding standards defined in `.cursor/rules.mdc`:

✅ **TypeScript**: No `any` types, explicit return types
✅ **Separation of Concerns**: Components, hooks, services are clearly separated
✅ **Error Handling**: All async operations have proper error handling
✅ **MUI Components**: Consistent use of Material-UI throughout
✅ **Responsive Design**: Mobile-first approach with MUI breakpoints

## Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

## Database Schema

```sql
session_notes (
  id                UUID PRIMARY KEY DEFAULT gen_random_uuid()
  client_name       TEXT NOT NULL
  session_date      DATE NOT NULL
  notes             TEXT NOT NULL (max 500 chars)
  duration_minutes  INTEGER NOT NULL (15-120)
  created_at        TIMESTAMP WITH TIME ZONE DEFAULT now()
)
```

## Future Enhancements (Not in v1)

- User authentication (multi-therapist support)
- Edit functionality for notes
- Search and filtering
- Export to PDF/CSV
- Note templates
- Session tags/categories

## Troubleshooting

### "Missing Supabase environment variables" error

- Make sure `.env.local` exists and has valid credentials
- Restart the dev server after updating `.env.local`

### Edge function validation fails

- Ensure the edge function is deployed: `supabase functions list`
- Check edge function logs in Supabase dashboard

### Database connection errors

- Verify your Supabase project is active
- Check that RLS policies are configured correctly

### Notes not appearing

- Open browser console for errors
- Verify the database table was created correctly
- Check that your `.env.local` credentials are correct

## Contributing

This is a demo project for learning purposes. Feel free to fork and modify as needed!

## License

MIT

---

**Built with ❤️ following best practices in React, TypeScript, and Supabase**
