-- Custom Access Token Hook: inject tenant_id into JWT claims
-- Register this in Supabase Dashboard > Authentication > Hooks > Custom Access Token Hook

CREATE OR REPLACE FUNCTION public.custom_access_token_hook(event JSONB)
RETURNS JSONB AS $$
DECLARE
  claims JSONB;
  user_tenant_id UUID;
  user_role TEXT;
BEGIN
  claims := event->'claims';

  -- Look up the user's tenant_id and role from profiles
  SELECT p.tenant_id, p.role
  INTO user_tenant_id, user_role
  FROM public.profiles p
  WHERE p.id = (event->>'user_id')::UUID;

  -- Inject custom claims
  IF user_tenant_id IS NOT NULL THEN
    claims := jsonb_set(claims, '{tenant_id}', to_jsonb(user_tenant_id::TEXT));
    claims := jsonb_set(claims, '{user_role}', to_jsonb(user_role));
  END IF;

  -- Return modified event
  RETURN jsonb_set(event, '{claims}', claims);
END;
$$ LANGUAGE plpgsql STABLE SECURITY DEFINER;

-- Helper function to extract tenant_id from current JWT
CREATE OR REPLACE FUNCTION public.get_tenant_id()
RETURNS UUID AS $$
BEGIN
  RETURN (auth.jwt()->'tenant_id')::TEXT::UUID;
EXCEPTION
  WHEN OTHERS THEN
    RETURN NULL;
END;
$$ LANGUAGE plpgsql STABLE;

COMMENT ON FUNCTION public.custom_access_token_hook IS
  'Injects tenant_id and user_role into JWT. Register in Supabase Dashboard > Auth > Hooks.';
