-- Create waitlist table
CREATE TABLE IF NOT EXISTS public.waitlist (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  notified BOOLEAN DEFAULT FALSE
);

-- Enable RLS
ALTER TABLE public.waitlist ENABLE ROW LEVEL SECURITY;

-- Create policy to allow inserts from unauthenticated users
CREATE POLICY "Allow inserts for waitlist" ON public.waitlist
  FOR INSERT
  WITH CHECK (true);

-- Create policy to allow anyone to view their email
CREATE POLICY "Allow select waitlist" ON public.waitlist
  FOR SELECT
  USING (true);
