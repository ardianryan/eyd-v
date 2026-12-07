#!/usr/bin/env node

/**
 * EYD V Command Line Interface (CLI)
 * Universal tool for Indonesian spelling checking, rule searching, and Agent Skill installer
 */

const fs = require('fs');
const path = require('path');
const os = require('os');
const readline = require('readline');
const { execSync } = require('child_process');
const { checkEyd, searchRules, getRuleById, listCategories, checkSingleWord, lookupTechTerm, getTechTerms, lookupLegalFinanceTerm, getLegalFinanceTerms, startServer, createEydStream, lintRemotionCaptions } = require('../src/index');
const { startMcpServer } = require('../src/mcp-server');

const PKG = require('../package.json');
const args = process.argv.slice(2);
const command = args[0] ? args[0].toLowerCase() : null;

// ANSI Colors
const COLOR = {
  reset: "\x1b[0m",
  bold: "\x1b[1m",
  dim: "\x1b[2m",
  red: "\x1b[31m",
  green: "\x1b[32m",
  yellow: "\x1b[33m",
  blue: "\x1b[34m",
  magenta: "\x1b[35m",
  cyan: "\x1b[36m"
};

function loadConfig() {
  const possibleFiles = ['.eydvrc.json', 'eyd.config.json', '.eydvrc'];
  for (const f of possibleFiles) {
    const full = path.resolve(process.cwd(), f);
    if (fs.existsSync(full)) {
      try {
        return JSON.parse(fs.readFileSync(full, 'utf8'));
      } catch (e) {
        console.warn(`${COLOR.yellow}[PERINGATAN] Gagal membaca berkas konfigurasi ${f}: ${e.message}${COLOR.reset}`);
      }
    }
  }
  return {};
}

function printBanner() {
  console.log(`
${COLOR.cyan}${COLOR.bold}================================================================${COLOR.reset}
${COLOR.bold}🇮🇩  EYD V: Ejaan Bahasa Indonesia yang Disempurnakan (Edisi V)${COLOR.reset}
${COLOR.dim}    Kemendikdasmen RI | Universal AI Agent Skill, Dataset & Linter${COLOR.reset}
${COLOR.dim}    Versi ${PKG.version} | Ardian Ryan <me@ardianryan.com>${COLOR.reset}
${COLOR.cyan}================================================================${COLOR.reset}
`);
}

function printHelp() {
  printBanner();
  console.log(`${COLOR.bold}PENGGUNAAN:${COLOR.reset}
  eyd-v <perintah> [opsi/argumen]   (setelah pasang via Git / npm link)
  node bin/cli.js <perintah>        (langsung dari direktori klon Git)

${COLOR.bold}PERINTAH UTAMA:${COLOR.reset}
  ${COLOR.green}academic${COLOR.reset} <berkas|->       Tinjau akademik; --citation-style=apa|ieee --json
  ${COLOR.green}check${COLOR.reset} <teks|berkas>      Periksa ejaan & tata bahasa EYD V (dapat di-pipe)
  ${COLOR.green}kata${COLOR.reset} <kata>              Periksa kebakaan satu kata secara instan
  ${COLOR.green}istilah${COLOR.reset} <istilah>        Cari padanan resmi istilah teknologi & AI (120+ istilah)
  ${COLOR.green}serve${COLOR.reset} [--port 3000]       Jalankan REST API microservice bawaan
  ${COLOR.green}watch${COLOR.reset} <direktori>         Pantau berkas markdown/teks secara realtime
  ${COLOR.green}repl${COLOR.reset}                     Jalankan playground interaktif di terminal
  ${COLOR.green}prompt${COLOR.reset}                   Tampilkan / salin System Prompt optimal ke clipboard
  ${COLOR.green}search${COLOR.reset} <kata kunci>      Cari pasal dan kaidah ejaan resmi
  ${COLOR.green}list${COLOR.reset}                     Lihat daftar bab dan pasal EYD V
  ${COLOR.green}rule${COLOR.reset} <id-pasal>          Tampilkan isi lengkap satu pasal
  ${COLOR.green}install${COLOR.reset}                  Pasang Agent Skill ke IDE / AI coding agent
  ${COLOR.green}stream${COLOR.reset}                   Alirkan teks/NDJSON/takarir real-time via stdin (--format=ndjson|text|captions)
  ${COLOR.green}remotion${COLOR.reset} <json|->        Periksa/perbaiki takarir @remotion/captions JSON (jaga stempel waktu)
  ${COLOR.green}mcp${COLOR.reset}                      Jalankan Model Context Protocol (MCP) server stdio
  ${COLOR.green}hook${COLOR.reset} / ${COLOR.green}init-hook${COLOR.reset}         Pasang Git pre-commit hook otomatis

${COLOR.bold}OPSI PERINTAH CHECK:${COLOR.reset}
  --mode=[ux|marketing|seo|academic|legal|finance]  Pilih ranah penulisan profesional
  --score                             Tampilkan metrik & skor keterbacaan naskah
  --staged                            Periksa hanya berkas yang di-stage di git
  --format=[human|json|github]        Format keluaran (human, json, atau github annotations)
  --fix, -f                           Terapkan perbaikan otomatis langsung ke berkas (in-place)
  --json                              Keluarkan hasil pemeriksaan dalam format JSON mesin

${COLOR.bold}OPSI PERINTAH PROMPT:${COLOR.reset}
  --copy, -c               Salin naskah System Prompt langsung ke Clipboard OS

${COLOR.bold}OPSI PERINTAH INSTALL:${COLOR.reset}
  --all                    Pasang ke semua platform (Antigravity, Cursor, Windsurf, Claude, Copilot, Cline)
  --antigravity            Pasang skill ke Google Antigravity (~/.gemini/config/skills/eyd-v)
  --cursor                 Pasang rules ke Cursor IDE (.cursor/rules/eyd-v.mdc & .cursorrules)
  --windsurf               Pasang rules ke Windsurf (.windsurfrules)
  --claude                 Pasang skill ke Claude Code (.claude/skills/eyd-v/SKILL.md)
  --copilot                Pasang instruksi ke GitHub Copilot (.github/copilot-instructions.md)
  --cline                  Pasang rules ke Cline / Roo Code (.clinerules)
  --target <dir>           Pasang berkas SKILL.md ke direktori kustom

${COLOR.bold}CONTOH PENGGUNAAN:${COLOR.reset}
  eyd-v check "Dimana kamu pasca sarjana?"
  eyd-v check artikel.md --mode=seo --score
  eyd-v check --staged
  eyd-v kata antri
  eyd-v istilah cache
  eyd-v serve --port 3000
  eyd-v watch docs/
`);
}

