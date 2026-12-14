---
name: ui-spacing-4pt
description: Panduan spacing UI/UX berbasis 4-point grid. Gunakan saat mendesain, membangun, atau mereview layout, komponen (button, form, card, section), padding/margin/gap, design token spacing, atau saat UI terasa "berantakan", "sempit", "terlalu renggang", atau tidak konsisten. Use when designing, implementing or auditing spacing, padding, margin, gap, or visual hierarchy in any UI (web, mobile, Tailwind, CSS, Figma).
---

# UI Spacing — 4-Point Grid System

> Spacing adalah ruang kosong di antara (margin/gap) dan di dalam (padding) elemen.
> Ruang kosong bukan "sisa" — ia adalah elemen desain yang **mengelompokkan, memisahkan, dan memberi urutan baca**.

Dokumen ini adalah hasil analisa mendalam dari artikel "spacing in UI design / 4-point system" beserta 6 ilustrasinya, ditambah penalaran dan koreksi di mana contoh aslinya tidak konsisten. Gunakan sebagai aturan kerja, bukan sekadar teori.

---

## 1. Model Mental Inti (baca ini dulu)

Seluruh sistem spacing bisa diringkas jadi **tiga ide**:

1. **Satu satuan dasar (4px).** Semua jarak adalah kelipatan 4. Ini membuat keputusan jadi terbatas dan bisa diulang — Anda tidak lagi memilih antara 13px, 14px, 15px; Anda memilih antara 12 dan 16.
2. **Jarak = makna (Gestalt: proximity).** Elemen yang berdekatan dibaca sebagai satu kelompok. Jadi besarnya jarak *mengkomunikasikan hubungan*: jarak kecil = "kami satu keluarga", jarak besar = "ini topik baru".
3. **Dalam ≤ luar.** Jarak di dalam sebuah kelompok harus lebih kecil daripada jarak antar kelompok. Kalau aturan ini dilanggar, mata pengguna akan salah mengelompokkan informasi — inilah sumber utama UI yang terasa "berantakan".

Kalau ragu, kembali ke pertanyaan: **"Elemen ini milik siapa?"** Dekatkan ke pemiliknya, jauhkan dari yang bukan.

---

## 2. Skala Spacing

### 2.1 Satuan dasar: 4px

Gambar ruler "4-point grid system" menunjukkan: angka besar (4, 8, 12, 16, 20 … 40) adalah titik yang *diizinkan*; tick kecil di antaranya (5, 6, 7, 9, 10, 11 …) adalah nilai *off-grid* yang dihindari.

### 2.2 Kenapa 4, bukan 5 atau 10?

- **Kepadatan layar.** 4 habis dibagi/dikali dengan rasio device umum: @0.75x → 3, @1.5x → 6, @2x → 8, @3x → 12. Tidak ada setengah piksel → tepi tetap tajam. Angka 5 di @1.5x menjadi 7.5 (blur).
- **Cukup halus.** Grid 8pt kadang terlalu kasar untuk komponen kecil (ikon, chip, badge). 4pt memberi langkah 12 dan 20 yang sering dibutuhkan.
- **Kompatibel dengan 8pt.** Semua kelipatan 8 juga kelipatan 4. Praktik umum: **8 untuk layout besar, 4 untuk detail komponen.**
- **Sejalan dengan tooling.** Tailwind CSS memakai 1 unit = 0.25rem = 4px, jadi `p-4` = 16px. Material & banyak design system memakai 4/8.

### 2.3 Skala yang direkomendasikan (jangan pakai semua kelipatan)

Kelipatan 4 itu tak terbatas; konsistensi justru datang dari **membatasi pilihan**. Skala harus makin renggang saat nilainya membesar (perbedaan 4px terasa di 8 vs 12, tapi tidak terasa di 60 vs 64).

