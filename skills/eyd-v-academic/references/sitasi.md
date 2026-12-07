# Sitasi APA 7, IEEE, dan Anatomi Naskah

Ikuti gaya yang diminta pengguna atau pedoman tujuan. Jika belum ditentukan, tanyakan ketika pilihan itu memengaruhi hasil; jangan mengonversi semua sitasi saat hanya diminta memperbaiki ejaan.

## 1. Anatomi artikel jurnal (IMRaD Indonesia)

Struktur artikel jurnal empiris lazim mengikuti **Judul $\rightarrow$ Abstrak $\rightarrow$ Kata kunci $\rightarrow$ Pendahuluan $\rightarrow$ Metode $\rightarrow$ Hasil $\rightarrow$ Pembahasan $\rightarrow$ Kesimpulan $\rightarrow$ Daftar Pustaka** (jurnal humaniora/konseptual dapat memakai struktur non-IMRaD sesuai gaya selingkung):

| Bagian | Cakupan wajib | Kesalahan tersering |
|---|---|---|
| **Judul** | Fokus/variabel + konteks (±12–15 kata, tanpa singkatan tak umum) | Terlalu umum atau bergaya slogan promosi |
| **Abstrak** | ±150–250 kata, satu paragraf: latar $\rightarrow$ tujuan $\rightarrow$ metode $\rightarrow$ hasil berangka $\rightarrow$ simpulan | Tanpa angka hasil atau memuat sitasi |
| **Kata kunci** | 3–5 istilah spesifik topik | Kata terlalu umum (*"penelitian"*, *"analisis"*) |
| **Pendahuluan** | Fenomena berdata $\rightarrow$ riset terdahulu $\rightarrow$ kesenjangan $\rightarrow$ tujuan | Pembuka *"era globalisasi"* atau tinjauan pustaka berbentuk daftar |
| **Metode** | Desain, populasi/sampel + teknik, instrumen, prosedur, teknik analisis | Terlalu ringkas untuk direplikasi |
| **Hasil** | Temuan dan tabel/gambar tanpa penafsiran | Mengulang semua angka tabel di paragraf |
| **Pembahasan** | Makna temuan, dialog dengan riset terdahulu (sepakat/bertentangan + sebab), keterbatasan | Sekadar mengulang bagian Hasil |
| **Kesimpulan** | Jawaban rumusan masalah, implikasi, dan saran spesifik | Merangkum ulang tiap bab atau saran generik |
| **Daftar pustaka** | Konsisten satu gaya dan cocok 1:1 dengan sitasi teks | Sumber tak tersitasi masuk daftar, atau gaya campur |

**Tinjauan pustaka adalah sintesis, bukan daftar.** Kelompokkan studi berdasarkan pola temuan, metode, atau konteks, bukan merangkai *"Menurut A (2020)... Menurut B (2021)..."* satu per satu.

## 2. Protokol verifikasi sitasi (anti-halusinasi)

1. **Hanya dua sumber sah:** bahan yang diberikan pengguna atau sumber yang benar-benar dibuka dan diperiksa langsung pada sesi tersebut. Jangan pernah menyusun daftar pustaka atau melengkapi halaman/tahun/DOI dari ingatan model.
2. **Tandai kekurangan secara jujur:** bila klaim membutuhkan rujukan yang belum tersedia, tulis `[PERLU RUJUKAN: klaim; arah pencarian]`.
3. **Verifikasi 6 unsur entri:** penulis, tahun, judul, jurnal/penerbit, volume/halaman, dan tautan/DOI aktif (jangan menilai keabsahan DOI dari polanya saja).
4. **Kutip sumber primer yang dibaca:** jangan mengutip dari abstrak seolah membaca artikel penuh. Jika terpaksa merujuk kutipan sekunder, nyatakan eksplisit (misal `A, 2019, dalam B, 2023`).
5. **Kesesuaian 1:1:** setiap entri yang disitasi dalam teks harus hadir di daftar pustaka, dan setiap entri daftar pustaka harus disitasi dalam teks.

## 3. APA 7

Cocokkan penulis dan tahun antara teks dan daftar pustaka. Bentuk umum: `Sari (2024)` dan `(Sari, 2024)`. Untuk dua penulis, APA memakai `&` pada bentuk parentetik dan `and` pada naratif; penggunaan “dan” dalam naskah Indonesia mengikuti pedoman tujuan. Untuk tiga penulis atau lebih, gunakan nama pertama dan `et al.` (atau `dkk.` bila pedoman jurnal Indonesia mewajibkannya) secara konsisten. Pertahankan akhiran tahun seperti `2024a` dan `2024b` untuk membedakan karya. Perhatikan pula kapitalisasi judul artikel di daftar pustaka APA (hanya huruf awal judul/subjudul dan nama diri, berbeda dengan judul naskah EYD V).

Rujukan resmi: [APA author–date citation system](https://apastyle.apa.org/style-grammar-guidelines/citations/basic-principles/author-date).

## 4. IEEE

Gunakan nomor rujukan dalam kurung siku dan nomor yang konsisten untuk sumber yang sama. Bentuk yang dapat dicocokkan command: `[1]`, `[1, 3]`, `[1–3]`, dan `[1]–[3]`. Nomor mengacu pada entri `[1] …` pada daftar pustaka.

Rujukan resmi: [IEEE Author Center](https://journals.ieeeauthorcenter.ieee.org/create-your-ieee-journal-article/create-the-text-of-your-article/).

## 5. Bagian pendukung naskah

- **Pendanaan / ucapan terima kasih:** cantumkan sumber hibah dan nomor kontrak jika ada.
- **Persetujuan etik:** penelitian dengan subjek manusia mencantumkan persetujuan komite etik dan *informed consent*.
- **Keterbukaan pemakaian AI:** ikuti kebijakan jurnal atau kampus tujuan (umumnya AI tidak dicantumkan sebagai penulis dan pemakaiannya dinyatakan di bagian metode atau ucapan terima kasih).

## 6. Batas command lokal

`node bin/cli.js academic naskah.md --citation-style=apa --json` (atau `eyd-v academic ...` bila terpasang global) dengan `--citation-style=apa` atau `--citation-style=ieee` memeriksa konsistensi pengenal, bukan seluruh format APA/IEEE. Letakkan daftar pustaka di akhir dengan judul `Daftar Pustaka` atau `References`.

APA yang didukung mencakup nama penulis, dua penulis, `et al.`, beberapa sumber dipisahkan titik koma, beberapa tahun untuk penulis sama, serta akhiran tahun. Entri memakai bentuk `Sari, A. (2024). Judul.`. Nama organisasi penuh dapat dicocokkan; alias organisasi, penulis tanpa nama, tanggal `n.d.`, dan disambiguasi inisial memerlukan tinjauan manual. Temuan format tidak dikenali harus ditangani sebelum menganggap daftar sitasi lengkap.

Kecocokan DOI atau keberadaan entri tidak membuktikan dukungan sumber terhadap klaim. Jangan menciptakan penulis, tahun, judul, halaman, atau DOI yang belum tersedia.

<!-- eyd-v:docs-navigation -->
## Dokumentasi terkait

[Skill Akademik](../SKILL.md) · [Bahasa Akademik](bahasa-akademik.md) · [Panduan proyek](../../../README.md) · [Catatan perubahan](../../../CHANGELOG.md) · [Riset dan penulisan akademik](../../../docs/profesional/04-karya-ilmiah-dan-akademik.md).
<!-- /eyd-v:docs-navigation -->