function checkI18nJson(content, options = {}) {
  let parsed;
  try {
    parsed = JSON.parse(content);
  } catch (e) {
    return null;
  }

  const errors = [];
  function traverse(obj, currentPath = '') {
    for (const key of Object.keys(obj)) {
      const val = obj[key];
      const p = currentPath ? `${currentPath}.${key}` : key;
      if (typeof val === 'string') {
        const res = checkEyd(val, options);
        if (!res.valid) {
          res.errors.forEach(err => {
            errors.push({ ...err, jsonPath: p });
          });
          obj[key] = res.correctedText;
        }
      } else if (typeof val === 'object' && val !== null) {
        traverse(val, p);
      }
    }
  }

  traverse(parsed);
  return {
    valid: errors.length === 0,
    errorCount: errors.length,
    errors: errors,
    correctedText: JSON.stringify(parsed, null, 2)
  };
}

function checkSubtitle(content, options, ext) {
  const lines = content.split(/\r?\n/);
  const errors = [];
  const correctedLines = [...lines];

  let inHeader = ext === '.vtt';
  const timeRegex = ext === '.srt' 
    ? /^\d{2}:\d{2}:\d{2}[,\.]\d{3}\s*-->\s*\d{2}:\d{2}:\d{2}[,\.]\d{3}/
    : /^(?:\d{2}:)?\d{2}:\d{2}\.\d{3}\s*-->\s*(?:\d{2}:)?\d{2}:\d{2}\.\d{3}/;
  const indexRegex = /^\d+$/;

  for (let i = 0; i < lines.length; i++) {
    const rawLine = lines[i];
    const trimmed = rawLine.trim();

    if (!trimmed) {
      if (inHeader && ext === '.vtt') inHeader = false;
      continue;
    }
    if (inHeader && ext === '.vtt' && (trimmed.startsWith('WEBVTT') || trimmed.startsWith('NOTE') || trimmed.startsWith('STYLE'))) {
      continue;
    }
    if (indexRegex.test(trimmed) || timeRegex.test(trimmed)) {
      continue;
    }

    const lineRes = checkEyd(rawLine, options);
    if (!lineRes.valid) {
      lineRes.errors.forEach(err => {
        errors.push({
          ...err,
          line: i + 1,
          subtitleLine: rawLine
        });
      });
      correctedLines[i] = lineRes.correctedText;
    }
  }

  return {
    valid: errors.length === 0,
    errorCount: errors.length,
    errors,
    correctedText: correctedLines.join('\n')
  };
}

function handleCheck() {
  const flags = args.filter(a => a.startsWith('-'));
  const isFix = flags.includes('--fix') || flags.includes('-f');
  const isJson = flags.includes('--json') || flags.includes('--format=json');
  const isGithub = flags.includes('--format=github');
  const isGithubPrReview = flags.includes('--format=github-pr-review');
  const isSarif = flags.includes('--format=sarif');
  const isScore = flags.includes('--score');
  const isStaged = flags.includes('--staged');

  const config = loadConfig();

  let mode = config.mode || 'general';
  const modeFlag = flags.find(f => f.startsWith('--mode='));
  if (modeFlag) {
    mode = modeFlag.split('=')[1].toLowerCase();
  }

  const checkOptions = {
    mode: mode,
    ignoreWords: config.ignoreWords || [],
    preferredPronoun: config.preferredPronoun || null
  };

  if (isStaged) {
    try {
      const output = execSync('git diff --cached --name-only --diff-filter=ACMR', { encoding: 'utf8' });
      const stagedFiles = output.split('\n')
        .map(f => f.trim())
        .filter(f => f && /\.(md|txt|json|srt|vtt)$/i.test(f));

      if (stagedFiles.length === 0) {
        console.log(`${COLOR.green}Tidak ada berkas teks/markdown/json/subtitle yang di-stage di git.${COLOR.reset}`);
        process.exit(0);
      }

      console.log(`\n${COLOR.cyan}Memeriksa ${stagedFiles.length} berkas staged di git:${COLOR.reset}\n`);
      let hasError = false;

      for (const f of stagedFiles) {
        const full = path.resolve(process.cwd(), f);
        if (fs.existsSync(full)) {
          const content = fs.readFileSync(full, 'utf8');
          const isJsonFile = f.toLowerCase().endsWith('.json');
          const isSubFile = /\.(srt|vtt)$/i.test(f);
          const result = isJsonFile 
            ? checkI18nJson(content, checkOptions) 
            : isSubFile 
              ? checkSubtitle(content, checkOptions, path.extname(f).toLowerCase())
              : checkEyd(content, checkOptions);

          if (!result.valid) {
            hasError = true;
            console.log(`${COLOR.yellow}[PERINGATAN] ${f}: ${result.errorCount} potensi ketidaksesuaian EYD V${COLOR.reset}`);
            result.errors.forEach((err, idx) => {
              if (isGithub) {
                console.log(`::warning file=${f},line=${err.line || 1},col=1::[${err.type}] ${err.original} -> ${err.suggestion}. ${err.rule}`);
              } else if (isGithubPrReview) {
                console.log(`::notice file=${f},line=${err.line || 1}::Kaidah EYD V (${err.type}): ${err.rule}%0A\`\`\`suggestion%0A${err.suggestion}%0A\`\`\``);
              } else {
                console.log(`   ${COLOR.bold}${idx + 1}.${COLOR.reset} "${COLOR.red}${err.original}${COLOR.reset}" ➔ "${COLOR.green}${err.suggestion}${COLOR.reset}" (${COLOR.dim}${err.rule}${COLOR.reset})`);
              }
            });
            console.log('');
          } else {
            console.log(`${COLOR.green}[OK] ${f}: Sesuai kaidah${COLOR.reset}`);
          }
        }
      }

      if (hasError) {
        console.log(`\n${COLOR.red}[GALAT] Terdapat pelanggaran ejaan pada berkas staged.${COLOR.reset}`);
        process.exit(1);
      } else {
        console.log(`\n${COLOR.green}Seluruh berkas staged lulus validasi EYD V.${COLOR.reset}\n`);
        process.exit(0);
      }
    } catch (e) {
      console.error(`${COLOR.red}[GALAT] Gagal menjalankan git diff: ${e.message}${COLOR.reset}`);
      process.exit(1);
    }
  }

  const rawTarget = args.slice(1).filter(a => !a.startsWith('-')).join(' ').trim();

  if (!rawTarget && !process.stdin.isTTY) {
    let stdinData = '';
    process.stdin.setEncoding('utf8');
    process.stdin.on('data', chunk => { stdinData += chunk; });
    process.stdin.on('end', () => {
      runCheckProcess(stdinData.trim(), false, isFix, isJson, isGithub, isGithubPrReview, isSarif, isScore, null, checkOptions);
    });
    return;
  }

  if (!rawTarget) {
    console.error(`${COLOR.red}[GALAT] Harap masukkan teks atau path berkas yang ingin diperiksa.${COLOR.reset}`);
    console.log(`Contoh: eyd-v check "Dimana letak pasca sarjana?" atau node bin/cli.js check artikel.md --mode=seo`);
    process.exit(1);
  }

  let textToCheck = rawTarget;
  let isFile = false;
  let filePath = null;

  if (fs.existsSync(rawTarget)) {
    try {
      textToCheck = fs.readFileSync(rawTarget, 'utf8');
      isFile = true;
      filePath = path.resolve(rawTarget);
    } catch (e) {
    }
  }

  runCheckProcess(textToCheck, isFile, isFix, isJson, isGithub, isGithubPrReview, isSarif, isScore, filePath, checkOptions);
}

