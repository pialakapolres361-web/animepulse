# Panduan Setup Supabase - OtakuPulse

Untuk menjalankan website ini dengan database Supabase Anda, silakan ikuti langkah-langkah berikut:

## 1. Buat Tabel `posts`
Jalankan query SQL berikut di SQL Editor Supabase Anda:

```sql
create table posts (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  content text not null,
  excerpt text not null,
  cover_url text,
  category text not null,
  author_id uuid references auth.users(id),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Buat index untuk pencarian cepat
create index posts_category_idx on posts (category);
create index posts_created_at_idx on posts (created_at desc);

-- Aktifkan Row Level Security (RLS)
alter table posts enable row level security;

-- Kebijakan akses (Policy)
create policy "Public can read posts" on posts for select using (true);
create policy "Authenticated users can manage posts" on posts for all using (true); 
-- Catatan: Sesuaikan policy di atas untuk keamanan produksi jika perlu.
```

## 2. Setup Storage (Bucket Gambar)
1. Buka menu **Storage** di dashboard Supabase.
2. Buat bucket baru bernama `images`.
3. Set bucket tersebut menjadi **Public**.
4. Di bagian **Policies**, tambahkan policy agar pengguna yang terautentikasi dapat mengunggah file.

## 3. Konfigurasi Environment
Pastikan file `.env` Anda sudah terisi dengan:
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

Selamat nge-blog wibu!
