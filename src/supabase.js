import { createClient } from '@supabase/supabase-js'

// Bu bilgiler .env dosyasından gelir
const url = import.meta.env.VITE_SUPABASE_URL
const key = import.meta.env.VITE_SUPABASE_KEY

// .env doldurulmadıysa supabase "null" olur, sayfalar da buna göre uyarı gösterir
export const supabase = url && key ? createClient(url, key) : null

export const BAGLANTI_YOK = 'Supabase bağlantısı yok. .env dosyasını doldurup projeyi yeniden başlat.'
