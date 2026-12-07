<p align="center">
  <img src="assets/banner.png" alt="EYD V Banner" width="100%">
</p>

<p align="center">
  <img src="assets/logo.png" width="140" alt="Logo Tut Wuri Handayani Kemendikdasmen RI">
</p>

<h1 align="center">EJAAN BAHASA INDONESIA YANG DISEMPURNAKAN (EYD V)</h1>

<p align="center">
  <strong>Universal AI Agent Skill, Domain-Specific Writing Engine, Dataset Terstruktur & Linter Ekosistem Berbasis EYD Edisi Kelima</strong>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/eyd-v"><img src="https://img.shields.io/npm/v/eyd-v?style=flat-square&logo=npm" alt="npm version"></a>
  <a href="https://ejaan.kemendikdasmen.go.id/"><img src="https://img.shields.io/badge/Pedoman-EYD%20Edisi%20V-28a745.svg?style=flat-square&logo=readme" alt="EYD V"></a>
  <a href="https://ejaan.kemendikdasmen.go.id/"><img src="https://img.shields.io/badge/Kemendikdasmen-RI-0099ff.svg?style=flat-square" alt="Kemendikdasmen RI"></a>
  <a href="https://modelcontextprotocol.io/"><img src="https://img.shields.io/badge/MCP-Compatible-8a2be2.svg?style=flat-square" alt="MCP Ready"></a>
  <img src="https://github.com/ardianryan/eyd-v/actions/workflows/ci.yml/badge.svg" alt="CI dan pengujian">
  <a href="https://donate.ppti.me/"><img src="https://img.shields.io/badge/Dukung%20Kami-donate.ppti.me-ff4081.svg?style=flat-square&logo=heart" alt="Donasi"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-orange.svg?style=flat-square" alt="License: MIT"></a>
  <img src="https://img.shields.io/badge/AI%20Agents-Universal-success.svg?style=flat-square&logo=openai" alt="AI Agents Universal">
</p>

---

## 📢 Pernyataan Keterbukaan Informasi & Penafian (Disclaimer)

