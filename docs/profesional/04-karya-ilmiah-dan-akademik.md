# Karya ilmiah dan riset berbasis bukti

EYD V menjadi dasar ejaan, sedangkan KBBI dan PASTI Badan Bahasa menjadi rujukan kosakata serta padanan istilah. Ketentuan struktur, persona, dan sitasi mengikuti pedoman kampus atau jurnal. Gunakan sub-skill [akademik](../../skills/eyd-v-academic/SKILL.md) untuk alur riset dan penyusunan naskah (diperkaya dengan kaidah penyuntingan penelitian dari [alvinindra/bahasa-skills](https://github.com/alvinindra/bahasa-skills), MIT).

## Bahasa, kalimat efektif, dan integritas

1. **Prioritas penyuntingan (struktur $\rightarrow$ ejaan $\rightarrow$ diksi):** pastikan subjek-predikat jelas (hindari subjek berkata depan seperti *"Dalam penelitian ini menunjukkan..."*), pecah kalimat beranak-cucu (>25 kata), jaga keparalelan bentuk kata, dan pangkas pleonasme (*adalah merupakan*, *disebabkan karena*, *agar supaya*).
2. **Konsistensi istilah & persona:** satu konsep memakai satu istilah yang konsisten di seluruh naskah (*partisipan* atau *responden*). “Saya” dan “kami” tidak otomatis salah jika pedoman tujuan mengizinkannya; bila dilarang, gunakan kalimat pasif dan subjek *"penelitian ini"*.
3. **Parafrase non-kosmetik & sintesis literatur:** pahami sumber, tutup naskah aslinya, tulis ulang dengan struktur kalimat sendiri lalu pasang sitasi; susun tinjauan pustaka sebagai sintesis temuan, bukan daftar ringkasan sumber satu per satu.
4. **IMRaD & bagian pendukung:** IMRaD (Judul $\rightarrow$ Abstrak 150–250 kata 5 unsur $\rightarrow$ Kata kunci 3–5 $\rightarrow$ Pendahuluan $\rightarrow$ Metode $\rightarrow$ Hasil $\rightarrow$ Pembahasan $\rightarrow$ Kesimpulan $\rightarrow$ Daftar Pustaka) lazim untuk laporan empiris, tetapi bukan struktur wajib semua karya ilmiah. Cantumkan pendanaan, persetujuan etik, dan keterbukaan pemakaian AI sesuai ketentuan jurnal.
5. **Integritas bukti & klaim:** pertahankan angka, satuan, nilai *p*, hasil, arah hubungan, kutipan, dan identitas sumber. Jangan mengarang rujukan dari ingatan atau memoles *"penurunan skor AI"* dengan mengacak sinonim. Gunakan `[PERLU DATA: …]`, `[PERLU RUJUKAN: …]`, atau `[PERLU VERIFIKASI: …]` jika bahan belum cukup.

Rincian lengkap tersedia di [bahasa akademik](../../skills/eyd-v-academic/references/bahasa-akademik.md) dan [sitasi & anatomi naskah](../../skills/eyd-v-academic/references/sitasi.md).

## Pemeriksaan lokal

```sh
node bin/cli.js academic naskah.md --citation-style=apa
node bin/cli.js academic naskah.md --citation-style=ieee --json
node bin/cli.js check naskah.md --mode=academic --fix
```

*(Jika sudah memasang `eyd-v` secara global lewat Git, ganti `node bin/cli.js` dengan `eyd-v`.)*

Command `academic` tidak menulis ulang berkas. Pencocokan sitasi memerlukan gaya eksplisit. Daftar pustaka ditempatkan di akhir naskah dengan judul `Daftar Pustaka` atau `References`. Command `check` dalam mode akademik melindungi kutipan, kode, angka, URL, DOI, sitasi umum, dan daftar pustaka dari koreksi.

Laporan memisahkan kesalahan EYD, saran gaya, bahan belum lengkap, dan masalah sitasi. Status sitasi `checked` berarti pemrosesan bentuk yang dikenali selesai, bukan seluruh sitasi benar; periksa temuannya. Status `partial` berarti ada format yang tidak dikenali atau bagian daftar pustaka belum ditemukan. Tanpa gaya, status `not-requested`.

Belum ada verifikasi publikasi daring, pembacaan PDF/DOCX, penilaian kebenaran ilmiah, atau audit otomatis dukungan sumber terhadap klaim. Format APA/IEEE yang didukung dan rujukan resmi dijelaskan dalam [panduan sitasi](../../skills/eyd-v-academic/references/sitasi.md).

<!-- eyd-v:docs-navigation -->
## Dokumentasi terkait

[Skill Akademik](../../skills/eyd-v-academic/SKILL.md) · [Panduan proyek](../../README.md) · [Catatan perubahan](../../CHANGELOG.md).
<!-- /eyd-v:docs-navigation -->