| Token | px | Tailwind | Kegunaan khas |
|---|---|---|---|
| `space-1` | 4 | `1` | Ikon ↔ teks, gap sangat rapat, avatar ↔ nama |
| `space-2` | 8 | `2` | Antar elemen yang sangat terkait, label ↔ input, gap chip |
| `space-3` | 12 | `3` | Padding vertikal button kecil, label section ↔ konten |
| `space-4` | 16 | `4` | Padding default komponen, gap antar field form |
| `space-5` | 20 | `5` | Gap antar item list/kartu kecil |
| `space-6` | 24 | `6` | Padding card, margin layar mobile, antar blok dalam card |
| `space-8` | 32 | `8` | Antar sub-section, antar grup besar |
| `space-10` | 40 | `10` | Padding card besar / modal |
| `space-12` | 48 | `12` | Antar section (mobile) |
| `space-16` | 64 | `16` | Antar section (tablet/desktop) |
| `space-24` | 96 | `24` | Antar section besar (desktop), hero |
| `space-32` | 128 | `32` | Ruang dramatis (landing page premium) |

Pengecualian sah (gunakan sadar, bukan kebiasaan): **2px** (`0.5`) untuk hairline / offset optik ikon, dan **1px** untuk border.

---

## 3. Dua Alat: Margin vs Padding (dan Gap)

| | Letak | Fungsi | Analogi |
|---|---|---|---|
| **Padding** | Di *dalam* batas elemen | Memberi napas antara konten dan tepinya | Bantalan di dalam kotak |
| **Margin** | Di *luar* batas elemen | Memisahkan elemen dari tetangganya | Jarak antar kotak di rak |
| **Gap** (flex/grid) | Di antara anak dalam container | Margin yang dikelola oleh parent | Sekat rak yang seragam |

Aturan praktis implementasi:
- **Utamakan `gap` / `space-y-*` pada parent** daripada margin di tiap anak. Spacing jadi milik layout, bukan komponen → komponen bisa dipakai ulang di konteks berbeda.
- **Komponen tidak boleh membawa margin luar sendiri.** Button tidak tahu ia akan diletakkan di mana; parent-lah yang menentukan jarak.
- **Jangan biarkan margin collapse menipu Anda.** Di block layout, margin vertikal bertetangga dilebur (yang terbesar menang). Flex/grid + gap menghindari masalah ini.
- Gunakan `box-sizing: border-box` agar border 1px tidak menggeser grid.

---

## 4. Analisa Mendalam Tiap Ilustrasi

### 4.1 Ruler 4-point grid
- Pelajaran: titik valid hanya kelipatan 4. Label besar bergantian atas/bawah (4, 12, 20… di atas; 8, 16, 24… di bawah) — secara implisit memperlihatkan bahwa **8 adalah sub-ritme** dari 4.
- Catatan: gambar asli memuat typo ("4-pont", "37 39 39") — tidak memengaruhi konsep.

### 4.2 Consistent Margins and Padding (frame mobile, 24px semua sisi)
- Pelajaran: **margin layar sama di semua sisi** membentuk "bingkai aman". Semua konten sejajar ke garis yang sama → tampak rapi tanpa perlu garis bantu.
- 24px adalah margin layar mobile yang umum (16px untuk layar sangat sempit/padat data; 24–32px untuk tampilan lapang).
- Di web, ini setara dengan **container padding** (mis. `px-6` mobile → `px-8`/`px-12` desktop) — dan harus konsisten di *semua* section agar tepi kiri konten tidak "zig-zag".
- Catatan: kalimat artikel "you can set a of 24px" kehilangan kata — maksudnya *screen margin / container padding* 24px.

### 4.3 Create a Visual Hierarchy (layar "Meeting details")
Nilai yang dianotasi, dari atas ke bawah:

| Posisi | Jarak | Makna |
|---|---|---|
| Atas layar → nav bar | 32 | Ruang aman atas |
| Nav → judul "Introduction to Webflow" | 32 | Judul = level tertinggi, diberi ruang |
| Judul → label "Meeting organizer" | 32 | Mulai section baru |
| Label → baris organizer | 16 | Label milik kontennya (lebih rapat) |
| Organizer → tombol "Click to join" | 20 | Tombol terkait organizer, tapi aksi terpisah |
| Tombol → label "Attending" | 32 | Section baru |
| Label → grid avatar | 12 | Label milik grid |
| Avatar → nama | 6 | Nama milik avatar (paling rapat) |
| Nama → baris avatar berikut | 18 | Memisahkan "orang" satu dengan lainnya |
| Baris terakhir → bawah | 33 | Ruang bawah |

