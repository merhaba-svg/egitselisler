import { createClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const crmConfigured = Boolean(url && anonKey);

// Never put a service-role key in the browser. Database RLS enforces access.
export const studentCrmClient = crmConfigured ? createClient(url, anonKey) : null;
