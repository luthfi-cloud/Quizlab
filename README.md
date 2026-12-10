# QuizLab V5.0 — Root Files Edition

Versi ini disiapkan khusus untuk repository GitHub yang seluruh file-nya diunggah langsung ke root, tanpa folder `css/`, `js/`, atau `assets/`.

## Cara unggah
1. Ekstrak ZIP ini.
2. Buka folder hasil ekstrak.
3. Unggah **semua file di dalamnya** langsung ke root repository GitHub (jangan unggah ZIP).
4. Pastikan `index.html` berada di root bersama file CSS dan JavaScript.
5. Aktifkan GitHub Pages melalui Settings → Pages → Deploy from a branch → `main` → `/(root)`.

## Penting
- Jangan memindahkan file-file ini ke subfolder.
- Jangan hanya mengunggah `index.html`; semua file CSS, JavaScript, dan `logo.svg` juga diperlukan.
- Nama file harus dipertahankan persis, termasuk huruf besar/kecil.
- Jalankan melalui GitHub Pages atau server lokal, bukan `file://`, karena aplikasi memakai JavaScript ES modules.
- Aplikasi menyimpan progres di LocalStorage. Supabase tetap opsional.

## File utama
- `index.html`: halaman utama, seluruh CSS dan modul JS dipanggil dari file root.
- `app.js`: aplikasi dan navigasi.
- `questions.js`, `materials.js`, `quiz-engine.js`: bank soal, materi, dan mesin kuis.
- `storage.js`, `gamification.js`, `statistics.js`: penyimpanan dan progres.
- `supabase.js`, `supabase-schema.sql`: integrasi database opsional.
- `logo.svg`: logo aplikasi.

Identitas aplikasi: **QuizLab V5.0 — Dibuat Oleh Luthfi**.