Pelajaran utama — **hierarki tiga tingkat**:
- **Antar section: 32** (besar)
- **Label ↔ konten section: 12–16** (sedang)
- **Bagian dalam satu item: 6** (kecil)

Rasio antar tingkat ≈ **2×**. Inilah yang membuat mata langsung tahu batas kelompok tanpa garis pemisah.

**Koreksi kritis:** contoh ini sendiri *melanggar* 4pt grid — **6, 18, dan 33 bukan kelipatan 4**. Versi yang benar: 6 → **4 atau 8**, 18 → **16 atau 20**, 33 → **32**. Pelajarannya: desain nyata mudah "drift" dari grid; selalu audit angka sebelum handoff. Struktur hierarkinya tetap benar, angkanya yang perlu dibulatkan.

### 4.4 Spacing on a button (16 vertikal, 72 horizontal)
- Padding vertikal 16 + line-height teks (mis. 24) → tinggi tombol **56px**, nyaman untuk sentuhan (≥ 44/48px).
- Padding horizontal 72 (= 18 × 4, valid) adalah ekstrem — cocok untuk **CTA hero yang ingin menonjol**. Untuk tombol biasa, horizontal **16–32px**.
- Aturan umum: **padding horizontal ≥ padding vertikal**, biasanya 1.5–2× (mis. `py-3 px-6`, `py-4 px-8`). Tombol dengan padding seragam terasa "kotak sesak".
- Pengukuran vertikal dari *bounding box teks* (line-height), bukan dari cap height — itulah kenapa line-height juga harus kelipatan 4 (16, 20, 24, 28, 32…).
- Antar tombol yang bersebelahan: **8 atau 16px** (artikel). Tombol primer + sekunder satu grup → 8–12; aksi yang berbeda makna → 16+.

### 4.5 Spacing on a form field (16)
- Anotasi 16 di tepi kiri/kanan input menandai **padding dalam input 16px** (teks tidak menempel ke tepi). Artikel juga menyebut **16px antar field**.
- Yang tidak dianotasi tapi terlihat jelas — dan justru paling penting:
  - **Label → input: rapat (~8px).** Label milik input-nya.
  - **Input → label berikutnya: lebih renggang (~24px).** Memisahkan satu field dari field lain.
  - **"Forgot?" menempel di bawah password** — ia milik field password, bukan elemen mandiri.
  - **Jarak terakhir → tombol Sign in paling besar** — memisahkan "isi data" dari "aksi".
- Kesalahan umum: jarak label→input = input→label berikutnya. Hasilnya label "mengambang" dan ambigu milik field mana.

### 4.6 Spacing on a card (8 / 24 / 16 / 24 / 24)
- **8px** inset gambar dari tepi kartu (atas, kiri, kanan) — gambar terasa "dibingkai".
- **24** gambar → headline (pergantian media → teks).
- **16** headline → deskripsi (keduanya satu blok teks, lebih rapat).
- **24** deskripsi → tombol (konten → aksi).
- **24** tombol → bawah kartu.
- Teks diberi inset horizontal lebih dalam (~24 = 8 + 16) daripada gambar (8) → kolom teks nyaman dibaca.
- Pola **24-16-24-24**: jarak di dalam blok teks (16) lebih kecil daripada jarak antar blok (24) → aturan "dalam ≤ luar" lagi.
- Detail lanjutan: bila gambar di dalam kartu dengan radius, **radius dalam = radius luar − padding** (mis. kartu 16, padding 8 → gambar 8) agar lengkung terlihat sejajar (*nested radius*).

---

## 5. Inkonsistensi dalam Artikel Sumber (pahami, jangan tiru)