function runCheckProcess(textToCheck, isFile, isFix, isJson, isGithub, isGithubPrReview, isSarif, isScore, filePath, options) {
  const isJsonFile = isFile && filePath && filePath.toLowerCase().endsWith('.json');
  const isSubFile = isFile && filePath && /\.(srt|vtt)$/i.test(filePath);
  const ext = isSubFile ? path.extname(filePath).toLowerCase() : '';
  const result = isJsonFile 
    ? (checkI18nJson(textToCheck, options) || checkEyd(textToCheck, options)) 
    : isSubFile
      ? checkSubtitle(textToCheck, options, ext)
      : checkEyd(textToCheck, options);

  if (isSarif) {
    const sarifOutput = {
      $schema: "https://raw.githubusercontent.com/oasis-tcs/sarif-spec/master/Schemata/sarif-schema-2.1.0.json",
      version: "2.1.0",
      runs: [{
        tool: {
          driver: {
            name: "eyd-v",
            version: PKG.version,
            informationUri: "https://github.com/ardianryan/eyd-v"
          }
        },
        results: result.errors.map(err => ({
          ruleId: err.type,
          level: "warning",
          message: { text: `[${err.type}] '${err.original}' -> '${err.suggestion}'. ${err.rule}` },
          locations: [{
            physicalLocation: {
              artifactLocation: { uri: filePath ? path.relative(process.cwd(), filePath) : 'stdin' },
              region: { startLine: err.line || 1 }
            }
          }]
        }))
      }]
    };
    console.log(JSON.stringify(sarifOutput, null, 2));
    process.exit(result.valid ? 0 : 1);
  }

  if (isGithubPrReview) {
    result.errors.forEach(err => {
      const line = err.line || 1;
      const target = filePath ? path.relative(process.cwd(), filePath) : 'stdin';
      console.log(`::notice file=${target},line=${line}::Kaidah EYD V (${err.type}): ${err.rule}%0A\`\`\`suggestion%0A${err.suggestion}%0A\`\`\``);
    });
    process.exit(result.valid ? 0 : 1);
  }

  if (isJson) {
    console.log(JSON.stringify(result, null, 2));
    process.exit(result.valid ? 0 : 1);
  }

  if (isGithub) {
    result.errors.forEach(err => {
      console.log(`::warning file=${filePath || 'stdin'},line=${err.line || 1},col=1::[${err.type}] ${err.original} -> ${err.suggestion}. ${err.rule}`);
    });
    if (!result.valid) {
      process.exit(1);
    }
    process.exit(0);
  }

  if (result.valid) {
    console.log(`\n${COLOR.green}Sesuai kaidah. Tidak ditemukan pelanggaran EYD V pada teks ini.${COLOR.reset}`);
    if (isScore && result.readability) {
      printReadability(result.readability);
    }
    console.log('');
    process.exit(0);
  }

  if (isFile) {
    console.log(`${COLOR.blue}Memeriksa berkas:${COLOR.reset} ${filePath} ${options.mode !== 'general' ? `[Mode: ${options.mode}]` : ''}`);
  }

  console.log(`\n${COLOR.yellow}${COLOR.bold}Ditemukan ${result.errorCount} potensi ketidaksesuaian EYD V:${COLOR.reset}\n`);

  result.errors.forEach((err, idx) => {
    const loc = err.jsonPath ? ` [Kunci: ${err.jsonPath}]` : '';
    console.log(`${COLOR.bold}${idx + 1}. [${COLOR.red}${err.type}${COLOR.reset}${COLOR.bold}]${COLOR.reset}${loc} "${COLOR.red}${err.original}${COLOR.reset}" ➔ "${COLOR.green}${COLOR.bold}${err.suggestion}${COLOR.reset}"`);
    console.log(`   ${COLOR.dim}Kaidah :${COLOR.reset} ${err.rule}`);
    if (err.reference) {
      console.log(`   ${COLOR.dim}Rujukan:${COLOR.reset} https://ejaan.kemendikdasmen.go.id/${err.reference}`);
    }
    console.log('');
  });

  if (isScore && result.readability) {
    printReadability(result.readability);
  }

  if (isFile && isFix) {
    const backupFile = filePath + '.bak';
    fs.writeFileSync(backupFile, textToCheck, 'utf8');
    fs.writeFileSync(filePath, result.correctedText, 'utf8');
    console.log(`${COLOR.green}${COLOR.bold}Berkas berhasil diperbaiki secara in-place:${COLOR.reset} ${filePath}`);
    console.log(`${COLOR.dim}Cadangan berkas asli disimpan di:${COLOR.reset} ${backupFile}\n`);
  } else if (isFile) {
    console.log(`${COLOR.cyan}Gunakan opsi --fix untuk menerapkan perbaikan otomatis langsung ke berkas:${COLOR.reset}`);
    console.log(`   eyd-v check "${filePath}" --fix\n`);
  } else {
    console.log(`${COLOR.bold}${COLOR.cyan}Rekomendasi Teks Bersih:${COLOR.reset}`);
    console.log(`${COLOR.green}${result.correctedText}${COLOR.reset}\n`);
  }

  process.exit(result.valid ? 0 : 1);
}