> [!NOTE]
> **Status Repositori**:
> Repositori ini merupakan **proyek independen komunitas sumber terbuka (open source) dan BUKAN repositori resmi** yang dikelola langsung oleh Badan Pengembangan dan Pembinaan Bahasa maupun Kementerian Pendidikan Dasar dan Menengah Republik Indonesia (Kemendikdasmen RI).
>
> **Sumber Data & Keterbukaan Informasi**:
> Seluruh kaidah kebahasaan, teks pasal, butir aturan, serta contoh kalimat yang ada di repositori ini disarikan langsung dari sumber publik resmi pemerintah:
> 1. Laman Resmi Pedoman Ejaan Bahasa Indonesia: [https://ejaan.kemendikdasmen.go.id/](https://ejaan.kemendikdasmen.go.id/)
> 2. Keputusan Kepala Badan Pengembangan dan Pembinaan Bahasa Kemendikbudristek RI Nomor **0424/I/BS.00.01/2022** tentang *Pedoman Umum Ejaan Bahasa Indonesia yang Disempurnakan (EYD Edisi Kelima)*.
> 3. Kamus Besar Bahasa Indonesia (KBBI VI Daring) untuk rujukan kosakata dan leksikon baku.
>
> **Tujuan Proyek**:
> Repositori ini dikembangkan untuk kepentingan **edukasi, keterbukaan informasi publik, standardisasi kecerdasan buatan (AI Agents), dan kemudahan akses masyarakat** terhadap pedoman berbahasa Indonesia yang baik dan benar. Logo *Tut Wuri Handayani* disertakan sebagai bentuk atribusi identitas sumber pedoman pendidikan Republik Indonesia.

---

## 📑 Daftar Isi

- [📢 Pernyataan Keterbukaan Informasi & Penafian](#-pernyataan-keterbukaan-informasi--penafian-disclaimer)
- [🌟 Keunggulan Utama](#-keunggulan-utama)
- [🎯 Domain Penulisan Profesional & Sub-Skill](#-domain-penulisan-profesional--sub-skill)
- [📖 Glosarium Istilah Teknologi, AI & Komputasi Awan](#-glosarium-istilah-teknologi-ai--komputasi-awan)
- [Instalasi & Penggunaan Berbasis Git](#instalasi--penggunaan-berbasis-git)
  - [1. Memeriksa Teks atau Berkas Dokumen (Linter)](#1-memeriksa-teks-atau-berkas-dokumen-linter)
  - [2. Cek Cepat Kata Baku & Padanan Istilah](#2-cek-cepat-kata-baku--padanan-istilah)
  - [3. Mode Pemantau Berkas Otomatis (Watch Mode)](#3-mode-pemantau-berkas-otomatis-watch-mode)
  - [4. Pemasang Git Pre-Commit Hook Otomatis](#4-pemasang-git-pre-commit-hook-otomatis)
  - [5. Server REST API Bawaan](#5-server-rest-api-bawaan)
  - [6. Mode Playground Interaktif di Terminal (REPL)](#6-mode-playground-interaktif-di-terminal-repl)
  - [7. Salin System Prompt Otomatis ke Clipboard](#7-salin-system-prompt-otomatis-ke-clipboard)
  - [8. Memasang Aturan ke AI IDE & Coding Agents](#8-memasang-aturan-ke-ai-ide--coding-agents)
  - [9. Mencari Kaidah & Pasal Resmi](#9-mencari-kaidah--pasal-resmi)
  - [10. Menjalankan MCP Server (Model Context Protocol)](#10-menjalankan-mcp-server-model-context-protocol)
- [☁️ Deployment Enterprise, Kontainer & Cloud Native](#️-deployment-enterprise-kontainer--cloud-native)
  - [1. Docker & Docker Compose](#1-docker--docker-compose)
  - [2. Cloudflare Workers](#2-cloudflare-workers)
  - [3. GitHub Composite Action (CI/CD)](#3-github-composite-action-cicd)
  - [4. Konfigurasi Proyek (.eydvrc.json)](#4-konfigurasi-proyek-eydvrcon)
- [🌐 Progressive Web App (PWA) & Web Playground](#-progressive-web-app-pwa--web-playground)
- [💻 Penggunaan Programmatic (Node.js & TypeScript SDK)](#-penggunaan-programmatic-nodejs--typescript-sdk)
- [🧠 AI Learning, Fine-Tuning & RAG Hub](#-ai-learning-fine-tuning--rag-hub)
- [🏅 Lencana Kepatuhan EYD V (Compliance Badge)](#-lencana-kepatuhan-eyd-v-compliance-badge)
- [📂 Struktur Repositori & Pengetahuan](#-struktur-repositori--pengetahuan)
- [🧪 Evaluasi & Pengujian](#-evaluasi--pengujian)
- [💖 Dukungan & Donasi](#-dukungan--donasi)
- [🤝 Komunitas, Kontribusi & Tata Kelola](#-komunitas-kontribusi--tata-kelola)
- [📄 Lisensi & Hak Cipta](#-lisensi--hak-cipta)
- [Riset dan penulisan akademik](#riset-dan-penulisan-akademik)

---

## 🌟 Keunggulan Utama

* 🏛️ **100% Selaras Pedoman Resmi**: Mencakup 38 menu tampilan dan 4 Bab utama EYD V (Penggunaan Huruf, Penulisan Kata, Penggunaan Tanda Baca, Penulisan Unsur Serapan), SK Penetapan resmi, serta Kata Pengantar Kepala Badan Bahasa.
* 🎯 **6 Domain Penulisan Profesional**: Modul khusus untuk UX Writing produk digital, Copywriting/Pemasaran (EPI), Penulisan SEO Organik, Karya Ilmiah/Akademik, Hukum & Regulasi, serta Bisnis & Finansial.
* 📖 **Glosarium Istilah Teknologi, AI, Hukum, & Finansial (200+ Entri)**: Padanan baku resmi istilah komputasi awan, AI, perundang-undangan, dan pasar modal beserta contoh kalimat.
* 🎬 **Dukungan Berkas Subtitle (.srt & .vtt)**: Pemeriksaan dialog video/film tanpa merusak struktur nomor dan stempel waktu (*timestamp*), serta pemulihan *in-place* dengan `--fix`.
* 💻 **Ekstensi Resmi VS Code & Cursor IDE**: Diagnostik *real-time* garis bawah bergelombang dan *Quick Fix* satu klik langsung di editor kode.
* 🤖 **Universal Agent Skill (`SKILL.md`) & Sub-Skills**: Siap dipasang ke Google Antigravity, Claude Code, Cursor IDE, Windsurf, Copilot, Cline, dan agen AI lainnya.
* ⚡ **Model Context Protocol (MCP Server)**: Dilengkapi server MCP bawaan (`eyd-v mcp`) dengan tool `check_spelling`, `search_eyd`, `get_rule`, `lookup_word`, `lookup_tech_term`, dan `review_academic`.
* **Server REST API & Cloud Native**: REST API mandiri tanpa dependensi luar (`eyd-v serve`), Dockerfile multi-stage, docker-compose, Cloudflare Workers endpoint, dan GitHub Actions runner.
* 📊 **Indeks Keterbacaan & DevEx**: Fitur skor kemudahan membaca (`--score`), linting git staged (`--staged`), format SARIF & GitHub PR Review, pemantau berkas (`watch`), dan pre-commit hook (`hook`).
* ✍️ **Panduan Penulisan Alami & Anti-Slop AI**: Mengeliminasi klise robotik (*"di era modern ini"*, *"sangat krusial"*, *"menyelami"*) serta koma subordinatif liar sebelum kata *karena/sehingga*.
* 🧠 **AI Fine-Tuning & Alignment Ready**: Dilengkapi dataset SFT (ChatML, Alpaca), DPO (Direct Preference Optimization), UX microcopy, marketing copy, dan evaluasi penulisan ilmiah.

---

## 🎯 Domain Penulisan Profesional & Sub-Skill

Modul penulisan domain khusus yang dapat diaktifkan melalui opsi CLI `--mode=<domain>` atau dipasang sebagai sub-skill independen:

| Domain | Sub-Skill | Panduan Detail | Fokus Utama |
|:---|:---|:---|:---|
| **UX Writing** | [`skills/eyd-v-ux/`](skills/eyd-v-ux/) | [`docs/profesional/01-ux-writing-dan-produk.md`](docs/profesional/01-ux-writing-dan-produk.md) | Mikro-kopi ringkas, pesan galat solutif, CTA jelas, konsistensi sapaan (*Anda* vs *kamu*). |
| **Pemasaran** | [`skills/eyd-v-marketing/`](skills/eyd-v-marketing/) | [`docs/profesional/02-copywriting-dan-pemasaran.md`](docs/profesional/02-copywriting-dan-pemasaran.md) | Etika Pariwara Indonesia (EPI), pencegahan klaim superlatif berlebihan, formula AIDA/PAS. |
| **SEO Organik** | [`skills/eyd-v-seo/`](skills/eyd-v-seo/) | [`docs/profesional/03-penulisan-seo-organik.md`](docs/profesional/03-penulisan-seo-organik.md) | Panjang judul (50–60 karakter), deskripsi meta (120–155 karakter), struktur hierarki heading logis. |
| **Karya Ilmiah** | [`skills/eyd-v-academic/`](skills/eyd-v-academic/) | [`docs/profesional/04-karya-ilmiah-dan-akademik.md`](docs/profesional/04-karya-ilmiah-dan-akademik.md) | Perencanaan riset, sintesis literatur, bahasa ilmiah, peninjauan klaim, dan pencocokan sitasi umum APA 7 / IEEE. |
| **Hukum & Regulasi** | [`skills/eyd-v-legal/`](skills/eyd-v-legal/) | [`docs/profesional/06-penulisan-hukum-dan-perundang-undangan.md`](docs/profesional/06-penulisan-hukum-dan-perundang-undangan.md) | Kepatuhan UU No. 12/2011, terminologi baku (*klausula*, *keadaan kahar*), eliminasi ambiguitas. |
| **Bisnis & Keuangan** | [`skills/eyd-v-finance/`](skills/eyd-v-finance/) | [`docs/profesional/07-penulisan-bisnis-dan-finansial.md`](docs/profesional/07-penulisan-bisnis-dan-finansial.md) | Format rupiah baku, terminologi pasar modal & akuntansi (*arus kas*, *keuntungan modal*, *agunan*). |
| **Humanizer (Anti-AI Slop)** | [`skills/eyd-v-humanizer/`](skills/eyd-v-humanizer/) | [`docs/panduan-anti-slop-penulisan-alami.md`](docs/panduan-anti-slop-penulisan-alami.md) | Adaptasi bahasa Indonesia dari [`blader/humanizer`](https://github.com/blader/humanizer) (26 pola anti-AI slop) selaras EYD V. |
| **Video & Remotion** | [`skills/eyd-v-remotion/`](skills/eyd-v-remotion/) | [`docs/profesional/08-penulisan-video-dan-remotion.md`](docs/profesional/08-penulisan-video-dan-remotion.md) | Streaming real-time (`eyd-v stream`) dan takarir `@remotion/captions` (`eyd-v remotion`) bebas AI slop & patuh EYD V. |

---

## 📖 Glosarium Istilah Teknologi, AI & Komputasi Awan

Koleksi 115+ padanan baku resmi untuk istilah teknologi modern tersedia di [`data/glosarium-istilah-teknologi.json`](data/glosarium-istilah-teknologi.json) dan panduan komprehensif di [`docs/profesional/05-glosarium-istilah-teknologi-dan-ai.md`](docs/profesional/05-glosarium-istilah-teknologi-dan-ai.md).

Beberapa contoh padanan umum:
* `prompt engineering` ➔ **rekayasa prompt**
* `machine learning` ➔ **pembelajaran mesin**
* `cloud computing` ➔ **komputasi awan**
* `database` ➔ **basis data**
* `cache` ➔ **tembolok**
* `screenshot` ➔ **tangkapan layar**
* `download` / `upload` ➔ **unduh** / **unggah**

---

## Instalasi & Penggunaan Berbasis Git

`npx` dari registri npm tidak lagi diperlukan—seluruh ekosistem **EYD V** dapat dipasang dan dijalankan langsung menggunakan **Git**:

### 0. Cara Pemasangan Cepat (Pilih Salah Satu)

**Opsi A — Satu Perintah Memasang Skill ke Semua AI Agent (Antigravity, Claude, Cursor, Windsurf, Copilot, Cline):**
```bash
curl -fsSL https://raw.githubusercontent.com/ardianryan/eyd-v/main/install.sh | bash -s -- --all
```

**Opsi B — Pasang Perintah Global `eyd-v` Langsung dari Git:**
```bash
npm install -g git+https://github.com/ardianryan/eyd-v.git
```

**Opsi C — Klon Git Lokal (Tanpa Instalasi Global):**
```bash
git clone --depth 1 https://github.com/ardianryan/eyd-v.git
cd eyd-v
npm install --omit=dev
npm link   # Opsional agar perintah `eyd-v` tersedia global; atau jalankan `node bin/cli.js ...`
```

### 1. Memeriksa Teks atau Berkas Dokumen (Linter)
```bash
# Periksa kalimat langsung
eyd-v check "Dimana kamu kuliah pasca sarjana?"

# Periksa berkas teks/markdown dan perbaiki langsung di tempat (--fix)
eyd-v check artikel.md --fix

# Periksa berkas dengan analisis skor keterbacaan (--score)
eyd-v check artikel.md --score

# Periksa berkas dengan mode domain tertentu
eyd-v check panduan-aplikasi.md --mode=ux
eyd-v check landing-page.md --mode=marketing
eyd-v check artikel-blog.md --mode=seo
eyd-v check skripsi.md --mode=academic
eyd-v check kontrak.md --mode=legal
eyd-v check laporan-keuangan.md --mode=finance

# Periksa perubahan file yang sudah di-stage di git (--staged)
eyd-v check --staged

# Periksa berkas lokalisasi i18n JSON (hanya memeriksa nilai teks)
eyd-v check locales/id.json

# Format anotasi bawaan GitHub Actions (--format=github)
eyd-v check docs/ --format=github

# Dukungan Stdin / Pipeline Unix & Streaming Real-Time (termasuk Remotion)
cat naskah.txt | eyd-v check
git diff | eyd-v check
cat narasi.txt | eyd-v stream --format=text --mode=marketing --fix
cat captions.ndjson | eyd-v stream --format=captions --fix
eyd-v remotion public/captions.json --fix

# Keluaran JSON terstruktur untuk bot / pipeline CI/CD
eyd-v check "Sistem analisa ini penting, karena baru." --json
```

### 2. Cek Cepat Kata Baku & Padanan Istilah
```bash
# Cek apakah kata baku atau nonbaku menurut KBBI/EYD V
eyd-v kata antri
# Keluaran: Kata "antri" NONBAKU. Bentuk baku yang benar: "antre".

# Cari padanan istilah teknologi resmi
eyd-v istilah cache
# Keluaran: Istilah: "cache" | Padanan: "tembolok" | Kategori: Komputasi
```

### 3. Mode Pemantau Berkas Otomatis (Watch Mode)
```bash
# Pantau berkas atau direktori secara otomatis saat disimpan
eyd-v watch docs/
eyd-v watch artikel.md --fix
```

### 4. Pemasang Git Pre-Commit Hook Otomatis
```bash
# Pasang git hook pre-commit otomatis di repositori Anda
eyd-v hook
```

### 5. Server REST API Bawaan
```bash
# Jalankan server REST API lokal (default port 3000)
eyd-v serve
PORT=8080 eyd-v serve
```

### 6. Mode Playground Interaktif di Terminal (REPL)
```bash
eyd-v repl
```

### 7. Salin System Prompt Otomatis ke Clipboard
```bash
eyd-v prompt --copy
```

### 8. Memasang Aturan ke AI IDE & Coding Agents
```bash
# Menu interaktif pemilihan IDE:
eyd-v install

# Pasang ke SEMUA platform sekaligus:
eyd-v install --all

# Pasang ke platform spesifik:
eyd-v install --antigravity   # Google Antigravity (~/.gemini/config/skills/eyd-v/)
eyd-v install --cursor        # Cursor IDE (.cursor/rules/ & .cursorrules)
eyd-v install --windsurf      # Windsurf / Cascade (.windsurfrules)
eyd-v install --claude        # Claude Code CLI (.claude/skills/eyd-v/ & CLAUDE.md)
eyd-v install --copilot       # GitHub Copilot (.github/copilot-instructions.md)
eyd-v install --cline         # Cline / Roo Code (.clinerules)
```

*(Jika menjalankan langsung dari direktori klon Git tanpa `npm link`, ganti `eyd-v` dengan `node bin/cli.js`.)*

### 9. Mencari Kaidah & Pasal Resmi
```bash
eyd-v search "tanda koma konjungsi"
eyd-v search "huruf kapital jabatan"
eyd-v search "bentuk terikat"
```

### 10. Menjalankan MCP Server (Model Context Protocol)
```bash
eyd-v mcp
```

Konfigurasi `claude_desktop_config.json` atau Cursor MCP (tanpa `npx`):
```json
{
  "mcpServers": {
    "eyd-v": {
      "command": "node",
      "args": ["/path/ke/klon/eyd-v/src/mcp-server.js"]
    }
  }
}
```
*(Atau gunakan `"command": "eyd-v", "args": ["mcp"]` jika sudah memasang perintah global via Git.)*

---

## ☁️ Deployment Enterprise, Kontainer & Cloud Native

### 1. Docker & Docker Compose
Menjalankan REST API server EYD V dalam kontainer Docker:
```bash
# Menjalankan kontainer mandiri
docker build -t eyd-v .
docker run -d -p 3000:3000 --name eyd-v-api eyd-v

# Atau menggunakan Docker Compose
docker-compose up -d
```

Uji endpoint API:
```bash
curl -X POST http://localhost:3000/api/check   -H "Content-Type: application/json"   -d '{"text": "Dimana kamu membeli pasca sarjana?", "mode": "ux"}'
```

### 2. Cloudflare Workers
Deploy REST API serverless berkecepatan tinggi ke edge network Cloudflare:
```bash
# Masuk ke folder workers dan deploy via Wrangler
cd workers
wrangler deploy
```

### 3. GitHub Composite Action (CI/CD)
Tambahkan langkah pemeriksaan EYD V otomatis pada berkas `.github/workflows/ci.yml`:
```yaml
name: Lint EYD V
on: [push, pull_request]

jobs:
  lint:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - name: Jalankan EYD V Linter
        uses: ardianryan/eyd-v@v5.3.2
        with:
          path: "docs/"
          mode: "general"
          score: "true"
```

### 4. Konfigurasi Proyek (`.eydvrc.json`)
Buat berkas `.eydvrc.json` di akar direktori proyek Anda:
```json
{
  "mode": "all",
  "score": true,
  "ignoreWords": ["webhook", "frontend", "backend"],
  "preferredPronoun": "Anda"
}
```

---

## 🌐 Progressive Web App (PWA) & Web Playground

Repositori ini menyertakan aplikasi web mandiri yang dapat digunakan secara luring (offline) berkat dukungan Progressive Web App (PWA):
* 🖥️ **Buka Langsung**: Buka berkas `demo/index.html` di browser apa pun.
* 📱 **PWA Offline**: Dapat diinstal ke perangkat (Chrome/Edge/Safari) dan bekerja sepenuhnya tanpa sambungan internet.
* 🎯 **Selektor Domain & Skor Keterbacaan**: Memilih mode UX, Marketing, SEO, atau Akademik dan menghitung indeks keterbacaan secara visual.
* ☁️ **GitHub Pages**: Siap diakses langsung di [https://ardianryan.github.io/eyd-v/](https://ardianryan.github.io/eyd-v/).

---

## 💻 Penggunaan Programmatic (Node.js & TypeScript SDK)

```bash
npm install git+https://github.com/ardianryan/eyd-v.git
```

```javascript
const {
  checkEyd,
  checkSingleWord,
  lookupTechTerm,
  searchRules,
  getRuleById
} = require("eyd-v");

// 1. Memeriksa Teks
const result = checkEyd("Kita harus merubah sistem analisa ini.", {
  mode: "marketing",
  score: true
});
console.log(result.valid); // false
console.log(result.correctedText); // "Kita harus mengubah sistem analisis ini."
console.log(result.readability.readingEase); // Skor keterbacaan

// 2. Cek Cepat Kata Baku
const wordCheck = checkSingleWord("antri");
console.log(wordCheck.isBaku); // false
console.log(wordCheck.suggestion); // "antre"

// 3. Pencarian Padanan Istilah Teknologi
const term = lookupTechTerm("cache");
console.log(term.indonesian); // "tembolok"
console.log(term.category); // "Komputasi"

// 4. Mencari Kaidah EYD V
const rules = searchRules("tanda titik dua", { limit: 3 });
console.log(rules[0].title);
```

---

## 🧠 AI Learning, Fine-Tuning & RAG Hub

Dataset terkurasi untuk pelatihan dan evaluasi model AI tersedia di direktori [`data/ai-learning/`](data/ai-learning/):
* **`instruction-tuning-chatml.jsonl` (321 dialog)**: SFT ChatML kaidah ortografi & morfologi.
* **`alpaca-instructions.json` (271 entri)**: Format Alpaca standar.
* **`dpo-preference.jsonl` (75 pasang)**: Preferensi DPO kaidah dasar EYD V.
* **`ux-microcopy-chatml.jsonl` (50 dialog)**: SFT ChatML nada mikro-kopi UX produk digital.
* **`marketing-copy-dpo.jsonl` (50 pasang)**: DPO iklan etis vs bombastis sesuai EPI.
* **`academic-writing-eval.jsonl` (50 pengujian)**: Evaluasi register ilmiah baku.
* **`qa-evaluation.jsonl` (246 pasang)**: Ground-truth retrieval RAG.
* **`eyd-v-chunks.jsonl` (246 semantic chunks)**: Potongan semantis siap indeks ke Vector DB (Pinecone, Chroma, Qdrant, Vectorize).

Jalankan model lokal menggunakan Ollama:
```bash
ollama create eyd-v -f prompts/Modelfile
ollama run eyd-v "Sunting naskah ini: Dimana anda pasca sarjana?"
```

---

## 🏅 Lencana Kepatuhan EYD V (*Compliance Badge*)

Sematkan lencana resmi pada `README.md` dokumentasi proyek Anda:

<p align="center">
  <img src="assets/badge-eyd-v.svg" alt="Bahasa Indonesia: EYD V Baku">
</p>

```markdown
[![EYD V Compliant](https://img.shields.io/badge/Bahasa%20Indonesia-EYD%20V%20Baku-28a745.svg?style=flat-square&logo=readme)](https://github.com/ardianryan/eyd-v)
```

---

## 📂 Struktur Repositori & Pengetahuan

```text
eyd-v/
├── Dockerfile                        # Kontainer Node Alpine siap produksi
├── docker-compose.yml                # Orkestrasi Docker lokal
├── action.yml                        # GitHub Composite Action
├── install.sh                        # Pemasang otomatis berbasis Git (tanpa npx)
├── .eydvrc.json                      # Berkas konfigurasi linter proyek
├── SKILL.md                          # Definisi Universal Agent Skill
├── package.json                      # Konfigurasi package & bin CLI
├── bin/
│   └── cli.js                        # CLI executable (check, serve, watch, hook, dll)
├── src/
│   ├── index.js                      # Programmatic SDK Library
│   ├── index.d.ts                    # Definisi TypeScript lengkap
│   ├── linter.js                     # Mesin validasi ejaan, domain & keterbacaan
│   ├── server.js                     # Peladen HTTP REST API bawaan
│   └── mcp-server.js                 # Server Model Context Protocol (stdio)
├── skills/                           # Sub-skill domain profesional
│   ├── eyd-v-ux/                     # Sub-skill UX writing
│   ├── eyd-v-marketing/              # Sub-skill Copywriting & EPI
│   ├── eyd-v-seo/                    # Sub-skill SEO organik
│   ├── eyd-v-academic/               # Sub-skill karya ilmiah
│   ├── eyd-v-legal/                  # Sub-skill hukum & regulasi
│   ├── eyd-v-finance/                # Sub-skill bisnis & finansial
│   ├── eyd-v-humanizer/              # Sub-skill Humanizer bahasa Indonesia (26 pola)
│   └── eyd-v-remotion/               # Sub-skill streaming & takarir Remotion
├── data/
│   ├── eyd-v-all-rules.json          # Dataset lengkap seluruh pasal EYD V
│   ├── eyd-v-chunks.jsonl            # 246 semantic chunks siap RAG
│   ├── leksikon-kata-baku.json       # Kamus leksikon kata baku & aturan KTSP
│   ├── glosarium-istilah-teknologi.json # 115+ istilah teknologi & AI
│   └── ai-learning/                  # 7 dataset SFT, DPO, dan evaluasi
├── docs/
│   ├── profesional/                  # Panduan kepenulisan profesional
│   ├── 00-pendahuluan/               # SK & Kata Pengantar resmi
│   ├── 01-penggunaan-huruf/          # 8 subbab penggunaan huruf
│   ├── 02-penulisan-kata/            # 9 subbab penulisan kata
│   ├── 03-penggunaan-tanda-baca/     # 15 subbab tanda baca
│   └── 04-penulisan-unsur-serapan/   # Kaidah serapan umum & khusus
├── prompts/                          # System prompts siap pakai
├── templates/                        # Konfigurasi Cursor, Windsurf, Copilot, Cline
├── workers/                          # Endpoint Cloudflare Workers
├── tests/                            # Pengujian benchmark & fitur lanjutan
└── demo/                             # Web Playground interaktif & PWA luring
```

---

## 🧪 Evaluasi & Pengujian

Pengujian mencakup benchmark ortografi, fitur domain, serta 17 pengujian tinjauan akademik dan integrasi:
```bash
npm test
```
Suite lama dijalankan melalui `tests/test-linter.js`; suite akademik melalui `tests/academic.test.js`. Pengujian akademik mencakup APA/IEEE, perlindungan saat koreksi, konsistensi lintas antarmuka, dan instalasi mandiri. Skenario evaluasi manual skill tersedia pada [berkas evaluasi](tests/fixtures/academic-skill-scenarios.md).

---

## 💖 Dukungan & Donasi

Ekosistem **EYD V** dikembangkan dan dipelihara secara mandiri sebagai proyek sumber terbuka (*open source*) demi memajukan teknologi kecerdasan buatan dan pemrosesan bahasa alami (NLP) Indonesia yang tertib, bernalar, dan berstandar ilmiah.

Jika repositori, dataset, pustaka, atau perkakas ini bermanfaat bagi pekerjaan atau riset Anda, Anda dapat mendukung keberlanjutan proyek ini melalui:

<p align="center">
  <a href="https://donate.ppti.me/" target="_blank">
    <img src="https://img.shields.io/badge/Dukung%20Kami%20di-donate.ppti.me-ff4081.svg?style=for-the-badge&logo=heart&logoColor=white" alt="Donasi via donate.ppti.me" height="45">
  </a>
</p>

<p align="center">
  ☕ <strong>Tautan Donasi:</strong> <a href="https://donate.ppti.me/">https://donate.ppti.me/</a>
</p>

---

## 🤝 Komunitas, Kontribusi & Tata Kelola

Proyek ini menjunjung tinggi standar tata kelola proyek sumber terbuka yang transparan dan tertib:

* 📖 **[Panduan Kontribusi](CONTRIBUTING.md)**: Alur kerja fork, standar pengujian, dan tata cara pengajuan PR.
* 🛡️ **[Kode Etik (Code of Conduct)](CODE_OF_CONDUCT.md)**: Standar perilaku komunitas yang inklusif dan profesional.
* 🔒 **[Kebijakan Keamanan (Security)](SECURITY.md)**: Prosedur pelaporan kerentanan secara bertanggung jawab ke `me@ardianryan.com`.
* 📜 **[Catatan Rilis (Changelog)](CHANGELOG.md)**: Riwayat pembaruan versi mengacu pada *Keep a Changelog*.
* 💬 **[Bantuan & Dukungan](SUPPORT.md)**: Panduan mencari solusi, berdiskusi, dan kontak pengelola.
* 📚 **[Panduan Sitasi (Citation)](CITATION.md)**: Format BibTeX dan APA untuk publikasi riset dan paper akademis.

---

## 📄 Lisensi & Hak Cipta

* Seluruh konten teks pedoman ejaan merupakan dokumen publik resmi milik **Badan Pengembangan dan Pembinaan Bahasa, Kementerian Pendidikan Dasar dan Menengah Republik Indonesia**.
* Perangkat lunak, skrip parsing, SDK, CLI, dan server MCP dilisensikan di bawah lisensi [MIT](LICENSE).
* Pengelola: **Ardian Ryan** ([me@ardianryan.com](mailto:me@ardianryan.com)).

## Riset dan penulisan akademik

Skill akademik membantu merumuskan pertanyaan, menyusun strategi pencarian, membuat matriks literatur, menyintesis bahan, menyusun draf, dan meninjau klaim. Baca [panduan akademik](skills/eyd-v-academic/SKILL.md). Data atau sumber yang belum tersedia ditandai secara eksplisit; tidak diisi dengan hasil rekaan.

Fitur akademik pada bagian ini tersedia mulai rilis **5.3.1** (dan fitur streaming/Remotion pada **5.3.2**) serta dapat dijalankan langsung dari checkout repositori melalui `node bin/cli.js ...` atau perintah `eyd-v ...` setelah instalasi Git.

### Tinjauan lokal melalui CLI

```sh
eyd-v academic naskah.md --citation-style=apa
eyd-v academic naskah.md --citation-style=ieee --json
cat naskah.md | eyd-v academic --citation-style=apa --format=json
```

Perintah `academic` membaca berkas UTF-8/Markdown atau stdin tanpa mengubahnya. Gaya sitasi bersifat opsional dan harus dipilih eksplisit untuk pencocokan. Opsi `--avoid-first-person` mengaktifkan saran menghindari persona pertama; secara bawaan “saya” dan “kami” tidak dianggap salah.

Kode keluar: `0` tanpa temuan tingkat kesalahan (saran masih mungkin ada), `1` jika ada kesalahan, dan `2` jika masukan/opsi tidak valid. Koreksi ejaan tetap melalui `check naskah.md --mode=academic --fix`; mode ini melindungi angka, kutipan langsung, kode, URL, DOI, sitasi umum, dan daftar pustaka.

### Pustaka, REST API, dan MCP

```js
const { reviewAcademic } = require('eyd-v');
const report = reviewAcademic(text, {
  citationStyle: 'apa', // atau 'ieee'; hilangkan untuk tinjauan bahasa saja
  avoidFirstPerson: false,
  ignoreWords: []
});
```

REST API: `POST /api/academic` dengan JSON `{ "text": "…", "options": { "citationStyle": "apa" } }`. Masukan tidak valid menghasilkan HTTP 400; laporan valid, termasuk yang menemukan kesalahan naskah, menghasilkan HTTP 200. MCP menyediakan tool `review_academic` dengan masukan yang sama.

Hasil berisi `eyd`, `findings`, `citations`, `limitations`, `valid`, `errorCount`, dan `warningCount`. Setiap temuan memuat kode, kategori, tingkat keparahan, lokasi, alasan, saran, dan `autoFix`. Lokasi menggunakan indeks UTF-16 mulai nol serta baris/kolom mulai satu. `autoFix` hanya menyatakan kelayakan koreksi ejaan; command `academic` tetap baca saja.

Kategori temuan: `eyd`, `style`, `evidence`, dan `citation`. Saran gaya dan penanda bahan belum lengkap tidak diterapkan otomatis. `valid` berarti tidak ada temuan tingkat kesalahan, bukan penilaian mutu atau kebenaran penelitian.

### Cakupan sitasi dan batas pemeriksaan

APA mendukung bentuk umum penulis–tahun naratif/parentetik, dua penulis, `et al.`, beberapa sumber, dan akhiran tahun. IEEE mendukung nomor tunggal, kelompok, dan rentang `[1–3]` atau `[1]–[3]`. Daftar pustaka berada di akhir naskah di bawah judul `Daftar Pustaka` atau `References`; judul Markdown dan cetak tebal juga dikenali. Setiap entri dimulai pada baris baru; baris lanjutan diberi indentasi.

Status sitasi `not-requested` berarti gaya belum dipilih, `partial` berarti ada bagian yang tidak dapat diproses atau daftar pustaka tidak ditemukan, dan `checked` berarti pemrosesan bentuk yang dikenali selesai. Selalu periksa temuan sitasi: status `checked` dapat disertai rujukan hilang atau pengenal ganda. Alias organisasi, tanggal tanpa tahun numerik, dan bentuk lain di luar cakupan memerlukan tinjauan manual. Ini bukan validator lengkap gaya APA/IEEE.

Pemeriksaan berjalan lokal tanpa API key. Belum mencakup pencarian literatur daring, verifikasi keberadaan publikasi, dukungan sumber terhadap klaim, atau pembacaan PDF/DOCX. Rujuk [panduan sitasi](skills/eyd-v-academic/references/sitasi.md) untuk cakupan dan sumber resmi.

### Distribusi skill

`eyd-v install --target <direktori>` dan instalasi Claude/Antigravity menyertakan skill, dokumentasi, dan sumber pendukung. Instalasi Cursor, Windsurf, Copilot, dan Cline menaruh bundle bersama di `.agents/skills/eyd-v` serta instruksi platform yang menunjuk kepadanya. `npm run build:skill` memperbarui arsip `dist/eyd-v.skill` dengan sumber pendukung yang sama. Demo web dan ekstensi VS Code belum menyediakan tinjauan akademik baru.

### Proyek pembanding & rujukan adaptasi

- [Humanizer](https://github.com/blader/humanizer) (MIT) diadaptasi ke bahasa Indonesia pada `skills/eyd-v-humanizer/SKILL.md` (26 pola anti-tulisan AI).
- [bahasa-skills](https://github.com/alvinindra/bahasa-skills) (MIT) menjadi rujukan pengayaan materi copywriting, media sosial, dan penyuntingan penelitian/akademik pada `skills/eyd-v-marketing/` dan `skills/eyd-v-academic/`.
- [Academic Research Skills](https://github.com/Imbad0202/academic-research-skills) (CC BY-NC 4.0) dan [naskah-id](https://github.com/nothinx/naskah-id) (MIT; korpus contoh memiliki lisensi tersendiri) ditinjau sebagai pembanding alur riset dan penulisan Indonesia.

<!-- eyd-v:docs-navigation -->
## Dokumentasi terkait

[Catatan perubahan](CHANGELOG.md) · [Riset dan penulisan akademik](docs/profesional/04-karya-ilmiah-dan-akademik.md).
<!-- /eyd-v:docs-navigation -->
