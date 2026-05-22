
-- First, let's drop any existing problematic RLS policies on user_accounts
DROP POLICY IF EXISTS "Users can view their own accounts" ON user_accounts;
DROP POLICY IF EXISTS "Users can update their own accounts" ON user_accounts;
DROP POLICY IF EXISTS "Users can insert their own accounts" ON user_accounts;
DROP POLICY IF EXISTS "Users can delete their own accounts" ON user_accounts;
DROP POLICY IF EXISTS "Enable read access for all users" ON user_accounts;
DROP POLICY IF EXISTS "Enable insert for authenticated users only" ON user_accounts;
DROP POLICY IF EXISTS "Enable update for users based on user_id" ON user_accounts;
DROP POLICY IF EXISTS "Enable delete for users based on user_id" ON user_accounts;

-- Since this is a custom auth system and we need to read user_accounts for login,
-- we'll disable RLS entirely on this table or create a simple policy that allows read access
-- For now, let's disable RLS to fix the login issue
ALTER TABLE user_accounts DISABLE ROW LEVEL SECURITY;

-- Alternatively, if you want to keep RLS enabled, we can create a simple policy
-- that allows reading for authentication purposes:
-- ALTER TABLE user_accounts ENABLE ROW LEVEL SECURITY;
-- CREATE POLICY "Allow read for authentication" ON user_accounts FOR SELECT USING (true);
