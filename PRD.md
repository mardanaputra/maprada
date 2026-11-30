# Product Requirements & Documentation: Undangan Digital Bali - Upacara Tigang Sasih (Segama)

Aplikasi web undangan digital interaktif bernuansa adat Bali (*Upacara Manusa Yadnya Tigang Sasih / 3 Bulanan*) dengan estetika hangat, elegan, dan palet warna krem/beige lembut dipadukan dengan earthy brown (cokelat tanah), terinspirasi dari referensi desain tradisional Bali modern.

---

## 1. Data Konfigurasi Terbaru

- **Nama Putra**: I Gede Segama Wase
- **Nama Panggilan**: Segama
- **Tanggal Lahir**: Rabu, 16 September 2026
- **Nama Kedua Orang Tua**:
  - Ayah: **Komang Wahyu Ari Suputra**
  - Ibu: **Kadek Erina Satyani**
- **Waktu Acara**: **Rabu, 30 Desember 2026**, Pukul 14.00 WITA - Selesai
- **Lokasi Acara**: **Br. Dinas Segara, Desa Giri Emas, Kecamatan Sawan, Buleleng**
- **Target Countdown**: `2026-12-30T14:00:00+08:00`
- **Tautan Google Maps**: Langsung terintegrasi ke Br. Dinas Segara, Desa Giri Emas, Sawan, Buleleng.

---

## 2. Struktur Folder & Komponen

```
maprada-invitation/
├── public/
│   ├── images/
│   │   ├── baby_portrait.jpg        # Foto lingkaran cover hero
│   │   ├── baby_traditional.jpg     # Foto banner utama dengan udeng adat Bali
│   │   ├── baby_guitar.jpg          # Foto galeri pemotretan bertema musik
│   │   └── user_ref/                # Arsip gambar referensi asli
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── CoverHero.tsx            # Sampul layar penuh, foto bulat, nama dinamis (?to=), tombol buka
│   │   ├── EventIntroAndProfile.tsx # Banner foto dengan overlay judul, Om Swastiastu, profil anak (nama & tgl lahir), orang tua, sloka
│   │   ├── EventDetailsSection.tsx  # Hari (Rabu), tanggal (30 Des 2026), pukul, alamat Buleleng & tombol "Map Lokasi Acara"
│   │   ├── PhotoGallerySection.tsx  # Carousel foto responsif dengan thumbnail preview & lightbox modal zoom
│   │   ├── RsvpAndGuestbookSection.tsx # Form RSVP kehadiran, konfeti, daftar chat bubble cokelat & localStorage
│   │   ├── CountdownSection.tsx     # Paragraf doa penutup, Om Shanti, tanda tangan keluarga, & hitung mundur "Menuju Acara"
│   │   ├── ClosingSection.tsx       # Kaligrafi besar "Matur Suksma", ikon media sosial & kredit footer
│   │   ├── MusicToggleButton.tsx    # Floating button musik di pojok kanan bawah
│   │   └── OrnamentDivider.tsx      # Komponen SVG ranting daun botani minimalis
│   ├── data/
│   │   └── invitationData.ts        # Pusat konfigurasi data acara, profil keluarga, sloka, foto, audio & ucapan
│   ├── styles/
│   │   └── theme.css                # Palet warna, tipografi kaligrafi Alex Brush & serif Cormorant/Playfair
│   ├── utils/
│   │   └── audioPlayer.ts           # Kontroler audio pintar + synthesizer Rindik Bali (Web Audio API)
│   ├── App.tsx                      # Alur aplikasi utama
│   └── main.tsx                     # Entry point React
```
