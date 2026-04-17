-- Seed: demo data for development
-- NOTE: Run AFTER migrations. Auth users must be created via Supabase Auth UI or CLI.

-- Insert demo tenant (used when creating users with raw_user_meta_data)
-- This seed is optional — tenants are auto-created by the handle_new_user() trigger.

-- Example: After signup, update the demo portfolio
-- INSERT INTO public.portfolios (tenant_id, name, description) VALUES
--   ('<your-tenant-id>', 'Demo Portfolio', 'Hobbyist test portfolio');

SELECT 'Seed file ready. Create users via Supabase Auth to auto-provision tenants.' AS info;
