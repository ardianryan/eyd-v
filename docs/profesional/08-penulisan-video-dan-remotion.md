# Panduan Penulisan Teks Video & Integrasi Remotion (EYD V)

Panduan ini menghubungkan kaidah EYD Edisi Kelima, penulisan alami bebas AI slop, dan etika pemasaran langsung ke alur kerja video **Remotion** (`remotion-best-practices`, `remotion-captions`, `remotion-markup`). Gunakan sub-skill [`skills/eyd-v-remotion/SKILL.md`](../../skills/eyd-v-remotion/SKILL.md) saat membangun atau menyunting komposisi video berbahasa Indonesia.

---

## 1. Jalur Streaming & Pemeriksaan Langsung

Proyek Remotion dapat menyaring teks maupun data takarir (`@remotion/captions`) secara langsung tanpa mengubah stempel waktu (`startMs`, `endMs`):

```bash
# Streaming teks narasi atau skrip baris demi baris
cat narasi.txt | node bin/cli.js stream --format=text --mode=marketing --fix

# Streaming NDJSON objek @remotion/captions
cat captions.ndjson | node bin/cli.js stream --format=captions --fix

# Pemeriksaan dan perbaikan berkas JSON @remotion/captions
node bin/cli.js remotion public/captions.json --fix
```

*(Ganti `node bin/cli.js` dengan `eyd-v` jika sudah dipasang secara global lewat Git.)*

---

## 2. Daftar Periksa Bahasa untuk Komposisi Video

1. **Takarir (`Caption[]`, `.srt`, `.vtt`):**
   - Spasi pemisah token (`" di"`, `" rumah"`) wajib dipertahankan.
   - Cek temuan lintas-token (`transcriptErrors`) untuk kasus seperti `"pasca"` + `" sarjana"` atau koma sebelum konjungsi subordinatif (*karena, sehingga, bahwa*).
2. **Tipografi Layar (*Title Card* & *Lower Third*):**
   - Harga: `Rp25.000` (bukan `Rp. 25.000,-`).
   - Satuan: `60 fps`, `4K`, `500 ml` (berspasi).
   - Batasi teks layar agar terbaca dalam 2–3 detik (ideal 24–32 karakter/baris pada rasio 9:16 dan ≤42 karakter/baris pada 16:9).
3. **Hook & CTA Bebas Slop:**
   - Buka 3 detik pertama langsung dari masalah nyata atau fakta spesifik, bukan *"Di era digital ini..."* atau *"Kini hadir..."*.
   - Gunakan tepat satu sapaan (*Anda* atau *kamu*) dan satu CTA di *end-card*.
4. **Keamanan Kode Remotion:**
   - Jangan menyentuh prop *timing* (`from`, `durationInFrames`, `trimBefore`), kalkulasi `fps`, `interpolate()`, `staticFile()`, atau kode sumber pada video *coding*.

<!-- eyd-v:docs-navigation -->
## Dokumentasi terkait

[Skill Remotion EYD V](../../skills/eyd-v-remotion/SKILL.md) · [Panduan proyek](../../README.md) · [Catatan perubahan](../../CHANGELOG.md).
<!-- /eyd-v:docs-navigation -->