function printReadability(readability) {
  console.log(`${COLOR.bold}${COLOR.cyan}Skor Keterbacaan Naskah (Readability Score):${COLOR.reset}`);
  console.log(`   ${COLOR.bold}Indeks Keterbacaan :${COLOR.reset} ${COLOR.green}${readability.score}/100${COLOR.reset} (${readability.grade})`);
  console.log(`   ${COLOR.bold}Jumlah Kata        :${COLOR.reset} ${readability.wordCount} kata`);
  console.log(`   ${COLOR.bold}Jumlah Kalimat     :${COLOR.reset} ${readability.sentenceCount} kalimat`);
  console.log(`   ${COLOR.bold}Rata-rata Kata/Klm :${COLOR.reset} ${readability.avgWordsPerSentence} kata/kalimat`);
  console.log(`   ${COLOR.bold}Rasio Verba Aktif  :${COLOR.reset} ${readability.activeRatio}% aktif\n`);
}

function handlePrompt() {
  const rootPkgDir = path.resolve(__dirname, '..');
  const promptFile = path.join(rootPkgDir, 'prompts/system-prompt-indonesia.md');
  const content = fs.readFileSync(promptFile, 'utf8');

  let promptText = content;
  const match = content.match(/```markdown\n([\s\S]*?)\n```/);
  if (match) {
    promptText = match[1];
  }

  const isCopy = args.includes('--copy') || args.includes('-c');

  if (isCopy) {
    try {
      const platform = os.platform();
      if (platform === 'darwin') {
        execSync('pbcopy', { input: promptText });
      } else if (platform === 'win32') {
        execSync('clip', { input: promptText });
      } else {
        execSync('xclip -selection clipboard || xsel -b', { input: promptText });
      }
      console.log(`\n${COLOR.green}${COLOR.bold}System Prompt EYD V berhasil disalin ke clipboard.${COLOR.reset}`);
      console.log(`${COLOR.dim}Buka ChatGPT Web, Claude.ai, atau Gemini ➔ Tekan Paste (Ctrl+V / Cmd+V) di kolom Custom Instructions/System Prompt.${COLOR.reset}\n`);
      return;
    } catch (e) {
      console.warn(`Tidak dapat menyalin otomatis ke clipboard (${e.message}). Menampilkan teks di bawah:\n`);
    }
  }

  console.log(`\n${COLOR.bold}${COLOR.cyan}=== SYSTEM PROMPT EYD V INDONESIA ===${COLOR.reset}\n`);
  console.log(promptText);
  console.log(`\n${COLOR.dim}Tip: Gunakan "eyd-v prompt --copy" (atau "node bin/cli.js prompt --copy") untuk langsung menyalin ke clipboard OS.${COLOR.reset}\n`);
}

function handleRepl() {
  printBanner();
  console.log(`${COLOR.bold}${COLOR.green}Playground Interaktif EYD V (Ketik 'exit' untuk keluar)...${COLOR.reset}`);
  console.log(`${COLOR.dim}Ketik teks bahasa Indonesia untuk langsung diuji. Ketik ".exit" atau tekan Ctrl+C untuk keluar.${COLOR.reset}\n`);

  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: `${COLOR.cyan}eyd-v > ${COLOR.reset}`
  });

  rl.prompt();

  rl.on('line', (line) => {
    const input = line.trim();
    if (!input) {
      rl.prompt();
      return;
    }
    if (input.toLowerCase() === '.exit' || input.toLowerCase() === 'exit') {
      rl.close();
      return;
    }

    const res = checkEyd(input);
    if (res.valid) {
      console.log(`${COLOR.green}Sesuai EYD V. Tidak ada kesalahan ejaan.${COLOR.reset}\n`);
    } else {
      console.log(`${COLOR.yellow}Ditemukan ${res.errorCount} kesalahan:${COLOR.reset}`);
      res.errors.forEach(e => {
        console.log(`   • ${COLOR.red}${e.original}${COLOR.reset} ➔ ${COLOR.green}${e.suggestion}${COLOR.reset} (${COLOR.dim}${e.rule}${COLOR.reset})`);
      });
      console.log(`${COLOR.cyan}Hasil Bersih:${COLOR.reset} ${res.correctedText}\n`);
    }
    rl.prompt();
  }).on('close', () => {
    console.log(`\n${COLOR.dim}Terima kasih telah menggunakan EYD V! Sampai jumpa.${COLOR.reset}\n`);
    process.exit(0);
  });
}