| Klaim artikel | Yang terlihat di gambar | Kesimpulan |
|---|---|---|
| Step 3: 16px antar section, 8px antar elemen terkait | Gambar hierarki: 32 antar section, 12–16 dalam section | **Rasio** (~2×) yang penting, bukan angka absolutnya. Pilih pasangan sesuai kepadatan: 16/8 (padat), 32/16 (lapang). |
| Contoh card: "organizer details, attendee list, Join button" | Itu isi gambar *Meeting details*, bukan gambar card | Teks contoh tertukar; prinsip 24px antar bagian card tetap valid. |
| "Gunakan kelipatan 4" | Gambar hierarki memakai 6, 18, 33 | Contoh sendiri off-grid → selalu audit. |

---

## 6. Algoritma Memilih Spacing (gunakan setiap kali)

```
1. Tentukan hubungan dua elemen:
   a. Bagian dari SATU item (ikon+teks, avatar+nama, label+input)  → 4–8
   b. Item SAUDARA dalam satu grup (field form, item list, chip)   → 12–20
   c. BLOK berbeda dalam satu komponen (media→teks→aksi)            → 16–24
   d. SECTION / topik berbeda                                       → 32–48 (mobile), 64–128 (desktop)
2. Pastikan tingkat yang lebih tinggi ≥ ~1.5–2× tingkat di bawahnya.
3. Padding komponen ≤ jarak antar komponen di luarnya.
4. Bulatkan ke token skala (Bab 2.3). Tidak ada di skala? Pilih yang terdekat, jangan bikin nilai baru.
5. Ulangi nilai yang sama untuk hubungan yang sama di seluruh produk.
```

Heuristik kepadatan:
- **Dashboard / data padat / tool internal:** geser semua tingkat satu langkah lebih kecil.
- **Landing page / marketing / premium:** geser satu–dua langkah lebih besar; ruang kosong = kesan mewah & fokus.
- **Responsif:** jarak *antar section* dan *margin container* yang membesar di layar lebar; spacing *di dalam komponen* biasanya tetap.

---

## 7. Hubungan dengan Tipografi

- **Line-height juga kelipatan 4:** 14/20, 16/24, 18/28, 20/28, 24/32, 32/40, 48/56. Ini menjaga ritme vertikal (baseline rhythm).
- Jarak antar paragraf ≈ 0.75–1× line-height (16px teks → 16–24px antar paragraf).
- Heading lebih dekat ke konten *di bawahnya* daripada ke konten *di atasnya* (mis. 32 di atas, 12–16 di bawah) — heading milik konten yang ia beri judul.
- Panjang baris teks 45–75 karakter; spacing horizontal yang lapang tak berguna jika baris terlalu panjang.

---

## 8. Anti-Pattern (tanda spacing salah)

- **Nilai acak** (13px, 15px, 17px, 22px, 30px) di codebase/Figma.
- **Jarak seragam di mana-mana** — semuanya 16px → tidak ada hierarki, semua terasa sama penting.
- **Label mengambang** — jarak label→input sama dengan jarak ke field sebelumnya.
- **Padding > margin** — isi kartu longgar, tapi kartu saling menempel → batas kelompok kabur.
- **Margin container tidak konsisten** antar section → tepi kiri zig-zag.
- **Komponen membawa margin luar** sehingga rusak saat dipindah konteks.
- **Tombol sesak** — padding vertikal = horizontal, atau tinggi < 44px.
- **Mengandalkan garis/border untuk memisahkan** padahal spacing yang benar sudah cukup (border berlebih = visual noise).
- **Off-grid karena border/line-height** — elemen 41px karena border 1px di luar box.

---

## 9. Checklist Audit (untuk review desain atau kode)

- [ ] Semua padding/margin/gap adalah token skala (kelipatan 4; 2/1px hanya untuk kasus sadar).
- [ ] Tiga tingkat hierarki terlihat jelas: dalam item < antar item < antar section.
- [ ] Rasio antar tingkat ≈ 1.5–2×.
- [ ] Label lebih dekat ke inputnya daripada ke field lain; heading lebih dekat ke konten di bawahnya.
- [ ] Margin/padding container identik di semua section halaman.
- [ ] Button: padding horizontal ≥ vertikal; tinggi ≥ 44px; jarak antar tombol 8–16.
- [ ] Card: padding dalam konsisten; jarak antar blok (media/teks/aksi) > jarak dalam blok teks.
- [ ] Line-height kelipatan 4.
- [ ] Spacing dikelola parent (`gap`, `space-y`), bukan margin liar di anak.
- [ ] Hubungan yang sama memakai nilai yang sama di seluruh produk.

