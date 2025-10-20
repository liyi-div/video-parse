import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://wgvuzseglngpbeewqsgd.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndndnV6c2VnbG5ncGJlZXdxc2dkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjA4ODQxMzcsImV4cCI6MjA3NjQ2MDEzN30.yzpnziS8IKsUQea_nEP7ETkAuhkep3Z6nZigtN0CPcE'
export const supabase = createClient(supabaseUrl, supabaseKey)