function handleSearch() {
  const query = args.slice(1).join(' ').trim();
  if (!query) {
    console.error(`${COLOR.red}[GALAT] Harap masukkan kata kunci pencarian.${COLOR.reset}`);
    console.log(`Contoh: eyd-v search "tanda koma"`);
    process.exit(1);
  }

  console.log(`${COLOR.cyan}Menelusuri aturan EYD V untuk:${COLOR.reset} "${query}"...\n`);
  const results = searchRules(query, { limit: 5 });

  if (results.length === 0) {
    console.log(`${COLOR.yellow}Tidak ditemukan aturan yang cocok dengan kata kunci "${query}".${COLOR.reset}`);
    console.log(`Coba kata kunci lain seperti: "kapital", "koma", "titik dua", "partikel", "imbuhan", "serapan".`);
    process.exit(0);
  }

  results.forEach((r, idx) => {
    console.log(`${COLOR.bold}${COLOR.green}${idx + 1}. ${r.title}${COLOR.reset} ${COLOR.dim}(Skor: ${r.score})${COLOR.reset}`);
    console.log(`   ${COLOR.dim}Kategori: ${r.category} | ID: ${r.id}${COLOR.reset}`);
    console.log(`   ${COLOR.dim}Tautan  : ${r.url}${COLOR.reset}\n`);

    const preview = r.content.split('\n').slice(0, 8).join('\n   ');
    console.log(`   ${preview}`);
    console.log(`\n   ${COLOR.dim}Ketik "eyd-v rule ${r.id}" untuk membaca pasal lengkap.${COLOR.reset}\n`);
  });
}

function handleList() {
  console.log(`${COLOR.bold}${COLOR.cyan}Daftar Bab & Subbab Resmi EYD Edisi Kelima:${COLOR.reset}\n`);
  const categories = listCategories();

  categories.forEach((cat, idx) => {
    console.log(`${COLOR.bold}${idx + 1}. ${cat.title} (${cat.count} subbab)${COLOR.reset}`);
    cat.documents.forEach(doc => {
      console.log(`   • ${doc.title} ${COLOR.dim}(${doc.slug})${COLOR.reset}`);
    });
    console.log('');
  });
}

function handleRule() {
  const id = args[1];
  if (!id) {
    console.error(`${COLOR.red}[GALAT] Masukkan ID pasal yang ingin dibaca.${COLOR.reset}`);
    console.log(`Contoh: eyd-v rule "tanda-titik#1"`);
    process.exit(1);
  }

  const rule = getRuleById(id);
  if (!rule) {
    console.error(`${COLOR.red}[GALAT] Pasal dengan ID '${id}' tidak ditemukan.${COLOR.reset}`);
    process.exit(1);
  }

  console.log(`\n${COLOR.bold}${COLOR.green}${rule.title}${COLOR.reset}`);
  console.log(`${COLOR.dim}Kategori: ${rule.category} | ${rule.url}${COLOR.reset}\n`);
  console.log(rule.content);
  console.log('');
}

function handleAcademic() {
  try {
    const options = {};
    let target = null;
    let format = 'human';
    for (let i = 1; i < args.length; i++) {
      const arg = args[i];
      if (arg === '--json') format = 'json';
      else if (arg === '--avoid-first-person') options.avoidFirstPerson = true;
      else if (arg === '--citation-style' || arg.startsWith('--citation-style=')) {
        options.citationStyle = arg.includes('=') ? arg.slice(arg.indexOf('=') + 1) : args[++i];
        if (!['apa', 'ieee'].includes(options.citationStyle)) throw new Error('--citation-style harus apa atau ieee.');
      } else if (arg === '--format' || arg.startsWith('--format=')) {
        format = arg.includes('=') ? arg.slice(arg.indexOf('=') + 1) : args[++i];
        if (!['human', 'json'].includes(format)) throw new Error('--format harus human atau json.');
      } else if (arg.startsWith('-') && arg !== '-') throw new Error(`Opsi tidak dikenali: ${arg}`);
      else if (target !== null) throw new Error('Gunakan satu berkas atau stdin.');
      else target = arg;
    }
    if (target === null && process.stdin.isTTY) throw new Error('Masukkan berkas atau alirkan teks melalui stdin.');
    const text = fs.readFileSync(target && target !== '-' ? path.resolve(target) : 0, 'utf8');
    const result = require('../src/academic').reviewAcademic(text, options);
    if (format === 'json') console.log(JSON.stringify(result, null, 2));
    else {
      console.log(`Tinjauan akademik: ${result.errorCount} kesalahan, ${result.warningCount} saran.`);
      for (const f of result.findings) console.log(`${f.location.line}:${f.location.column} [${f.severity}] ${f.code}: ${f.reason} ${f.suggestion}`);
      console.log(`Sitasi: ${result.citations.style || 'belum dipilih'} (${result.citations.status}).`);
      for (const limitation of result.limitations) console.log(`Batas pemeriksaan: ${limitation}`);
    }
    process.exitCode = result.valid ? 0 : 1;
  } catch (error) {
    console.error(`[GALAT] ${error.message}`);
    process.exitCode = 2;
  }
}

