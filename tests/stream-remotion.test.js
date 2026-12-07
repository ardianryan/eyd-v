const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const { PassThrough } = require('node:stream');
const { createEydStream, lintRemotionCaptions, lintRemotionCaptionItem } = require('../src');
const { createEydServer } = require('../src/server');
const { handleToolCall } = require('../src/mcp-server');

const root = path.resolve(__dirname, '..');
const cli = path.join(root, 'bin/cli.js');
const run = (args, input, cwd) => spawnSync(process.execPath, [cli, ...args], { encoding: 'utf8', input, cwd });

test('lintRemotionCaptions preserves timestamps, metadata, and token leading spaces', () => {
  const captions = [
    { text: 'Dimana', startMs: 0, endMs: 400, timestampMs: 200, confidence: 0.98 },
    { text: ' kita', startMs: 400, endMs: 700, timestampMs: 550, confidence: 0.99 },
    { text: ' praktek', startMs: 700, endMs: 1100, timestampMs: 900, confidence: 0.95, pageBreakAfter: true },
    { text: ' pasca', startMs: 1100, endMs: 1400, timestampMs: 1250, confidence: 0.92 },
    { text: ' sarjana?', startMs: 1400, endMs: 1900, timestampMs: 1650, confidence: 0.94 }
  ];

  const result = lintRemotionCaptions(captions);
  assert.equal(result.valid, false);
  assert.equal(result.errorCount, 2);
  assert.equal(result.captions[0].text, 'Di mana');
  assert.equal(result.captions[0].startMs, 0);
  assert.equal(result.captions[0].endMs, 400);
  assert.equal(result.captions[2].text, ' praktik');
  assert.equal(result.captions[2].pageBreakAfter, true);
  assert.ok(result.transcriptErrors.some(e => e.type === 'BENTUK_TERIKAT' && e.suggestion === 'pascasarjana'));
});

test('lintRemotionCaptionItem and lintRemotionCaptions reject invalid inputs', () => {
  assert.throws(() => lintRemotionCaptions('bukan-larik'), TypeError);
  assert.throws(() => lintRemotionCaptionItem(null), TypeError);
  assert.throws(() => lintRemotionCaptionItem({ startMs: 0 }), TypeError);
});

test('createEydStream transforms text, ndjson, and captions streams chunk-by-chunk', async () => {
  async function collect(stream, chunks) {
    const out = [];
    stream.on('data', d => out.push(d));
    const done = new Promise((resolve, reject) => {
      stream.on('end', () => resolve(out.join('')));
      stream.on('error', reject);
    });
    for (const c of chunks) stream.write(c);
    stream.end();
    return done;
  }

  const textOut = await collect(
    createEydStream({ format: 'text', fix: true }),
    ['Dimana kita ', 'melakukan praktek?\n', 'Analisa selesai.\n']
  );
  assert.equal(textOut, 'Di mana kita melakukan praktik?\nAnalisis selesai.\n');

  const ndjsonOut = await collect(
    createEydStream({ format: 'ndjson' }),
    ['{"id":1,"text":"Saya merubah jadwal"}\n']
  );
  const ndjsonLine = JSON.parse(ndjsonOut.trim());
  assert.equal(ndjsonLine.id, 1);
  assert.equal(ndjsonLine.valid, false);
  assert.equal(ndjsonLine.correctedText, 'Saya mengubah jadwal');

  const capOut = await collect(
    createEydStream({ format: 'captions', fix: true }),
    ['{"text":" praktek","startMs":100,"endMs":500,"timestampMs":300,"confidence":0.9}\n']
  );
  const capObj = JSON.parse(capOut.trim());
  assert.equal(capObj.text, ' praktik');
  assert.equal(capObj.startMs, 100);
  assert.equal(capObj.endMs, 500);
});

test('CLI stream and remotion commands work end-to-end', () => {
  const streamRes = run(['stream', '--format=text', '--fix'], 'Dimana sistem analisa dijalankan?\n');
  assert.equal(streamRes.status, 0, streamRes.stderr);
  assert.equal(streamRes.stdout, 'Di mana sistem analisis dijalankan?\n');

  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'eyd-remotion-'));
  try {
    const file = path.join(dir, 'captions.json');
    const input = [
      { text: 'Dimana', startMs: 0, endMs: 400, timestampMs: 200, confidence: 0.99 },
      { text: ' praktek?', startMs: 400, endMs: 900, timestampMs: 650, confidence: 0.95 }
    ];
    fs.writeFileSync(file, JSON.stringify(input, null, 2));

    const checkRes = run(['remotion', file]);
    assert.equal(checkRes.status, 1);

    const fixRes = run(['remotion', file, '--fix']);
    assert.equal(fixRes.status, 0, fixRes.stderr);
    const updated = JSON.parse(fs.readFileSync(file, 'utf8'));
    assert.equal(updated[0].text, 'Di mana');
    assert.equal(updated[1].text, ' praktik?');
    assert.ok(fs.existsSync(file + '.bak'));
    assert.equal(run(['remotion', path.join(dir, 'missing.json')]).status, 2);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('REST /api/remotion/captions and MCP check_remotion_captions match library results', async () => {
  const captions = [
    { text: 'Analisa', startMs: 0, endMs: 300, timestampMs: 150, confidence: 0.95 },
    { text: ' praktek', startMs: 300, endMs: 700, timestampMs: 500, confidence: 0.97 }
  ];
  const expected = lintRemotionCaptions(captions, { mode: 'marketing' });
  assert.deepEqual(handleToolCall('check_remotion_captions', { captions, domain: 'marketing' }), expected);

  const server = createEydServer();
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const url = `http://127.0.0.1:${server.address().port}/api/remotion/captions`;
  try {
    const res = await fetch(url, {
      method: 'POST',
      body: JSON.stringify({ captions, mode: 'marketing' })
    });
    assert.equal(res.status, 200);
    assert.deepEqual(await res.json(), expected);

    const bad = await fetch(url, { method: 'POST', body: '[]' });
    assert.equal(bad.status, 400);
  } finally {
    server.closeAllConnections();
    await new Promise(resolve => server.close(resolve));
  }
});
