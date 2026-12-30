# Acunmedya Akademi Kayıt Formu

React + Tailwind CSS + Supabase

| Adres | Ne var? |
| --- | --- |
| `/` | Kayıt formu (herkese açık) |
| `/kayitlar` | Gelen kayıtlar (sadece yönetici) |

## Kurulum

1. [supabase.com](https://supabase.com) üzerinde yeni bir proje aç.
2. **Authentication > Users > Add user** ile kendine bir yönetici hesabı oluştur (mail + şifre).
3. `supabase/schema.sql` dosyasındaki `yonetici@ornek.com` yerine bu maili yaz, dosyanın tamamını **SQL Editor**'de çalıştır.
4. `.env` dosyasına projenin URL'ini ve publishable (anon) anahtarını yaz. Dosya yoksa `.env.example`'ı kopyala.
5. Projeyi başlat:

```
npm install
npm run dev
```

Form: http://localhost:5173 , kayıtlar: http://localhost:5173/kayitlar

## Dosyalar

```
supabase/schema.sql                   Veritabanı tablosu ve güvenlik kuralları
src/App.jsx                           Hangi adreste hangi sayfa açılır
src/supabase.js                       Supabase bağlantısı
src/data/courses.js                   Eğitim listesi ve ücretler
src/pages/RegistrationForm.jsx        Kayıt formu, Supabase'e ekler
src/pages/Registrations.jsx           Giriş kontrolü, sonra tablo
src/components/RegistrationTable.jsx  Kayıtları Supabase'den çeker ve listeler
src/components/AdminLogin.jsx         Mail ve şifre ile giriş
src/components/CourseSelector.jsx     Alan ve bölüm seçimi
src/components/PaymentSummary.jsx     Kayıt sonrası toplam ücret ve ön ödeme
src/components/StudentCard.jsx        Yazdıkça dolan kart
src/components/ColorStripes.jsx       Arka plandaki renk şeritleri
src/components/FormField.jsx          Başlık + input
src/components/Logo.jsx               Logo
```