function handleInstall() {
  printBanner();
  const hasFlag = (flag) => args.includes(flag);
  const targetIndex = args.indexOf('--target');
  const customTarget = targetIndex !== -1 ? args[targetIndex + 1] : null;

  if (customTarget) {
    const dest = path.resolve(customTarget);
    fs.mkdirSync(dest, { recursive: true });
    require('../src/skill-bundle').copySkillBundle(dest);
    console.log(`[OK] [Custom Target] Skill terpasang di: ${path.join(dest, 'SKILL.md')}`);
    return;
  }

  const installAll = hasFlag('--all');
  const installAntigravity = hasFlag('--antigravity') || installAll;
  const installCursor = hasFlag('--cursor') || installAll;
  const installWindsurf = hasFlag('--windsurf') || installAll;
  const installClaude = hasFlag('--claude') || installAll;
  const installCopilot = hasFlag('--copilot') || installAll;
  const installCline = hasFlag('--cline') || installAll;

  const noFlags = !installAntigravity && !installCursor && !installWindsurf && !installClaude && !installCopilot && !installCline && !installAll;

  if (noFlags && process.stdin.isTTY) {
    showInteractiveInstallMenu();
    return;
  }

  executeInstallation({
    antigravity: installAntigravity || noFlags,
    cursor: installCursor || noFlags,
    windsurf: installWindsurf,
    claude: installClaude || noFlags,
    copilot: installCopilot,
    cline: installCline
  });
}

function showInteractiveInstallMenu() {
  console.log(`${COLOR.bold}Pilih platform yang ingin dipasangi aturan EYD V:${COLOR.reset}`);
  console.log(`1. Google Antigravity (~/.gemini/config/skills/eyd-v)`);
  console.log(`2. Cursor IDE (.cursor/rules & .cursorrules)`);
  console.log(`3. Windsurf / Cascade (.windsurfrules)`);
  console.log(`4. Claude Code CLI (.claude/skills/eyd-v)`);
  console.log(`5. GitHub Copilot (.github/copilot-instructions.md)`);
  console.log(`6. Cline / Roo Code (.clinerules)`);
  console.log(`7. Pasang ke semua platform di atas`);
  console.log(`0. Batal\n`);

  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  rl.question(`${COLOR.cyan}Masukkan nomor pilihan (1-7, atau dipisah koma misal: 1,2,3): ${COLOR.reset}`, (answer) => {
    rl.close();
    const ans = answer.trim();
    if (!ans || ans === '0') {
      console.log(`Pemasangan dibatalkan.`);
      return;
    }

    if (ans === '7') {
      executeInstallation({ antigravity: true, cursor: true, windsurf: true, claude: true, copilot: true, cline: true });
      return;
    }

    const choices = ans.split(',').map(s => s.trim());
    executeInstallation({
      antigravity: choices.includes('1'),
      cursor: choices.includes('2'),
      windsurf: choices.includes('3'),
      claude: choices.includes('4'),
      copilot: choices.includes('5'),
      cline: choices.includes('6')
    });
  });
}

function executeInstallation(targets) {
  const rootPkgDir = path.resolve(__dirname, '..');
  const cursorSource = path.join(rootPkgDir, 'templates/cursor/eyd-v.mdc');
  const cursorrulesSource = path.join(rootPkgDir, 'templates/.cursorrules');
  const claudeSource = path.join(rootPkgDir, 'templates/claude/CLAUDE.md');
  const windsurfSource = path.join(rootPkgDir, 'templates/windsurf/.windsurfrules');
  const copilotSource = path.join(rootPkgDir, 'templates/copilot/copilot-instructions.md');
  const clineSource = path.join(rootPkgDir, 'templates/cline/.clinerules');

  if (targets.cursor || targets.windsurf || targets.copilot || targets.cline) {
    require('../src/skill-bundle').copySkillBundle(path.resolve(process.cwd(), '.agents/skills/eyd-v'));
  }

  let count = 0;

  if (targets.antigravity) {
    try {
      const dir = path.join(os.homedir(), '.gemini/config/skills/eyd-v');
      fs.mkdirSync(dir, { recursive: true });
      require('../src/skill-bundle').copySkillBundle(dir);
      console.log(`[OK] [Google Antigravity] Terpasang di: ${path.join(dir, 'SKILL.md')}`);
      count++;
    } catch (e) { console.warn(`⚠️ Antigravity error: ${e.message}`); }
  }

  if (targets.cursor) {
    try {
      const dir = path.resolve(process.cwd(), '.cursor/rules');
      fs.mkdirSync(dir, { recursive: true });
      fs.copyFileSync(cursorSource, path.join(dir, 'eyd-v.mdc'));
      fs.copyFileSync(cursorrulesSource, path.resolve(process.cwd(), '.cursorrules'));
      console.log(`[OK] [Cursor IDE] Rules terpasang di: .cursor/rules/eyd-v.mdc & .cursorrules`);
      count++;
    } catch (e) { console.warn(`⚠️ Cursor error: ${e.message}`); }
  }

  if (targets.windsurf) {
    try {
      fs.copyFileSync(windsurfSource, path.resolve(process.cwd(), '.windsurfrules'));
      console.log(`[OK] [Windsurf] Rules terpasang di: .windsurfrules`);
      count++;
    } catch (e) { console.warn(`⚠️ Windsurf error: ${e.message}`); }
  }

  if (targets.claude) {
    try {
      const dir = path.resolve(process.cwd(), '.claude/skills/eyd-v');
      fs.mkdirSync(dir, { recursive: true });
      require('../src/skill-bundle').copySkillBundle(dir);
      fs.copyFileSync(claudeSource, path.join(dir, 'CLAUDE.md'));
      console.log(`[OK] [Claude Code] Skill terpasang di: .claude/skills/eyd-v/SKILL.md`);
      count++;
    } catch (e) { console.warn(`⚠️ Claude error: ${e.message}`); }
  }

  if (targets.copilot) {
    try {
      const dir = path.resolve(process.cwd(), '.github');
      fs.mkdirSync(dir, { recursive: true });
      fs.copyFileSync(copilotSource, path.join(dir, 'copilot-instructions.md'));
      console.log(`[OK] [GitHub Copilot] Instructions terpasang di: .github/copilot-instructions.md`);
      count++;
    } catch (e) { console.warn(`⚠️ Copilot error: ${e.message}`); }
  }

  if (targets.cline) {
    try {
      fs.copyFileSync(clineSource, path.resolve(process.cwd(), '.clinerules'));
      console.log(`[OK] [Cline / Roo Code] Rules terpasang di: .clinerules`);
      count++;
    } catch (e) { console.warn(`⚠️ Cline error: ${e.message}`); }
  }

  console.log(`\n${COLOR.green}${COLOR.bold}Selesai. Berhasil memasang ${count} konfigurasi Agent Skill.${COLOR.reset}\n`);
}

