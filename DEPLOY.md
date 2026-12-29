# Panduan Deploy Portofolio (Zero-CLI)

Portofolio ini adalah website statis murni (*zero-build*, tanpa Node.js atau proses *compile*). Seluruh path sudah relatif (`./...`), sehingga bisa langsung online dalam hitungan menit lewat browser saja.

> **Checklist Privasi Sebelum Online**
> - Pastikan `js/data/config.js` hanya berisi kontak publik (`billyzavellin6097@gmail.com` dan link LinkedIn/GrabCAD/GitHub Anda).
> - Nomor telepon tidak disimpan di file mana pun di proyek ini.

---

## Opsi 1 — Netlify Drop (Paling Cepat, ~1 Menit)

Cocok untuk langsung mendapatkan URL publik dan mengetes tampilan *online* tanpa install aplikasi apa pun.

1. Buka [https://app.netlify.com/drop](https://app.netlify.com/drop) di browser dan *login* / daftar akun gratis Netlify.
2. Buka File Explorer ke folder: `d:\KULIAH\Portofolio`.
3. **Drag-and-drop** seluruh folder `Portofolio` ke kotak unggah **Netlify Drop**.
4. Tunggu ~10–30 detik sampai status berubah menjadi **Published**.
5. Salin URL yang diberikan (mis. `https://nama-acak.netlify.app`).
6. *(Opsional)* Klik **Site configuration → Change site name** untuk mengganti subdomain menjadi lebih rapi, misalnya `billy-zavellin.netlify.app`.

**Catatan:** File `netlify.toml` sudah disertakan otomatis untuk mengatur header keamanan (termasuk `Content-Security-Policy`), tipe MIME `.stl` (`model/stl`), dan *cache* aset.

**Saat melakukan revisi nanti:** Cukup drag-and-drop ulang folder `Portofolio` di tab **Deploys** situs yang sama.

---

## Opsi 2 — GitHub Pages (Upload via Browser, Gratis Selamanya)

Cocok untuk URL yang profesional (`https://<username>.github.io/<nama-repo>/`) dan riwayat revisi rapi.

1. Buka [https://github.com](https://github.com) lalu klik tombol **New repository**.
2. Isi nama repository (misalnya `portfolio` atau `<username>.github.io`), pilih **Public**, lalu klik **Create repository**.
3. Di halaman repo baru, klik link **uploading an existing file**.
4. Buka folder `d:\KULIAH\Portofolio`, pilih **semua isi** di dalamnya (`index.html`, `cv.html`, `css`, `js`, `assets`, `.nojekyll`, `robots.txt`, `sitemap.xml`, `llms.txt`, dll.), lalu *drag-and-drop* ke GitHub.
   - *Tips:* Pastikan struktur file di GitHub memiliki `index.html` langsung di tingkat paling atas repo (bukan di dalam subfolder `Portofolio/`).
   - File `.nojekyll` sudah disiapkan agar GitHub Pages tidak mengganggu file statis.
5. Klik **Commit changes**.
6. Masuk ke tab **Settings → Pages**.
7. Pada bagian **Build and deployment**:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main` / `/ (root)`
   - Klik **Save**.
8. Tunggu 1–2 menit lalu *refresh* halaman **Settings → Pages** untuk melihat link publik Anda.

---

## Opsi 3 — Vercel (Alternatif Cepat)

1. Upload folder portofolio ke repository GitHub (lihat langkah 1–5 pada Opsi 2).
2. Buka [https://vercel.com](https://vercel.com) dan *login* dengan akun GitHub.
3. Klik **Add New → Project** → pilih repository portofolio Anda.
4. Pada pengaturan **Framework Preset**, biarkan **Other** (karena *zero-build*), lalu klik **Deploy**.
5. File `vercel.json` sudah dikonfigurasi otomatis untuk header keamanan (termasuk `Content-Security-Policy`) dan *cache* file `.stl`.

---

## Langkah 4 — Pasang Link Portofolio di LinkedIn

### A. Tambahkan di Bagian **Featured** (Paling Menonjol)
1. Buka profil LinkedIn Anda → klik **Add profile section → Recommended → Add featured**.
2. Klik ikon **`+` → Add a link**.
3. Tempel URL portofolio Anda, lalu klik **Add**.
4. Isi judul yang menarik, misalnya:
   - **Title:** `Interactive 3D Mechanical Engineering Portfolio`
   - **Description:** `CSWP-MD | 7× SOLIDWORKS Certs | Top 20 ISC 2026 Tool Design | Explore 5 engineering case studies & 4 live .STL models.`
5. Klik **Save**.

### B. Tambahkan di **Contact Info**
1. Di kartu profil atas, klik **Contact info** → ikon pensil (Edit).
2. Pada bagian **Websites**, klik **Add website**.
3. Tempel URL portofolio Anda dan pilih tipe **Portfolio**.
4. Klik **Save**.

### C. Lengkapi Slot URL LinkedIn di Portofolio
Setelah link LinkedIn Anda siap, tempel URL profil LinkedIn ke `js/data/config.js` pada properti `linkedinUrl` (lalu *re-deploy* folder).

---

## Langkah 5 — Cek Preview Kartu Sosial (LinkedIn Post Inspector)

Gambar sosial **`assets/img/og-preview.png` (`1200×630` px, PNG, ~59 KB)** **sudah dibuat dan ditautkan langsung** — tidak perlu konversi manual dari `.svg`.

Agar kartu *preview* dan judul muncul rapi saat link dibagikan:

1. Buka [https://www.linkedin.com/post-inspector/](https://www.linkedin.com/post-inspector/).
2. Tempel URL portofolio Anda yang sudah online, lalu klik **Inspect**.
3. Periksa judul, deskripsi, dan gambar *OpenGraph* (`assets/img/og-preview.png`).
4. Jika masih terlihat versi lama (*cache*), klik **Inspect** sekali lagi agar LinkedIn memuat ulang metadata terbaru.

---

## Langkah 6 — Keamanan (CSP), SEO (`sitemap.xml`) & LLMO (`llms.txt`)

- **Content-Security-Policy (CSP):** Header CSP ketat sudah dipasang di `vercel.json` dan `netlify.toml` bersama `X-Frame-Options: SAMEORIGIN`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, dan `Permissions-Policy`. Direktif `'unsafe-inline'` pada `script-src` diperlukan khusus untuk mendukung blok statis `<script type="importmap">` (Three.js ESM) di `index.html`.
- **`sitemap.xml`:** Sudah disediakan untuk `index.html` dan `cv.html`. Setelah situs online, ganti placeholder `YOUR-DOMAIN.netlify.app` dengan domain produksi Anda, lalu *uncomment* baris `# Sitemap:` di `robots.txt`.
- **`llms.txt`:** Sudah disediakan sebagai profil ringkas terstruktur bagi mesin pencari AI / LLM (berisi pendidikan, kontak email publik tanpa nomor telepon, 7 sertifikasi SOLIDWORKS + ISC 2026, 5 studi kasus utama termasuk status *In Progress* untuk CAE Composite Running Blade T61, 4 proyek pendukung, dan 4 model `.STL` aktif).
