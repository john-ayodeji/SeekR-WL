-- Create waitlist table for SeekR
CREATE TABLE IF NOT EXISTS public.waitlist (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT NOT NULL UNIQUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()),
  notified BOOLEAN DEFAULT FALSE,
  notification_sent_at TIMESTAMP WITH TIME ZONE
);

-- Enable Row Level Security
ALTER TABLE public.waitlist ENABLE ROW LEVEL SECURITY;

-- Create policy to allow anyone to insert (for the waitlist signup)
CREATE POLICY "Allow anyone to insert waitlist entries" ON public.waitlist 
FOR INSERT WITH CHECK (TRUE);

-- Create policy to allow public read
CREATE POLICY "Allow public to read waitlist" ON public.waitlist 
FOR SELECT USING (TRUE);
