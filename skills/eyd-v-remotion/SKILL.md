---
name: eyd-v-remotion
description: |
  Penyelaras ejaan, tata bahasa EYD V, dan anti-AI slop yang terhubung langsung (streaming & pipeline) dengan proyek video Remotion (remotion-best-practices, remotion-captions, remotion-markup, remotion-elements, remotion-lyric-code). Gunakan untuk memvalidasi takarir (@remotion/captions JSON, .srt, .vtt), teks layar, lower third, hook, dan narasi video berbahasa Indonesia.
---

# EYD V untuk Remotion: Penyelarasan Teks & Takarir Real-Time

Skill ini berjalan berdampingan dengan skill Remotion (`remotion-best-practices`, `remotion-captions`, `remotion-markup`, `remotion-lyric-code`) agar setiap teks, takarir (*captions*), judul, *lower third*, dan narasi video berbahasa Indonesia tertib menurut **EYD V**, alami (bebas AI slop), dan selaras etika pemasaran.

## 1. Integrasi Langsung (Stream, CLI, SDK, MCP, REST)

Pilih jalur paling langsung sesuai cara kerja proyek Remotion Anda:

### A. Aliran Langsung (Streaming CLI)
Gunakan `eyd-v stream` (atau `node bin/cli.js stream`) untuk menyaring teks atau aliran objek takarir secara *real-time* lewat `stdin` $\rightarrow$ `stdout` tanpa menunggu seluruh berkas selesai dibuat:

```bash
# 1. Stream teks biasa (baris per baris langsung diperbaiki sesuai EYD V)
cat naskah-narasi.txt | eyd-v stream --format=text --mode=marketing --fix

# 2. Stream NDJSON hasil transkripsi / token @remotion/captions
cat captions.ndjson | eyd-v stream --format=captions --fix

# 3. Stream laporan pemeriksaan NDJSON (valid, errorCount, errors, correctedText)
cat naskah-narasi.txt | eyd-v stream --mode=ux
```

### B. Pemeriksaan & Perbaikan Takarir `@remotion/captions` (`Caption[]` JSON)
Gunakan perintah `remotion` untuk memeriksa berkas JSON `Caption[]` (`{ text, startMs, endMs, timestampMs, confidence, pageBreakAfter }`) atau `.srt`/`.vtt` sambil mempertahankan stempel waktu dan spasi awal token (`" kata"`):

```bash
# Periksa takarir Remotion (mendeteksi kesalahan per token sekaligus lintas-token)
eyd-v remotion public/captions.json

# Perbaiki otomatis in-place (cadangan .bak dibuat otomatis)
eyd-v remotion public/captions.json --fix

# Untuk berkas .srt atau .vtt
eyd-v check public/subtitles.srt --fix
```

### C. Integrasi Langsung di Skrip Node.js / TypeScript Remotion
Impor langsung `lintRemotionCaptions` atau `createEydStream` pada skrip pra-render, *calculateMetadata*, atau *pipeline* pembuatan takarir Remotion:

```ts
import { lintRemotionCaptions, createEydStream, checkEyd } from 'eyd-v';
import type { Caption } from '@remotion/captions';

// 1. Validasi & koreksi larik Caption[] sebelum merender komposisi
const hasil = lintRemotionCaptions(captions as Caption[], { mode: 'marketing' });
const captionsBersih = hasil.captions;
// Periksa juga hasil.transcriptErrors untuk kesalahan lintas-token (mis. "pasca" + " sarjana")

// 2. Koreksi judul/overlay TSX sebelum dipakai sebagai inputProps
const judul = checkEyd(rawTitle, { mode: 'marketing' }).correctedText;

// 3. Pipa streaming Node.js (Readable -> createEydStream -> Writable)
process.stdin.pipe(createEydStream({ format: 'captions', fix: true })).pipe(process.stdout);
```

### D. Melalui MCP Server & REST API
- **MCP Tool:** Panggil `check_remotion_captions` dengan `{ captions, domain }` (atau `check_spelling` untuk string overlay tunggal).
- **REST API:** `POST /api/remotion/captions` dengan body `{ "captions": [...], "mode": "general" }`.

---

## 2. Kaidah EYD V Khusus Teks Video & Takarir Remotion

1. **Jaga Spasi Token & Stempel Waktu `@remotion/captions`:**
   - Pada token kata per kata (seperti keluaran Whisper), spasi pemisah berada di awal token (`" di"`, `" mana"`). **Jangan pernah memangkas spasi awal/akhir token** secara manual karena kata akan menempel saat dirender oleh `createTikTokStyleCaptions()`.
   - `lintRemotionCaptions` dan `eyd-v remotion` menjaga spasi token serta semua nilai `startMs`, `endMs`, `timestampMs`, `confidence`, dan `pageBreakAfter`.
   - Selalu cek `transcriptErrors` untuk pola yang terbelah di dua token (misalnya `"pasca"` + `" sarjana"` $\rightarrow$ `"pascasarjana"`, atau `", karena"` $\rightarrow$ `" karena"`).
2. **Keterbacaan Layar (16:9 vs 9:16):**
   - **9:16 (Reels, TikTok, Shorts):** jaga takarir maksimal ±24–32 karakter per baris dan maksimal 2 baris tampil bersamaan agar tidak tertutup antarmuka aplikasi.
   - **16:9 (YouTube, presentasi, demo produk):** maksimal ±42 karakter per baris; hindari menumpuk lebih dari 2 kalimat pada satu *title card*.
3. **Format Angka, Harga, & Satuan di Layar:**
   - Harga rupiah tanpa spasi dan tanpa titik setelah `Rp`: `Rp25.000`, `Rp150 ribu` (bukan `Rp. 25.000,-`).
   - Satuan berspasi: `60 fps`, `1080 px`, `250 ml`, `2 jam` (bukan `60fps`).
   - Rentang tahun/angka memakai tanda pisah tanpa spasi atau kata `sampai`: `2020—2026` atau `2020–2026` di UI sempit.
4. **Sapaan Konsisten & Anti-AI Slop:**
   - Pilih satu sapaan (*kamu* untuk video sosial kasual, *Anda* untuk video korporat/B2B/edukasi resmi) dan jaga konsistensinya dari *hook* hingga *CTA end-card*.
   - Terapkan [eyd-v-humanizer](../eyd-v-humanizer/SKILL.md) dan [eyd-v-marketing](../eyd-v-marketing/SKILL.md) untuk menghapus pembuka klise (*"Di era modern ini..."*) dan jembatan solusi robotik (*"Kini hadir..."*).
5. **Batas Penyuntingan Kode Remotion:**
   - Sunting **hanya string teks manusia** (judul, subjudul, takarir, narasi, label tombol, `defaultProps` teks).
   - Biarkan ekspresi `useCurrentFrame()`, `interpolate()`, `spring()`, prop waktu (`from`, `durationInFrames`, `trimBefore`), path `staticFile()`, dan potongan kode pemrograman (seperti pada `remotion-lyric-code`) tetap utuh.

<!-- eyd-v:docs-navigation -->
## Dokumentasi terkait

[Panduan Video & Remotion](../../docs/profesional/08-penulisan-video-dan-remotion.md) · [Humanizer Bahasa Indonesia](../eyd-v-humanizer/SKILL.md) · [Copywriting & Pemasaran](../eyd-v-marketing/SKILL.md) · [Panduan proyek](../../README.md).
<!-- /eyd-v:docs-navigation -->
