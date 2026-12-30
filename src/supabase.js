import { createClient } from '@supabase/supabase-js'

// These values come from the .env file
const url = import.meta.env.VITE_SUPABASE_URL
const key = import.meta.env.VITE_SUPABASE_KEY

// If .env is empty, supabase is null and the pages show a warning
export const supabase = url && key ? createClient(url, key) : null

export const NO_CONNECTION_MESSAGE = 'Supabase bağlantısı yok. .env dosyasını doldurup projeyi yeniden başlat.'
