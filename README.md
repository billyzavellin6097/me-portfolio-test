# Portofolio Rekayasa Mekanik — Billy Christopher Zavellin

Website portofolio statis (*modular zero-build*, tanpa Node.js atau bundler) bergaya **Precision CAD Studio** dengan fitur:
- **SOLIDWORKS-style Feature Tree** (`Billy_Portfolio.SLDASM`) + *scroll-spy* & *mobile drawer*
- **Interactive 3D `.STL` Viewport** untuk 4 model CAD nyata (`assets/models/*.stl`)
- **Deep-Link Case Study Drawer** (`#project/<slug>`) untuk 5 proyek unggulan & 3 proyek pendukung
- **Evidence-Linked Skill Matrix** (klik keahlian untuk menyorot bukti proyek terkait)
- **Blueprint Inspection Mode**, koordinat kursor *live*, **Command Palette** (`Ctrl/Cmd+K`), & tema Dark/Light
- **Dwibahasa (EN / ID)** dengan penyimpanan preferensi otomatis di `localStorage`
- **Live CV Preview Modal** terintegrasi dengan `cv.html` (siap cetak / simpan PDF)

Kontak publik: `billyzavellin6097@gmail.com`

---

## Struktur Folder

```text
Portofolio/
├── index.html                 # Halaman utama portofolio
├── cv.html                    # CV interaktif / versi siap cetak
├── css/
│   ├── tokens.css             # Design tokens: warna, aksen, tipografi, radius
│   └── ...                    # Stylesheet modular (layout, components, responsive)
├── js/
│   ├── main.js                # Entrypoint aplikasi (ES modules)
│   ├── data/
│   │   ├── config.js          # Konfigurasi situs & tautan publik (LinkedIn, GrabCAD, GitHub)
│   │   ├── i18n.js            # Kamus antarmuka dwibahasa (EN & ID)
│   │   ├── profile.js         # Profil, sertifikasi, metrik, keahlian, timeline
│   │   └── projects.js        # Proyek unggulan, pendukung, dan daftar model CAD_MODELS
│   └── modules/
│       ├── ui-controller.js   # Controller UI, feature tree, filter, drawer, modal, toast
│       ├── cad-viewer.js      # Viewer 3D .STL interaktif
│       └── command-palette.js # Command palette cepat (Ctrl/Cmd + K)
├── assets/
│   ├── img/                   # Foto, bukti analisis, & og-preview.svg
│   └── models/                # 4 file 3D .STL nyata
├── netlify.toml               # Header keamanan & MIME .stl untuk Netlify
├── vercel.json                # Header keamanan & MIME .stl untuk Vercel
├── .nojekyll                  # Agar GitHub Pages menyajikan file statis apa adanya
├── robots.txt                 # Pengaturan crawler mesin pencari
├── DEPLOY.md                  # Panduan deploy zero-CLI (Netlify / GitHub Pages / Vercel)
└── README.md                  # Dokumentasi ini
```

---

## Menjalankan Preview Lokal

Karena proyek ini memakai **ES Modules** (`import`/`export`) dan memuat file `.stl` via `fetch`, buka melalui *local server* (bukan klik dua kali `file://`).

**Pilihan 1 — VS Code Live Server (paling mudah):**
1. Buka folder `d:\KULIAH\Portofolio` di VS Code.
2. Klik kanan `index.html` → **Open with Live Server**.

**Pilihan 2 — Python (tanpa install apa pun jika Python sudah ada):**
```powershell
cd d:\KULIAH\Portofolio
python -m http.server 8000
```
Lalu buka `http://localhost:8000` di browser.

---

## Panduan Revisi Cepat (30 Detik)

### 1. Ganti warna, aksen, atau font
Edit **`css/tokens.css`** — seluruh tema *dark/light* dan aksen visual dikontrol dari CSS custom properties di file ini.

### 2. Isi atau perbarui link LinkedIn / GrabCAD / GitHub
Edit **`js/data/config.js`**. Saat `linkedinUrl` masih kosong, tombol LinkedIn otomatis menampilkan notifikasi ramah tanpa membuat link rusak.

> **Privasi:** Jangan menuliskan nomor telepon pribadi di `config.js` atau file publik lainnya.

### 3. Ubah status proyek **CAE Running Blade T61** saat selesai
Edit **`js/data/projects.js`**:
- Cari proyek `cae-prosthetic-blade`.
- Ubah `status: 'in-progress'` menjadi `status: 'completed'`.
- Set `hasOngoingPlaceholder: false` dan isi `coverImage: './assets/img/nama-gambar-hasil.png'`.
- Hapus atau sesuaikan `ongoingNotice`, lalu perbarui bagian `results` dan `gallery`.

### 4. Tambah file `.STL` baru ke 3D Viewport
1. Salin file `.stl` baru ke folder **`assets/models/`** (gunakan huruf kecil dan tanda `-`, misalnya `bracket-mount.stl`).
2. Buka **`js/data/projects.js`** dan tambahkan entri baru pada array **`CAD_MODELS`** (sesuaikan `id`, `file`, nama dwibahasa, deskripsi, dan metadata).
3. Viewer 3D dan cabang **3D Viewport** di Feature Tree akan langsung menampilkan model baru secara otomatis.

---

## Deploy Online

Lihat panduan lengkap langkah demi langkah tanpa CLI di **[DEPLOY.md](./DEPLOY.md)**.
