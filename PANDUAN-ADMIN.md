# Panduan Admin Website LogoBisnismu

Panduan ini untuk mengelola isi website **tanpa coding**.

---

## Bagian A — Pemasangan Awal (dilakukan sekali oleh developer)

### 1. Upload ke GitHub
✅ Sudah dilakukan: kode ada di **github.com/ptpunyapeluangstudio-arch/logobisnismu** (branch `main`),
dan `src/admin/config.yml` sudah diarahkan ke repository tersebut.

### 2. Hubungkan ke Netlify
1. Masuk ke [app.netlify.com](https://app.netlify.com) → **Add new site → Import an existing project → GitHub**.
2. Pilih repository `logobisnismu`. Pengaturan build terbaca otomatis dari `netlify.toml`
   (Build command: `npm run build`, Publish directory: `_site`).
3. Klik **Deploy**. Website akan tampil di alamat `xxxx.netlify.app`.

### 3. Aktifkan login dashboard (GitHub OAuth)
1. Di GitHub: **Settings → Developer settings → OAuth Apps → New OAuth App**
   - Application name: `LogoBisnismu CMS`
   - Homepage URL: `https://logobisnismu.id` (atau alamat netlify.app)
   - Authorization callback URL: `https://api.netlify.com/auth/done`
2. Salin **Client ID**, lalu buat dan salin **Client Secret**.
3. Di Netlify: **Site configuration → Access & security → OAuth → Install provider → GitHub**,
   tempel Client ID dan Client Secret.
4. Tambahkan akun GitHub klien sebagai **Collaborator** di repository
   (GitHub → repository → Settings → Collaborators). Klien perlu punya akun GitHub (gratis).

### 4. Domain & formulir
- **Domain:** Netlify → *Domain management → Add a domain* → `logobisnismu.id`, lalu ikuti petunjuk DNS. HTTPS aktif otomatis.
- **Formulir konsultasi:** Netlify → *Forms* → aktifkan *Form detection*. Data formulir bisa dilihat di menu Forms dan dikirim ke email lewat *Form notifications*.

---

## Bagian B — Mengelola Isi Website (untuk klien)

### Masuk ke dashboard
1. Buka **https://logobisnismu.id/admin/**
2. Klik **Login with GitHub** dan masuk dengan akun GitHub Anda.

> Tampilan dashboard berbahasa Inggris, tetapi semua nama kolom sudah berbahasa Indonesia.

### Menu di dashboard

| Menu | Isi yang bisa diubah |
|---|---|
| ⚙️ **Pengaturan & Beranda** | Info bisnis & kontak, nomor WhatsApp, logo, semua teks beranda, **Pricelist & Paket**, **Testimoni**, **FAQ**, **Kategori Portofolio** |
| 🖼️ **Portofolio** | Tambah, ubah, sembunyikan, atau hapus karya |
| 📝 **Artikel** | Tulis dan terbitkan artikel |
| 💼 **Layanan** | Isi halaman detail setiap layanan |
| 📄 **Halaman** | Tentang Kami, Privacy Policy, Terms & Conditions |

### Cara menyimpan perubahan
1. Ubah isi pada formulir.
2. Klik **Publish** (kanan atas) → **Publish now**.
3. Tunggu **±1–2 menit**, lalu muat ulang website. Perubahan sudah tampil.

### Menambah karya portofolio
1. Menu **Portofolio → + Karya**.
2. Isi **Nama Proyek**, pilih **Kategori**, unggah **Gambar Karya**.
3. Aktifkan **Tampilkan di Beranda** bila karya ingin muncul di halaman depan.
4. Klik **Publish → Publish now**.

Tips gambar:
- Gunakan JPG/PNG dengan lebar minimal 1200 px. Website akan mengompres otomatis.
- Tidak semua karya perlu mockup; tampilkan artwork asli bila lebih jelas.
- Untuk menyembunyikan karya tanpa menghapus, matikan **Tampilkan di website**.

### Mengubah harga
**Pengaturan & Beranda → Pricelist & Paket.** Tulis harga **angka saja** tanpa titik,
misalnya `200000`. Website otomatis menampilkannya sebagai *Rp200.000*.

### Menulis artikel
**Artikel → + Artikel**. Isi judul, tanggal, ringkasan (120–160 karakter, tampil di Google),
lalu tulis isi. Gunakan tombol **Heading** untuk subjudul agar mudah dibaca dan baik untuk SEO.
Aktifkan **Simpan sebagai draft** bila artikel belum siap tampil.

### Judul beranda dengan warna
Pada **Halaman Beranda → Judul**, kata yang diapit dua bintang akan berwarna hijau toska.
Contoh: `Bangun Identitas Brand yang **Profesional** dan **Berkarakter.**`

### Google Analytics & Search Console
**Info Bisnis & Kontak** → isi **Google Analytics ID** (format `G-XXXXXXXXXX`) dan
**Kode Verifikasi Google Search Console**. Sitemap tersedia di `https://logobisnismu.id/sitemap.xml`.

---

## Sebelum website diluncurkan (checklist)
- [ ] Ganti 12 **contoh karya** portofolio dengan karya asli
- [ ] Ganti 3 **contoh testimoni** dengan ulasan asli (atau matikan "Tampilkan testimoni")
- [ ] Unggah **logo resmi** di *Info Bisnis & Kontak*
- [ ] Unggah **gambar share** 1200×630 px (tampil saat link dibagikan di WhatsApp/medsos)
- [ ] Pastikan ketentuan **revisi, format file, dan hak penggunaan** di FAQ & Terms sudah final
- [ ] Lengkapi **Tentang Kami**, **Privacy Policy**, dan **Terms & Conditions**
- [ ] Isi Google Analytics ID dan daftarkan sitemap di Google Search Console

## Jika ada masalah
- **Perubahan tidak muncul:** tunggu 2 menit lalu muat ulang dengan `Ctrl+Shift+R`. Cek status build di Netlify → *Deploys*.
- **Tidak bisa login:** pastikan akun GitHub Anda sudah diundang sebagai Collaborator dan undangan sudah diterima.
- **Salah edit:** semua perubahan tersimpan sebagai riwayat di GitHub, sehingga developer selalu bisa mengembalikan versi sebelumnya.

---

## Lampiran — Hosting di cPanel (AnymHost)

Website bisa dikirim otomatis ke hosting cPanel melalui **GitHub Actions** (`.github/workflows/deploy-cpanel.yml`):

1. Di cPanel, buat akun FTP khusus (menu **FTP Accounts**) dengan folder `public_html`.
2. Di GitHub → repository → **Settings → Secrets and variables → Actions → New repository secret**, tambahkan:
   `FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD`, `FTP_SERVER_DIR` (`./` bila akun FTP langsung ke public_html).
3. Setiap perubahan di branch `main` (termasuk **Publish** dari dashboard) otomatis di-build dan diunggah ke cPanel.
   Status bisa dilihat di tab **Actions** pada repository.
4. Login dashboard tetap memakai GitHub melalui project Netlify `logobisnismu-kihj` (pengaturan OAuth),
   jadi project Netlify tersebut **jangan dihapus**.
5. Pengaturan server (redirect https, www, cache, halaman 404) ada di file `src/.htaccess`.
