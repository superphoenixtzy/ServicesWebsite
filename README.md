# Panduan setup dan deploy

1. Buat project di supabase.com, lalu jalankan `supabase/schema.sql` di SQL Editor.
2. Isi `config.js` (URL, publishable/anon key, WhatsApp, email, sosmed).
3. Buat bot lewat @BotFather, kirim satu pesan ke bot, lalu ambil chat id dari
   `https://api.telegram.org/bot<TOKEN>/getUpdates`.
4. Di folder project:
   ```
   npx supabase login
   npx supabase init
   npx supabase link --project-ref YOUR_PROJECT_REF
   npx supabase secrets set TELEGRAM_BOT_TOKEN=xxx TELEGRAM_CHAT_ID=xxx WEBHOOK_SECRET=string-acak-panjang
   npx supabase functions deploy telegram-notification --no-verify-jwt
   ```
5. Dashboard Supabase > Database > Webhooks > Create:
   tabel `website_inquiries`, event Insert, tipe HTTP Request (POST),
   URL `https://YOUR_PROJECT_REF.supabase.co/functions/v1/telegram-notification`,
   header `x-webhook-secret` berisi nilai WEBHOOK_SECRET, timeout 5000 ms.
6. Vercel: upload ke GitHub, Import di vercel.com, Framework "Other", tanpa build command.
7. Tes: kirim formulir, cek tabel dan Telegram. Jika notifikasi gagal, lihat log Edge Function.

Catatan: ganti konsep demo di `app.js` dengan portfolio asli bila sudah ada.
