import { createClient } from '@supabase/supabase-js';

// Use the provided credentials as fallbacks if environment variables are missing
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://spcholnltutdunfaxqpm.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'sb_publishable_2Rku_Rqa_ilXrCEbLMoiBg_7hs-SKT-';

if (!supabaseUrl || supabaseUrl === '') {
  throw new Error('supabaseUrl is required. Please set VITE_SUPABASE_URL in your environment.');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