function handleInitHook() {
  const gitDir = path.resolve(process.cwd(), '.git');
  if (!fs.existsSync(gitDir)) {
    console.error(`${COLOR.red}[GALAT] Direktori .git tidak ditemukan di lokasi ini.${COLOR.reset}`);
    process.exit(1);
  }

  const hooksDir = path.join(gitDir, 'hooks');
  fs.mkdirSync(hooksDir, { recursive: true });

  const hookFile = path.join(hooksDir, 'pre-commit');
  const hookScript = `#!/bin/sh
# EYD V Pre-commit Linter
echo "Menjalankan pemeriksaan EYD V sebelum commit..."
if command -v eyd-v >/dev/null 2>&1; then
  eyd-v check --staged || exit 1
elif [ -f "./bin/cli.js" ]; then
  node ./bin/cli.js check --staged || exit 1
else
  echo "[GALAT] Perintah 'eyd-v' belum terpasang. Pasang via: npm install -g git+https://github.com/ardianryan/eyd-v.git"
  exit 1
fi
`;

  fs.writeFileSync(hookFile, hookScript, { mode: 0o755 });
  console.log(`${COLOR.green}[OK] Pre-commit hook berhasil dipasang di: ${hookFile}${COLOR.reset}`);
  console.log(`Setiap commit berkas naskah akan otomatis divalidasi dengan aturan EYD V (--staged).`);
}

function handleKata() {
  const word = args[1];
  if (!word) {
    console.error(`${COLOR.red}[GALAT] Harap masukkan satu kata yang ingin diperiksa.${COLOR.reset}`);
    console.log(`Contoh: eyd-v kata antri`);
    process.exit(1);
  }

  const res = checkSingleWord(word);
  console.log(`\n${COLOR.bold}Pemeriksaan Kata:${COLOR.reset} "${COLOR.cyan}${res.word}${COLOR.reset}"`);
  if (res.isBaku) {
    console.log(`Status         : ${COLOR.green}${COLOR.bold}BAKU${COLOR.reset}`);
    console.log(`Keterangan     : ${COLOR.dim}${res.rule}${COLOR.reset}\n`);
  } else {
    console.log(`Status         : ${COLOR.red}${COLOR.bold}TIDAK BAKU${COLOR.reset}`);
    console.log(`Bentuk Baku    : ${COLOR.green}${COLOR.bold}${res.suggestion}${COLOR.reset}`);
    console.log(`Rujukan        : ${res.reference}`);
    console.log(`Keterangan     : ${COLOR.dim}${res.rule}${COLOR.reset}\n`);
  }
}

function handleIstilah() {
  const query = args.slice(1).join(' ').trim();
  if (!query) {
    console.error(`${COLOR.red}[GALAT] Harap masukkan istilah yang dicari.${COLOR.reset}`);
    console.log(`Contoh: eyd-v istilah cache atau eyd-v istilah "force majeure"`);
    process.exit(1);
  }

  const results = lookupTechTerm(query);
  const legalFinResults = lookupLegalFinanceTerm(query);

  let found = false;

  if (results.length > 0) {
    found = true;
    console.log(`\n${COLOR.bold}Glosarium Istilah Teknologi & AI (Hasil untuk "${query}"):${COLOR.reset}\n`);
    results.forEach((item, idx) => {
      console.log(`${COLOR.bold}${idx + 1}. ${COLOR.cyan}${item.term}${COLOR.reset} [${COLOR.dim}${item.kategori}${COLOR.reset}]`);
      console.log(`   ${COLOR.bold}Padanan Baku :${COLOR.reset} ${COLOR.green}${COLOR.bold}${item.padanan}${COLOR.reset}`);
      if (item.keterangan) {
        console.log(`   ${COLOR.dim}Catatan      :${COLOR.reset} ${item.keterangan}`);
      }
      console.log('');
    });
  }

  if (legalFinResults.length > 0) {
    found = true;
    console.log(`\n${COLOR.bold}Glosarium Istilah Hukum & Finansial (Hasil untuk "${query}"):${COLOR.reset}\n`);
    legalFinResults.forEach((item, idx) => {
      console.log(`${COLOR.bold}${idx + 1}. ${COLOR.cyan}${item.term}${COLOR.reset} [${COLOR.dim}${item.kategori}${COLOR.reset}]`);
      console.log(`   ${COLOR.bold}Padanan Baku :${COLOR.reset} ${COLOR.green}${COLOR.bold}${item.baku}${COLOR.reset}`);
      if (item.definisi) {
        console.log(`   ${COLOR.dim}Definisi     :${COLOR.reset} ${item.definisi}`);
      }
      if (item.contoh) {
        console.log(`   ${COLOR.dim}Contoh       :${COLOR.reset} ${item.contoh}`);
      }
      console.log('');
    });
  }

  if (!found) {
    console.log(`\n${COLOR.yellow}Tidak ditemukan padanan langsung untuk "${query}".${COLOR.reset}`);
    console.log(`Lihat panduan di direktori docs/profesional/\n`);
  }
}

function handleServe() {
  let port = 3000;
  const portIndex = args.indexOf('--port');
  if (portIndex !== -1 && args[portIndex + 1]) {
    port = parseInt(args[portIndex + 1], 10) || 3000;
  }
  startServer(port);
}

