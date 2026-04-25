/// <reference types="vite/client" />
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Function to check if a string is a valid HTTP/HTTPS URL
const isValidUrl = (url: string) => {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch (e) {
    return false;
  }
};

const getCleanUrl = (url: string | undefined) => {
  if (!url) return 'https://placeholder-project.supabase.co';
  try {
    const parsed = new URL(url);
    // Return origin (protocol + domain) which is what supabase-js expects
    return parsed.origin;
  } catch (e) {
    return 'https://placeholder-project.supabase.co';
  }
};

const finalUrl = getCleanUrl(supabaseUrl);
const finalKey = supabaseAnonKey || 'placeholder-key';

if (!supabaseUrl || !supabaseAnonKey || !isValidUrl(supabaseUrl)) {
  console.warn(
    'Supabase environment variables are missing or invalid. Data persistence will not work. ' +
    'Please add valid VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your environment secrets.'
  );
}

export const supabase = createClient(finalUrl, finalKey);
