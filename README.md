# Website LogoBisnismu

Website statis (HTML/CSS/JS) untuk **logobisnismu.id**, dibangun dengan [Eleventy](https://www.11ty.dev/) dan dilengkapi **dashboard admin** ([Decap CMS](https://decapcms.org/)) agar isi website bisa diedit tanpa coding.

- Hosting: **Netlify** (build otomatis setiap ada perubahan di GitHub)
- Dashboard admin: `https://logobisnismu.id/admin/`
- Panduan untuk admin/klien: **[PANDUAN-ADMIN.md](PANDUAN-ADMIN.md)**

## Struktur folder

```
src/
├─ _data/                 ← isi yang diedit lewat dashboard (JSON)
│  ├─ site.json           info bisnis, kontak, WhatsApp, Google Analytics
│  ├─ beranda.json        semua teks halaman beranda
│  ├─ harga.json          paket & pricelist
│  ├─ testimoni.json      testimoni klien
│  ├─ faq.json            pertanyaan umum
│  └─ portofolioKategori.json  kategori filter portofolio
├─ portofolio/karya/*.md  ← satu file per karya portofolio
├─ layanan/*.md           ← halaman detail layanan
├─ artikel/*.md           ← artikel blog
├─ halaman/*.md           ← Tentang Kami, Privacy Policy, Terms
├─ _includes/             ← template (layout, header, footer)
├─ assets/                ← CSS, JS, font, logo, gambar unggahan
└─ admin/                 ← dashboard admin (config.yml)
```

## Menjalankan di komputer (untuk developer)

Butuh Node.js 20+.

```bash
npm install
npm run dev        # website di http://localhost:8080
npm run cms        # (terminal kedua) dashboard lokal di http://localhost:8080/admin/
npm run build      # hasil akhir di folder _site/
```

## Fitur

- 9 halaman utama + halaman detail layanan & artikel, 404, sitemap.xml, robots.txt
- SEO: judul & deskripsi per halaman, Open Graph, schema Organization/Service/Article/FAQ/Breadcrumb
- Portofolio: filter kategori, lightbox, grid masonry responsif (2/3/4 kolom)
- Gambar otomatis dikompres ke WebP + ukuran responsif saat build
- Formulir konsultasi → tersimpan di Netlify Forms dan langsung membuka WhatsApp
- Tombol WhatsApp dengan pesan otomatis per paket
- Tanpa framework/library JavaScript di sisi pengunjung (±5 KB JS)
