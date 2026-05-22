
-- Create a function to set the current user context for RLS
CREATE OR REPLACE FUNCTION set_current_user(user_id UUID)
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  PERFORM set_config('app.current_user_id', user_id::text, true);
END;
$$;
