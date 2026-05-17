-- ============================================
-- ZEBVO SCHEMA — SAFE TO RE-RUN
-- ============================================

-- ============================================
-- CLEANUP TRIGGER & FUNCTION
-- ============================================

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
DROP FUNCTION IF EXISTS public.handle_new_user();

-- ============================================
-- PROFILES TABLE
-- ============================================

CREATE TABLE IF NOT EXISTS profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT,
  avatar_url TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can view own profile" ON profiles;
CREATE POLICY "Users can view own profile"
ON profiles FOR SELECT
USING (auth.uid() = id);

DROP POLICY IF EXISTS "Users can update own profile" ON profiles;
CREATE POLICY "Users can update own profile"
ON profiles FOR UPDATE
USING (auth.uid() = id);

-- ============================================
-- AUTO CREATE PROFILE
-- ============================================

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', '')
  );
  RETURN NEW;
END;
$$;

CREATE TRIGGER on_auth_user_created
AFTER INSERT ON auth.users
FOR EACH ROW
EXECUTE FUNCTION public.handle_new_user();

-- ============================================
-- WORKSPACES TABLE
-- ============================================

CREATE TABLE IF NOT EXISTS workspaces (
  id BIGSERIAL PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Add missing columns (safe — ignored if they already exist)
ALTER TABLE workspaces ADD COLUMN IF NOT EXISTS brand_name        TEXT;
ALTER TABLE workspaces ADD COLUMN IF NOT EXISTS brand_description TEXT;
ALTER TABLE workspaces ADD COLUMN IF NOT EXISTS target_audience   TEXT;
ALTER TABLE workspaces ADD COLUMN IF NOT EXISTS industry          TEXT;
ALTER TABLE workspaces ADD COLUMN IF NOT EXISTS color             TEXT DEFAULT '#6272f5';

ALTER TABLE workspaces ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users manage own workspaces" ON workspaces;
CREATE POLICY "Users manage own workspaces"
ON workspaces FOR ALL
USING (auth.uid() = user_id);

-- ============================================
-- CONTENTS TABLE
-- ============================================

CREATE TABLE IF NOT EXISTS contents (
  id BIGSERIAL PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  workspace_id BIGINT REFERENCES workspaces(id) ON DELETE CASCADE,
  title TEXT,
  platform TEXT,
  generated_content TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Add missing columns (safe — ignored if they already exist)
ALTER TABLE contents ADD COLUMN IF NOT EXISTS tone   TEXT;
ALTER TABLE contents ADD COLUMN IF NOT EXISTS status TEXT DEFAULT 'draft';
ALTER TABLE contents ADD COLUMN IF NOT EXISTS prompt TEXT;

ALTER TABLE contents ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users manage own contents" ON contents;
CREATE POLICY "Users manage own contents"
ON contents FOR ALL
USING (auth.uid() = user_id);

-- ============================================
-- SCHEDULES TABLE
-- ============================================

CREATE TABLE IF NOT EXISTS schedules (
  id BIGSERIAL PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  content_id BIGINT REFERENCES contents(id) ON DELETE CASCADE,
  scheduled_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Add missing columns (safe — ignored if they already exist)
ALTER TABLE schedules ADD COLUMN IF NOT EXISTS workspace_id BIGINT REFERENCES workspaces(id) ON DELETE SET NULL;
ALTER TABLE schedules ADD COLUMN IF NOT EXISTS platform     TEXT;
ALTER TABLE schedules ADD COLUMN IF NOT EXISTS notes        TEXT;
ALTER TABLE schedules ADD COLUMN IF NOT EXISTS status       TEXT DEFAULT 'pending';

ALTER TABLE schedules ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users manage own schedules" ON schedules;
CREATE POLICY "Users manage own schedules"
ON schedules FOR ALL
USING (auth.uid() = user_id);
