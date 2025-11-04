-- Create session_notes table
CREATE TABLE IF NOT EXISTS session_notes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  client_name TEXT NOT NULL,
  session_date DATE NOT NULL,
  notes TEXT NOT NULL CHECK (char_length(notes) <= 500),
  duration_minutes INTEGER NOT NULL CHECK (duration_minutes >= 15 AND duration_minutes <= 120),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Create index on session_date for sorting
CREATE INDEX idx_session_notes_session_date ON session_notes(session_date DESC);

-- Enable Row Level Security (RLS)
ALTER TABLE session_notes ENABLE ROW LEVEL SECURITY;

-- Create policy to allow all operations (for demo purposes)
-- In production, you would restrict this to authenticated users
CREATE POLICY "Allow all operations on session_notes" 
  ON session_notes 
  FOR ALL 
  USING (true) 
  WITH CHECK (true);

-- Alternative: To disable RLS entirely for demo, uncomment the line below and comment out the policy above
-- ALTER TABLE session_notes DISABLE ROW LEVEL SECURITY;

