-- Supabase panelinde SQL Editor'e yapıştırıp çalıştır.
-- Önce en alttaki yonetici@ornek.com adresini kendi yönetici mailinle değiştir!

-- 1) Kayıtların tutulacağı tablo
create table public.kayitlar (
  id          bigint generated always as identity primary key,
  ad          text not null check (char_length(ad) between 1 and 100),
  soyad       text not null check (char_length(soyad) between 1 and 100),
  email       text not null check (char_length(email) <= 200 and email like '%_@_%'),
  yas         int  not null check (yas between 1 and 120),
  adres       text not null check (char_length(adres) between 1 and 500),
  bolum       text not null check (char_length(bolum) between 1 and 200),
  created_at  timestamptz not null default now()
);

-- 2) Satır güvenliğini aç: izin verilmeyen hiçbir işlem yapılamaz
alter table public.kayitlar enable row level security;

-- 3) Tablo yetkileri: ziyaretçi sadece ekler, giriş yapan okuyabilir
revoke all on public.kayitlar from anon, authenticated;
grant insert on public.kayitlar to anon, authenticated;
grant select on public.kayitlar to authenticated;

-- 4) Herkes kayıt formunu gönderebilir
create policy "Herkes kayit olabilir"
  on public.kayitlar for insert
  to anon, authenticated
  with check (true);

-- 5) Kayıtları sadece yönetici görebilir
create policy "Sadece yonetici gorebilir"
  on public.kayitlar for select
  to authenticated
  using ((select auth.jwt() ->> 'email') = 'yonetici@ornek.com');