function handleWatch() {
  const targetDir = path.resolve(process.cwd(), args[1] || '.');
  if (!fs.existsSync(targetDir)) {
    console.error(`${COLOR.red}[GALAT] Direktori ${targetDir} tidak ditemukan.${COLOR.reset}`);
    process.exit(1);
  }

  console.log(`\n${COLOR.cyan}${COLOR.bold}Mode Pengawas (Watcher) Aktif:${COLOR.reset} ${targetDir}`);
  console.log(`${COLOR.dim}Memantau perubahan berkas .md, .txt, .json, .srt, dan .vtt. Tekan Ctrl+C untuk berhenti.${COLOR.reset}\n`);

  let debounceTimer = null;
  fs.watch(targetDir, { recursive: true }, (event, filename) => {
    if (!filename || !/\.(md|txt|json|srt|vtt)$/i.test(filename)) return;
    if (filename.endsWith('.bak')) return;

    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      const full = path.join(targetDir, filename);
      if (fs.existsSync(full)) {
        console.log(`\n${COLOR.blue}Berkas berubah:${COLOR.reset} ${filename}`);
        const content = fs.readFileSync(full, 'utf8');
        const ext = path.extname(filename).toLowerCase();
        const res = (ext === '.srt' || ext === '.vtt') 
          ? checkSubtitle(content, loadConfig(), ext)
          : (ext === '.json')
            ? checkI18nJson(content, loadConfig())
            : checkEyd(content, loadConfig());

        if (res.valid) {
          console.log(`   ${COLOR.green}[OK] EYD V: 0 galat${COLOR.reset}`);
        } else {
          console.log(`   ${COLOR.yellow}[PERINGATAN] EYD V: ${res.errorCount} potensi galat${COLOR.reset}`);
          res.errors.forEach(e => {
            console.log(`     • "${COLOR.red}${e.original}${COLOR.reset}" ➔ "${COLOR.green}${e.suggestion}${COLOR.reset}" (${e.rule})`);
          });
        }
      }
    }, 200);
  });
}

function handleStream() {
  const flags = args.slice(1);
  const formatFlag = flags.find(f => f.startsWith('--format='));
  const modeFlag = flags.find(f => f.startsWith('--mode='));
  const fix = flags.includes('--fix') || flags.includes('-f');
  const format = formatFlag ? formatFlag.split('=')[1].toLowerCase() : 'ndjson';
  if (!['ndjson', 'text', 'captions'].includes(format)) {
    console.error(`${COLOR.red}[GALAT] Format stream harus ndjson, text, atau captions.${COLOR.reset}`);
    process.exit(2);
  }
  const config = loadConfig();
  const mode = modeFlag ? modeFlag.split('=')[1].toLowerCase() : (config.mode || 'general');
  const stream = createEydStream({
    format,
    fix,
    mode,
    ignoreWords: config.ignoreWords || [],
    preferredPronoun: config.preferredPronoun || null
  });
  process.stdin.setEncoding('utf8');
  process.stdin.pipe(stream).pipe(process.stdout);
}

function handleRemotion() {
  try {
    const flags = args.slice(1).filter(a => a.startsWith('-'));
    const target = args.slice(1).find(a => !a.startsWith('-')) || '-';
    const isFix = flags.includes('--fix') || flags.includes('-f');
    const isJson = flags.includes('--json') || isFix;
    const modeFlag = flags.find(f => f.startsWith('--mode='));
    const config = loadConfig();
    const mode = modeFlag ? modeFlag.split('=')[1].toLowerCase() : (config.mode || 'general');
    if (target === '-' && process.stdin.isTTY) {
      throw new Error('Masukkan berkas JSON takarir Remotion atau alirkan melalui stdin.');
    }
    const filePath = target !== '-' ? path.resolve(target) : null;
    const raw = fs.readFileSync(filePath || 0, 'utf8');
    const captions = JSON.parse(raw);
    const result = lintRemotionCaptions(captions, {
      mode,
      ignoreWords: config.ignoreWords || [],
      preferredPronoun: config.preferredPronoun || null
    });

    if (isFix && filePath) {
      fs.writeFileSync(filePath + '.bak', raw, 'utf8');
      fs.writeFileSync(filePath, JSON.stringify(result.captions, null, 2) + '\n', 'utf8');
    }

    if (isFix && !filePath) {
      process.stdout.write(JSON.stringify(result.captions, null, 2) + '\n');
    } else if (isJson) {
      process.stdout.write(JSON.stringify(result, null, 2) + '\n');
    } else {
      console.log(`Pemeriksaan takarir Remotion: ${result.errorCount} temuan per token, ${result.transcriptErrorCount} temuan transkrip utuh.`);
      result.errors.forEach(e => {
        console.log(`  [${e.captionIndex}] (${e.startMs}-${e.endMs} ms) "${e.original}" -> "${e.suggestion}" (${e.rule})`);
      });
      result.transcriptErrors.forEach(e => {
        console.log(`  [transkrip] "${e.original}" -> "${e.suggestion}" (${e.rule})`);
      });
    }
    process.exitCode = isFix ? 0 : (result.valid ? 0 : 1);
  } catch (err) {
    console.error(`[GALAT] ${err.message}`);
    process.exitCode = 2;
  }
}

switch (command) {
  case 'stream':
    handleStream();
    break;
  case 'remotion':
    handleRemotion();
    break;
  case 'academic':
    handleAcademic();
    break;
  case 'check':
    handleCheck();
    break;
  case 'kata':
    handleKata();
    break;
  case 'istilah':
  case 'glosarium':
    handleIstilah();
    break;
  case 'serve':
    handleServe();
    break;
  case 'watch':
    handleWatch();
    break;
  case 'prompt':
    handlePrompt();
    break;
  case 'repl':
    handleRepl();
    break;
  case 'search':
    handleSearch();
    break;
  case 'list':
    handleList();
    break;
  case 'rule':
    handleRule();
    break;
  case 'install':
    handleInstall();
    break;
  case 'hook':
  case 'init-hook':
    handleInitHook();
    break;
  case 'mcp':
    startMcpServer();
    break;
  case '-v':
  case '--version':
    console.log(`eyd-v v${PKG.version}`);
    break;
  case '-h':
  case '--help':
  default:
    printHelp();
    break;
}
