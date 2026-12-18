/*
# Create contact_messages table for portfolio contact form

1. New Tables
- `contact_messages`
  - `id` (uuid, primary key, auto-generated)
  - `name` (text, not null) - visitor's name
  - `email` (text, not null) - visitor's reply-to email
  - `subject` (text, nullable) - message subject line
  - `message` (text, not null) - the message body
  - `created_at` (timestamp with time zone, defaults to now)

2. Security
- Enable Row Level Security on `contact_messages`.
- NO policies for `anon` or `authenticated`: visitors must never read or
  write this table directly from the browser. Messages are stored only by
  the `contact-form` edge function, which uses the service role.
- Grant SELECT and INSERT to `service_role` only, for the edge function.

3. Notes
- This is a single-tenant portfolio; there is no sign-in, so no
  user_id / auth.uid() ownership columns are used.
- Storing every submission means no message is lost even if email
  delivery is unavailable.
*/

CREATE TABLE IF NOT EXISTS public.contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  subject text,
  message text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT ON public.contact_messages TO service_role;
