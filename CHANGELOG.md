# Catatan Rilis (Changelog)

Seluruh perubahan penting pada proyek **EYD V** didokumentasikan di berkas ini.
Format catatan ini mengacu pada panduan [Keep a Changelog](https://keepachangelog.com/id/1.0.0/) dan mengikuti standar [Semantic Versioning](https://semver.org/lang/id/).

---

## [5.3.3] - 2026-12-18

### Keamanan

- Mengunci *base image* Docker pada `Dockerfile` dari `node:26-alpine` ke **`node:26.15.1-alpine`** untuk memastikan *container* menggunakan rilis Node.js 26.x yang sudah ditambal (CVSS 9.8).

---

## [5.3.2] - 2026-12-07

### Ditambahkan

- Sub-skill **EYD V untuk Remotion** (`skills/eyd-v-remotion/SKILL.md`) dan [panduan penulisan video & Remotion](docs/profesional/08-penulisan-video-dan-remotion.md) untuk penyelarasan teks, *lower third*, dan takarir video secara langsung.
- Mesin streaming real-time `createEydStream()` serta helper `lintRemotionCaptionItem()` dan `lintRemotionCaptions()` (`src/stream.js`, diekspor di `src/index.js` & `src/index.d.ts`) yang menjaga stempel waktu (`startMs`, `endMs`) serta spasi awal token `@remotion/captions`.
- Perintah CLI `eyd-v stream` (`--format=ndjson|text|captions --fix`) dan `eyd-v remotion <json|-> [--fix]`.
- Endpoint REST `POST /api/remotion/captions` dan tool MCP `check_remotion_captions`.
- Pengujian unit & integrasi streaming/Remotion di `tests/stream-remotion.test.js`.

---

## [5.3.1] - 2026-12-07

### Ditambahkan

- Sub-skill **Humanizer Bahasa Indonesia** (`skills/eyd-v-humanizer/SKILL.md`), adaptasi lengkap 26 pola penghilang jejak tulisan AI dari [blader/humanizer](https://github.com/blader/humanizer) v4.0.0 yang diselaraskan dengan kaidah EYD V.
- Pengayaan sub-skill **Copywriting & Pemasaran** (`skills/eyd-v-marketing/`) dan [panduan pemasaran](docs/profesional/02-copywriting-dan-pemasaran.md) dari [alvinindra/bahasa-skills](https://github.com/alvinindra/bahasa-skills) (MIT): 5 keputusan prapenulisan, konsistensi sapaan tunggal, kerangka AIDA/PAS/BAB/HSO/FAB, jembatan anti-bot, bank CTA, email marketing, aturan EPI Amandemen 2020 butir 1.2.2, serta konvensi Instagram/TikTok/X/LinkedIn/Facebook dan bank hook.
- Pengayaan sub-skill **Akademik & Penelitian** (`skills/eyd-v-academic/`) dan [panduan karya ilmiah](docs/profesional/04-karya-ilmiah-dan-akademik.md) dari [alvinindra/bahasa-skills](https://github.com/alvinindra/bahasa-skills) (MIT): prioritas penyuntingan (struktur 34%, ejaan 21%, diksi 18%), 7 pilar kalimat efektif akademik, kehematan, prosedur parafrase 4 langkah, protokol verifikasi sitasi anti-halusinasi, anatomi artikel IMRaD, dan bagian pendukung naskah.
- Pemasang otomatis berbasis Git melalui [install.sh](install.sh) tanpa ketergantungan pada `npx`.
- Tinjauan akademik lokal melalui `reviewAcademic`, CLI `academic`, REST `/api/academic`, dan MCP `review_academic`.
- Pencocokan sitasi umum APA penulis–tahun dan IEEE bernomor, dengan laporan format yang memerlukan pemeriksaan manual.
- Panduan riset, matriks literatur, peninjauan klaim, dan integritas bahan pada skill serta prompt lintas platform.
- Pengujian lintas antarmuka dan paket instalasi mandiri.

### Diperbaiki

- Menghilangkan ketergantungan `npx` di dokumentasi, `bin/cli.js` (termasuk pre-commit hook), `action.yml` (`github.action_path`), workflow lint, `demo/index.html`, dan templat isu menuju instalasi berbasis Git.
- Pemeliharaan dependensi (`cheerio` `^1.2.0`, `turndown` `^7.2.5`, `undici` `7.30.5` sehingga `npm audit` bebas kerentanan), penyelarasan mesin Node.js (`>=20.18.1` pada `package.json`, CI matrix `20.x`/`22.x`/`24.x`, dan Node `22` pada workflow/action), serta sinkronisasi `docker-compose.yml`, `demo/sw.js`, `src/index.d.ts`, `src/mcp-server.js`, dan `CITATION.*`.
- Mode akademik melindungi angka, kutipan, kode, URL, DOI, sitasi, dan daftar pustaka dari koreksi otomatis.
- Persona pertama menjadi preferensi gaya; “saya” dan “kami” tidak dilarang secara bawaan.
- Templat abstrak menggunakan isian alih-alih angka hasil tanpa sumber.
- Installer dan arsip skill menyertakan seluruh sumber pendukung baru (`eyd-v-humanizer`, referensi `eyd-v-marketing`, dan `eyd-v-academic`).

### Dokumentasi dan distribusi

- Dokumentasi Markdown diselaraskan dengan alur riset akademik dan dilengkapi navigasi silang.
- Panduan kontribusi, pelaporan masalah, sitasi proyek, dan cakupan ekstensi diperbarui.
- Dataset evaluasi akademik mempertahankan persona “kami” secara bawaan dan tidak memaksakan perubahan angka.
- Paket skill dibangun ulang dengan panduan akademik serta dokumentasi pendukung.

### Keamanan

- Dua workflow pada remote yang mengirim rahasia GitHub dan hasil pencarian kredensial ke server eksternal dihapus sebelum push. Rahasia yang mungkin terekspos perlu dicabut dan diganti oleh pengelola.

### Batas kemampuan

- Pemeriksaan berjalan lokal pada teks UTF-8/Markdown; belum mencakup penelusuran literatur daring atau PDF/DOCX.
- Pencocokan sitasi memeriksa konsistensi internal, bukan keberadaan publikasi atau dukungan sumber terhadap klaim.
- Demo web, ekstensi VS Code, dan Worker belum menyediakan antarmuka tinjauan akademik baru.

## [5.3.0] - 2026-10-01

### Ditambahkan
* **Peningkatan Mesin Linguistik Inti (EYD V Bab I & II)**:
  * **Kapitalisasi Nama Geografi**: Deteksi nama geografi umum yang diikuti nama diri (*selat sunda* ➔ *Selat Sunda*, *pulau jawa* ➔ *Pulau Jawa*).
  * **Pembedaan Nama Jenis (Huruf Kecil)**: Memastikan nama jenis dari nama geografi ditulis dengan huruf kecil (*kunci inggris*, *jeruk bali*, *petai cina*, *pisang ambon*, *bika ambon*, *gula jawa*, *garam inggris*).
  * **Kapitalisasi Nama Bangsa & Bahasa**: Menegakkan kapitalisasi nama bangsa, suku bangsa, dan bahasa (*bahasa Inggris*, *suku Jawa*, *bangsa Indonesia*).
  * **Penulisan Lambang Bilangan**: Penulisan bilangan tingkat berangka (*ke-5*), bilangan berakhiran *-an* (*tahun 80-an*), dan deteksi larangan angka pada awal kalimat.
* **Ranah Penulisan Hukum (*Legal*) & Finansial (*Finance*)**:
  * Dataset baru `data/glosarium-istilah-hukum-finansial.json` (padanan resmi istilah hukum, perundang-undangan, akuntansi, dan pasar modal).
  * Mode domain baru linter: `--mode=legal` dan `--mode=finance`.
  * Sub-skill baru: `skills/eyd-v-legal/` dan `skills/eyd-v-finance/`.
  * Dokumentasi baru: `docs/profesional/06-penulisan-hukum-dan-perundang-undangan.md` dan `docs/profesional/07-penulisan-bisnis-dan-finansial.md`.
* **Dukungan Format Berkas Subtitle (`.srt` & `.vtt`)**:
  * Pengecekan cerdas naskah dialog film/video tanpa merusak struktur indeks dan stempel waktu (*timestamp*), serta pemulihan in-place via `--fix`.
* **Ekstensi Resmi VS Code & Cursor IDE (`extensions/vscode/`)**:
  * Real-time squiggly line diagnostic, hover preview aturan resmi EYD V, dan CodeAction Quick Fix (*Cmd/Ctrl + .*).
* **Integrasi CI/CD GitHub PR Reviewer & SARIF**:
  * Dukungan format `--format=github-pr-review` untuk saran inline GitHub PR review comments.
  * Dukungan format `--format=sarif` untuk integrasi tab GitHub Code Scanning.
  * Pembaruan `action.yml` dengan input `format` dinamis.
* **Web Playground Interaktif**:
  * Penambahan opsi ranah *Hukum & Regulasi* serta *Keuangan & Bisnis*.
  * Tombol interaktif *Terapkan* pada setiap kartu temuan untuk mengaplikasikan perbaikan secara granular per-kata langsung pada teks input.

---

## [5.2.1] - 2026-09-17

### Diperbaiki
* **Audit Kebersihan Kode & Eliminasi AI Slop**:
  * Menghapus narasi komentar mekanis dan komentar duplikatif di seluruh basis kode (`src/linter.js`, `src/server.js`, `src/index.js`, `bin/cli.js`, `workers/worker.js`) mengacu pada pedoman kebersihan komentar kode.
  * Mengeliminasi dekorasi emotikon berlebih (`✨`, `🎉`, `🚀`, `💡`, `📋`, dll.) pada keluaran CLI dan log peladen, menggantikannya dengan indikator teks bersih berstandar alat bantu pengembang Unix (`[OK]`, `[PERINGATAN]`, `[GALAT]`).
  * Menyelaraskan teks antarmuka web peraga (`demo/index.html`) agar terbebas dari klaim sepihak yang keliru serta menghapus dekorasi visual buatan.
  * Memperbarui versi paket dan endpoint Cloudflare Workers ke `5.2.1`.

---

## [5.2.0] - 2026-09-15

### Ditambahkan
* **4 Domain Penulisan Profesional & Sub-Skill Spesialis**:
  * **UX Writing & Antarmuka Produk** (`skills/eyd-v-ux/`, `docs/profesional/01-ux-writing-dan-produk.md`): Pedoman mikro-kopi, pesan galat konstruktif, CTA, konsistensi sapaan (*Anda* vs *kamu*), dan konvensi waktu/mata uang.
  * **Copywriting & Komunikasi Pemasaran** (`skills/eyd-v-marketing/`, `docs/profesional/02-copywriting-dan-pemasaran.md`): Penegakan etika pariwara (EPI), pencegahan klaim superlatif berlebihan, dan formula copywriting teruji.
  * **Penulisan SEO Organik** (`skills/eyd-v-seo/`, `docs/profesional/03-penulisan-seo-organik.md`): Struktur artikel bernalar, batasan judul (50–60 karakter) & deskripsi meta, pencegahan kanibalisasi kata kunci.
  * **Karya Tulis Ilmiah & Akademik** (`skills/eyd-v-academic/`, `docs/profesional/04-karya-ilmiah-dan-akademik.md`): Tata cara perujukan (APA/IEEE), struktur IMRaD, kepatuhan register baku, dan eliminasi bahasa percakapan.
* **Glosarium Istilah Teknologi, AI, & Komputasi Awan**:
  * Dataset `data/glosarium-istilah-teknologi.json` (115+ entri istilah resmi beserta padanan baku bahasa Indonesia, definisi singkat, dan contoh penggunaan).
  * Panduan penulisan alih kode (*code-switching*) dan diksi asing (`docs/profesional/00-prinsip-diksi-dan-padanan-asing.md`, `docs/profesional/05-glosarium-istilah-teknologi-dan-ai.md`).
* **Dataset Pembelajaran AI Tingkat Lanjut**:
  * `data/ai-learning/ux-microcopy-chatml.jsonl` (50 set data format ChatML untuk penyelarasan nada mikro-kopi UX).
  * `data/ai-learning/marketing-copy-dpo.jsonl` (50 pasang data DPO untuk pelatihan preferensi iklan etis vs bombastis).
  * `data/ai-learning/academic-writing-eval.jsonl` (50 pengujian evaluasi register ilmiah formal).
* **Ekosistem Server REST API, Kontainer, & Cloud Native**:
  * Server REST API bawaan (`src/server.js`) bebas dependensi eksternal: endpoint `/health`, `POST /api/check`, `GET /api/kata`, `GET /api/istilah`, `GET /api/rules`, `GET /api/rule/:id`.
  * `Dockerfile` multi-stage berbasis Node Alpine ultra-ringan dan `docker-compose.yml`.
  * Endpoint Cloudflare Workers teroptimasi (`workers/worker.js`).
  * GitHub Composite Action resmi (`action.yml`) untuk integrasi instan CI/CD linter.
* **Peningkatan DevEx & Fitur CLI Lengkap**:
  * Seleksi ranah penulisan via `--mode=<ux|marketing|seo|academic>`.
  * Analisis keterbacaan teks via `--score` (Flesch Reading Ease adaptasi Indonesia, estimasi waktu baca, jumlah suku kata).
  * Pemeriksaan berkas staging git via `--staged` dan installer git pre-commit hook otomatis via `npx eyd-v hook`.
  * Format anotasi CI GitHub Actions via `--format=github`.
  * Perintah pencarian cepat `npx eyd-v kata <kata>` dan `npx eyd-v istilah <query>`.
  * Mode pemantau berkas otomatis `npx eyd-v watch <target>`.
  * Pembaca konfigurasi proyek `.eydvrc.json` otomatis dan parser nilai file i18n JSON (`locales/*.json`).
* **PWA Offline & Web Demo Playground**:
  * Progressive Web App offline support (`demo/manifest.json`, `demo/sw.js`).
  * Selektor ranah profesional dan panel skor keterbacaan langsung pada web demo.
* **Pembersihan AI Slop & Pembaruan Tata Kelola Proyek**:
  * Audit dan eliminasi seluruh frasa klise robotik di seluruh berkas proyek (`SECURITY.md`, `SUPPORT.md`, `CONTRIBUTING.md`, `README.md`).
  * Standardisasi tautan repositori resmi ke `ardianryan/eyd-v`.

---

## [5.1.1] - 2026-09-15

### Ditambahkan
* **Standar Global Metadata AI Agent (`llms.txt` & `llms-full.txt`)**:
  * Berkas `llms.txt` dan `llms-full.txt` (88 KB teks murni) berstandar industri agar mesin pencari AI (Perplexity, Cursor, ChatGPT) dapat menelusuri seluruh pasal EYD V secara instan tanpa parsing HTML.
* **Perintah CLI `prompt --copy` (Clipboard Integration)**:
  * Memungkinkan pengguna menyalin seluruh System Prompt EYD V langsung ke Clipboard OS (`pbcopy`, `clip`, `xclip`) via `npx eyd-v prompt --copy` untuk langsung di-paste ke ChatGPT atau Claude.ai.
* **Perintah CLI `repl` (Interactive Terminal Playground)**:
  * Masuk ke sesi uji interaktif `npx eyd-v repl` untuk memeriksa kalimat berulang kali di terminal tanpa mengetik ulang perintah.
* **Opsi CLI `--fix` (In-Place Auto-Fixing)**:
  * Menuliskan perbaikan ejaan dan tanda baca langsung ke berkas target (`npx eyd-v check file.md --fix`) disertai pencadangan otomatis berkas `.bak`.
* **Opsi CLI `--json`**:
  * Keluaran berformat JSON terstruktur untuk integrasi bot, pipeline CI/CD, atau aplikasi pihak ketiga.
* **Dukungan Unix Stdin / Pipe**:
  * Kemampuan membaca masukan teks dari pipe terminal (`cat file.txt | npx eyd-v check` atau `git diff | npx eyd-v check`).
* **Menu Pemasangan Interaktif (`npx eyd-v install`)**:
  * Menu seleksi interaktif berbasis nomor untuk memilih IDE sasaran (Antigravity, Cursor, Windsurf, Claude Code, GitHub Copilot, Cline).
* **Template Multi-IDE Lengkap**:
  * `templates/windsurf/.windsurfrules` untuk Windsurf / Cascade.
  * `templates/copilot/copilot-instructions.md` untuk GitHub Copilot.
  * `templates/cline/.clinerules` untuk Cline / Roo Code.
* **Prompt Terstruktur XML untuk Anthropic Claude** (`prompts/claude-system-prompt.xml`):
  * Penggunaan tag XML resmi Anthropic untuk kedisiplinan nalar model Claude 3.5 Sonnet / Opus 4.5.
* **Paket Bundel `dist/eyd-v.skill`**:
  * Berkas bundel zip terverifikasi untuk dipasang via menu `Settings ➔ Skills` pada Claude.ai Web.
* **Lencana Kepatuhan Komunitas (*Compliance Badge*)**:
  * Berkas SVG `assets/badge-eyd-v.svg` dan cuplikan Markdown resmi untuk disematkan pada dokumentasi pihak ketiga.
* **Panduan Custom GPT** (`docs/panduan-custom-gpt-setup.md`):
  * Panduan membangun bot publik EYD V di OpenAI GPT Store.
* **Otomasi GitHub Pages** (`.github/workflows/deploy-pages.yml`):
  * Deployment otomatis web demo playground ke `https://ardianryan.github.io/eyd-v/`.

---

## [5.1.0] - 2026-09-15

### Ditambahkan
* **Panduan Penulisan Alami & Anti-Slop AI** ([`docs/panduan-anti-slop-penulisan-alami.md`](docs/panduan-anti-slop-penulisan-alami.md)):
  * Penjelasan 3 tingkat register bahasa: Tier 1 (Formal & Akademis), Tier 2 (Fungsional & Semi-Formal: Menu, UI Copy, Info Publik), Tier 3 (Komunikatif & Lugas).
  * Katalog kosakata klise dan penggelembung (*AI slop & puffery*) beserta alternatif konkret to-the-point.
  * Formula ritme kalimat (*Sentence DNA / Cadence*) untuk memecah kebosanan kalimat AI yang seragam.
  * Panduan penulisan menu kuliner dan teks pengumuman/antarmuka (UI/UX) bebas halusinasi ejaan.
* **Deteksi Koma Subordinatif pada Linter** (`src/linter.js`):
  * Penegakan kaidah EYD V Tanda Koma #4: Penghapusan otomatis tanda koma yang salah diletakkan sebelum konjungsi subordinatif (`karena`, `sebab`, `sehingga`, `bahwa`, `agar`, `supaya`) ketika anak kalimat mengiringi induk kalimat.
* **Deteksi Klise Pembuka & Kosakata AI Slop pada Linter**:
  * Koreksi otomatis terhadap pembuka klise seperti *"di era modern ini"* menjadi *"saat ini"*, *"sangat krusial"* menjadi *"sangat penting"*, dan *"memiliki peran penting dalam"* menjadi *"berperan dalam"*.
* **Kasus Uji Benchmark Baru** (`tests/benchmark.json`):
  * Penambahan pengujian benchmark untuk koma subordinatif dan reduksi slop AI, mempertahankan skor 100% kelulusan (31 pengujian).

### Diubah
* **Penyempurnaan Universal Skill (`SKILL.md`) & System Prompt**:
  * Mengintegrasikan larangan koma subordinatif dan prinsip kepenulisan manusia yang alami pada `SKILL.md` dan `prompts/system-prompt-indonesia.md`.

---

## [5.0.0] - 2026-09-12

### Ditambahkan
* **Scraping Penuh EYD Edisi Kelima**:
  * Pengambilan data lengkap dari 38 menu tampilan dan subbab resmi Kemendikdasmen RI (`https://ejaan.kemendikdasmen.go.id/`).
  * Konversi dokumen ke format Markdown modular di folder `docs/`.
* **Dataset Terstruktur & RAG Ready**:
  * Kompilasi seluruh pasal ke format hierarkis `data/eyd-v-all-rules.json`.
  * Partisi 246 semantic chunks siap vector database pada `data/eyd-v-chunks.jsonl`.
* **Universal Agent Skill (`SKILL.md`)**:
  * Spesifikasi skill AI berstandar internasional yang kompatibel dengan Google Antigravity, Claude Code, Cursor IDE, Copilot, dan Windsurf.
* **Model Context Protocol (MCP Server)**:
  * Server MCP via stdio (`src/mcp-server.js`) dengan alat `search_eyd`, `get_rule`, `check_spelling`, dan `lookup_word`.
* **Universal CLI Tool (`npx eyd-v`)**:
  * Fitur `check`: Linter pemeriksa ejaan dan tata bahasa interaktif.
  * Fitur `search`: Mesin pencari kaidah dan pasal resmi instan di terminal.
  * Fitur `install`: Pemasang skill otomatis multi-platform (`--antigravity`, `--cursor`, `--claude`, `--all`).
  * Fitur `init-hook`: Pembuat pre-commit hook otomatis untuk proyek git.
* **AI Learning & Fine-Tuning Hub**:
  * Dataset ChatML multi-turn (`instruction-tuning-chatml.jsonl`) berisi 321 pasang percakapan.
  * Dataset Stanford Alpaca (`alpaca-instructions.json`) berisi 271 instruksi.
  * Dataset DPO (*Direct Preference Optimization*) berisi 75 pasang preferensi untuk melatih model agar menghindari kesalahan ejaan.
  * Modelfile resmi untuk inferensi lokal via Ollama (`prompts/Modelfile`).
* **Leksikon Kata Baku & Morfologi**:
  * Kamus kata baku vs nonbaku populer pada `data/leksikon-kata-baku.json`.
  * Dokumentasi kaidah peluluhan fonem KTSP pada `docs/kaidah-peluluhan-ktsp.md`.
  * Dokumentasi pembaruan EYD V vs PUEBI pada `docs/pembaruan-eyd-v-vs-puebi.md`.
* **Pengujian & Evaluasi**:
  * Suite pengujian benchmark 25 kasus uji dengan tingkat kelulusan 100%.

<!-- eyd-v:docs-navigation -->
## Dokumentasi terkait

[Panduan proyek](README.md) · [Riset dan penulisan akademik](docs/profesional/04-karya-ilmiah-dan-akademik.md).
<!-- /eyd-v:docs-navigation -->
