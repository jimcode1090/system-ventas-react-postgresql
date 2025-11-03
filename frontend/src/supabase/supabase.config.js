import { createClient } from "@supabase/supabase-js";

export const supabaseConfig = createClient(
    import.meta.env.VITE_APP_SUPABASE_URL,
    import.meta.env.VITE_APP_SUPABASE_ANON_KEY
);