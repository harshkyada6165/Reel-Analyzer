import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://mglcnjsyfljjatvzxgzm.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1nbGNuanN5ZmxqamF0dnp4Z3ptIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzg5MDk4MTIsImV4cCI6MjA5NDQ4NTgxMn0.z5AZrTaC9oHuEE7_WxTeka0PwsY-BXbTXL-txMTVBC4';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