---

## 10. Cara Saya (Claude) Menerapkan Skill Ini

Saat **membangun UI**:
1. Definisikan/pakai token spacing dulu (Tailwind default sudah 4px-based — jangan pakai nilai arbitrer seperti `mt-[13px]`).
2. Untuk tiap blok, tanya "milik siapa?" lalu terapkan Algoritma Bab 6.
3. Gunakan `flex`/`grid` + `gap` untuk jarak antar anak; komponen tanpa margin luar.
4. Samakan container padding di seluruh section (satu utilitas/kelas bersama).

Saat **mereview UI**:
1. Ukur jarak aktual (DevTools: computed padding/margin/gap) dan tandai nilai off-grid.
2. Petakan tingkat hierarki; laporkan pelanggaran "dalam ≤ luar".
3. Berikan perbaikan konkret dalam bentuk token: "ubah `mb-[18px]` → `mb-4` (16) karena…"

Contoh Tailwind — card mengikuti pola gambar 4.6:

```tsx
<article className="rounded-2xl bg-white p-2">            {/* 8px inset gambar */}
  <img className="rounded-lg" src={src} alt="" />          {/* radius 16 − 8 = 8 */}
  <div className="px-4 pt-6 pb-6">                          {/* teks inset 8+16=24, 24 dari gambar */}
    <h3 className="text-lg/7 font-semibold">Headline</h3>
    <p className="mt-4 text-base/6 text-slate-600">…</p>  {/* 16 headline→deskripsi */}
    <button className="mt-6 rounded-lg px-6 py-3">See more</button> {/* 24 deskripsi→aksi */}
  </div>
</article>
```

Contoh form — label rapat ke input, field saling renggang:

```tsx
<form className="flex flex-col gap-6">                     {/* 24 antar field */}
  <label className="flex flex-col gap-2">                   {/* 8 label→input */}
    <span className="text-sm/5">Username</span>
    <input className="h-12 rounded-lg px-4" />              {/* 16 padding dalam, tinggi 48 */}
  </label>
  <div className="flex flex-col gap-2">
    <label className="flex flex-col gap-2">
      <span className="text-sm/5">Password</span>
      <input type="password" className="h-12 rounded-lg px-4" />
    </label>
    <a className="text-sm/5 underline">Forgot?</a>          {/* milik field password */}
  </div>
  <button className="mt-4 h-12 rounded-full">Sign in</button> {/* 24+16 = 40 sebelum aksi */}
</form>
```

---

## 11. Uji Diri (active recall)

1. Kenapa 4px lebih aman daripada 5px pada layar @1.5x?
2. Pada layar "Meeting details", tiga nilai mana yang off-grid, dan Anda ganti jadi berapa?
3. Label input berjarak 16px ke input dan 16px ke field sebelumnya. Apa masalahnya, dan bagaimana memperbaikinya?
4. Kartu ber-radius 24 dengan padding 12. Berapa radius gambar di dalamnya?
5. Kenapa komponen button sebaiknya tidak memiliki `margin` sendiri?
6. Halaman dashboard terasa sesak; landing page terasa kosong. Bagaimana Anda menggeser skala untuk masing-masing tanpa melanggar grid?

<details><summary>Kunci jawaban</summary>

1. 5 × 1.5 = 7.5px (setengah piksel → blur); 4 × 1.5 = 6px (utuh).
2. 6 → 4 atau 8; 18 → 16 atau 20; 33 → 32.
3. Jarak sama → label ambigu milik field mana. Rapatkan label→input (8), renggangkan antar field (24).
4. 24 − 12 = 12.
5. Jarak adalah keputusan konteks/parent; margin bawaan membuat komponen rusak saat dipakai di tempat lain. Gunakan `gap` di parent.
6. Dashboard: turunkan tiap tingkat satu langkah skala (mis. 32/16/8 → 24/12/4). Landing: naikkan (32/16/8 → 64/24/12). Tetap memakai token skala dan menjaga rasio antar tingkat.
</details>
