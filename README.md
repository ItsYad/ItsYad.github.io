# Portofolio Ziyad Raziq (HTML, CSS, JS Murni)

Website portofolio bergaya storytelling film pendek yang dibangun dengan HTML, CSS, dan JavaScript murni tanpa framework atau build step.

## Struktur File
- `index.html`: Struktur semantik seluruh scene (Opening, Ngoding, Memimpin, Di panggung, Pengalaman Lain, Di luar layar, Kontak)
- `css/style.css`: Palet warna hangat bertahap (`#12151D`, `#1A1E29`, `#F2A65A`), tipografi `Fraunces` & `Manrope`, responsif `360px` sampai desktop
- `js/main.js`: Toggle menu mobile, buka/tutup detail studi kasus, animasi scroll `IntersectionObserver`, dan indikator scene aktif
- `assets/`: Menyimpan `foto.jpg`, `cv.pdf`, `favicon.svg`, dan folder `projects/` untuk screenshot proyek (`event-ticketing.png`, `mygamelist.png`, `edusmart.png`)

## Cara Menjalankan di Lokal
Jalankan server statis sederhana dari folder `ziyad-porto-film` melalui PowerShell:

```powershell
cd "C:\Users\LENOVO\OneDrive\Desktop\Porto\ziyad-porto-film"
python -m http.server 3010
```

Lalu buka `http://localhost:3010` di browser.

## Cara Mengganti Konten
1. **Foto & CV**: ganti file `assets/foto.jpg` dan `assets/cv.pdf` dengan nama file yang sama.
2. **Placeholder**: cari kata `[PLACEHOLDER` di `index.html` lalu isi peran proyek, link GitHub, screenshot proyek, Email, dan LinkedIn.
3. **Pengalaman atau Proyek Baru**: salin blok `<article class="case-card">` atau `<li>` di `index.html` dan sesuaikan isinya.

## Perintah Deploy ke GitHub Pages (dengan Backup Web Lama Terlebih Dahulu)
Jangan jalankan perintah push sebelum Anda siap mengganti repo lama:

```powershell
# 1. Backup web lama (ItsYad.github.io) terlebih dahulu
git clone https://github.com/ItsYad/ItsYad.github.io.git "C:\Users\LENOVO\OneDrive\Desktop\Porto\backup-itsyad-github-io"

# 2. Masuk ke folder baru, inisialisasi git, dan siapkan commit
cd "C:\Users\LENOVO\OneDrive\Desktop\Porto\ziyad-porto-film"
git init
git checkout -b main
git add -A
git commit -m "feat: initial short-film portfolio"

# 3. Sambungkan ke remote dan push (HANYA jika sudah setuju menimpa repo tujuan)
# git remote add origin https://github.com/ItsYad/ItsYad.github.io.git
# git push --force-with-lease origin main
```
