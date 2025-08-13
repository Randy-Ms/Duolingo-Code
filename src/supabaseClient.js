import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://pfwwzqwogcuetlrfcmuj.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBmd3d6cXdvZ2N1ZXRscmZjbXVqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTUxMTc4NDYsImV4cCI6MjA3MDY5Mzg0Nn0.kal0BODxy02Y_wUU190Pv7kEA21E8YfVAZO8cx3Ny2E';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
