const { createClient } = supabase;

const SUPABASE_URL = 'https://swgegbxtlbhwaammqpih.supabase.co';
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InN3Z2VnYnh0bGJod2FhbW1xcGloIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzY0Nzk4NjMsImV4cCI6MjA5MjA1NTg2M30.rbXHinA4S9NyaEqYuF06lT9R6R-qzUIMczINuwmtn4g';

const _supabase = createClient(SUPABASE_URL, SUPABASE_KEY);