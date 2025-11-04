# Supabase Setup Instructions

## Database Setup

1. Go to your Supabase project dashboard
2. Navigate to SQL Editor
3. Run the SQL script from `migrations/20250104_create_session_notes.sql`
4. Verify the `session_notes` table was created successfully

## Edge Function Deployment

### Prerequisites
- Install Supabase CLI: `npm install -g supabase`
- Login: `supabase login`

### Deploy Edge Function

```bash
# Link to your Supabase project
supabase link --project-ref your-project-ref

# Deploy the validate-session-note function
supabase functions deploy validate-session-note
```

### Test Edge Function

```bash
# Test locally
supabase functions serve validate-session-note

# Test with curl
curl -X POST http://localhost:54321/functions/v1/validate-session-note \
  -H "Content-Type: application/json" \
  -d '{"client_name":"Test","session_date":"2025-01-04","notes":"Test note","duration_minutes":45}'
```

## Environment Variables

Update `.env.local` with your Supabase credentials:

```
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

You can find these values in your Supabase project settings under API.

