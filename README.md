# Deploy Landing Page React ke cPanel Shared Hosting

Panduan ini khusus untuk folder **`landing-page-react/`** pada project ini.
Landing page dibangun dengan **React + Vite** dan hasil build statisnya ada di folder **`dist/`**, sehingga cocok untuk shared hosting cPanel.

## Ringkasan Cepat

1. Build project secara lokal (`npm run build`)
2. Upload **isi** folder `dist/` ke document root di cPanel
3. Pastikan file `.htaccess` ikut ter-upload
4. Cek website dan lakukan hard refresh (`Ctrl/Cmd + Shift + R`)

----

## 1) Persiapan Lokal

Jalankan dari root repo:

```bash
cd landing-page-react
npm install
npm run build
```

Script `build` di project ini adalah:

```json
"build": "tsc -b && vite build"
```

Artinya TypeScript akan dicek dulu, lalu Vite membuat output production ke `landing-page-react/dist`.

---

## 2) Pahami Konfigurasi Project (Sudah Siap cPanel)

Konfigurasi saat ini di `landing-page-react/vite.config.ts`:

- `base: './'` → path asset relatif (aman untuk root domain, subdomain, atau subfolder)
- `outDir: 'dist'`
- `assetsDir: 'assets'`

Di `landing-page-react/public/.htaccess` sudah ada:

- Rewrite SPA ke `index.html`
- Cache header untuk aset statis
- Kompresi gzip (jika modul Apache aktif)

---

## 3) Pilih Target Deploy di cPanel

## A. Root domain (contoh `https://domainkamu.com`)

Upload semua isi `dist/` ke:

- `public_html/`

## B. Subdomain (contoh `https://landing.domainkamu.com`)

1. Buat subdomain di cPanel
2. Pastikan document root subdomain benar
3. Upload semua isi `dist/` ke document root subdomain tersebut

## C. Subfolder (contoh `https://domainkamu.com/landing`)

Upload semua isi `dist/` ke:

- `public_html/landing/`

Untuk mode subfolder, cek bagian **Konfigurasi `.htaccess` untuk Subfolder** di bawah.

---

## 4) Cara Upload via File Manager cPanel (yang paling aman)

Agar cepat dan minim error:

1. Di lokal, buka folder `dist/`
2. Zip **isi folder `dist`** (bukan folder `dist`-nya)
    - Isi yang harus terlihat setelah extract: `index.html`, folder `assets/`, `.htaccess`, dll.
3. Di cPanel → **File Manager** → masuk ke target folder (`public_html`, subdomain root, atau `public_html/landing`)
4. Upload file zip
5. Extract di lokasi tersebut
6. Pastikan struktur akhir tidak menjadi berlapis seperti `.../dist/index.html`

Struktur yang benar di target deploy:

```text
(target-folder)/
├── index.html
├── .htaccess
└── assets/
```

---

## 5) Konfigurasi `.htaccess` untuk Subfolder

Jika deploy ke subfolder seperti `/landing`, ubah `.htaccess` di folder deploy menjadi:

```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /landing/
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /landing/index.html [L]
</IfModule>

<IfModule mod_headers.c>
  <FilesMatch "\.(js|css|png|jpg|jpeg|gif|svg|ico|woff|woff2|ttf|eot)$">
    Header set Cache-Control "max-age=31536000, public"
  </FilesMatch>
</IfModule>

<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/plain text/xml text/css text/javascript application/javascript application/json
</IfModule>
```

Kalau deploy ke root domain atau subdomain, konfigurasi default yang sekarang biasanya sudah cukup.

---

## 6) Checklist Verifikasi Setelah Deploy

- [ ] Halaman utama tampil normal
- [ ] Asset CSS/JS tidak 404 (cek tab Network di browser)
- [ ] Reload halaman di route mana pun tidak error 404
- [ ] File `.htaccess` ada di root folder deploy
- [ ] Coba hard refresh untuk buang cache lama

---

## 7) Troubleshooting Umum

### Blank page setelah upload

Penyebab paling sering:

- `index.html` tidak berada di root folder deploy
- file `assets/*` tidak ikut ke-upload
- cache browser masih menyimpan file lama

Solusi:

- rapikan struktur folder
- upload ulang isi `dist/`
- hard refresh

### Muncul 404 saat refresh halaman

Penyebab:

- aturan rewrite `.htaccess` tidak aktif atau salah

Solusi:

- pastikan Apache `mod_rewrite` aktif (umumnya aktif di shared hosting)
- pastikan isi `.htaccess` sesuai mode deploy (root/subdomain/subfolder)

### Asset 404 di subfolder

Penyebab:

- aturan `.htaccess` subfolder belum disesuaikan

Solusi:

- gunakan contoh `.htaccess` subfolder pada panduan ini

---

## Catatan Praktis

- Karena `base` di Vite sudah `./`, kamu **tidak perlu** ubah `vite.config.ts` hanya untuk pindah antara root/subdomain/subfolder.
- Setiap ada perubahan kode, ulangi: `npm run build` → upload ulang isi `dist/`.
