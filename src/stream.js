const { Transform } = require('stream');
const { checkEyd } = require('./linter');

function lintRemotionCaptionItem(caption, options = {}) {
  if (!caption || typeof caption !== 'object' || Array.isArray(caption) || typeof caption.text !== 'string') {
    throw new TypeError('Setiap item takarir Remotion wajib berupa objek dengan properti string text.');
  }

  const leadingMatch = caption.text.match(/^\s*/);
  const trailingMatch = caption.text.match(/\s*$/);
  const leading = leadingMatch ? leadingMatch[0] : '';
  const trailing = trailingMatch ? trailingMatch[0] : '';
  const core = caption.text.slice(leading.length, caption.text.length - trailing.length);

  if (!core) {
    return {
      caption: { ...caption },
      valid: true,
      errorCount: 0,
      errors: []
    };
  }

  const res = checkEyd(core, options);
  return {
    caption: {
      ...caption,
      text: `${leading}${res.correctedText}${trailing}`
    },
    valid: res.valid,
    errorCount: res.errorCount,
    errors: res.errors
  };
}

function lintRemotionCaptions(captions, options = {}) {
  if (!Array.isArray(captions)) {
    throw new TypeError('Takarir Remotion wajib berupa larik objek Caption.');
  }

  const correctedCaptions = [];
  const itemErrors = [];

  captions.forEach((item, index) => {
    const res = lintRemotionCaptionItem(item, options);
    correctedCaptions.push(res.caption);
    if (!res.valid) {
      res.errors.forEach(err => {
        itemErrors.push({
          ...err,
          captionIndex: index,
          startMs: item.startMs ?? null,
          endMs: item.endMs ?? null
        });
      });
    }
  });

  const joined = correctedCaptions.map(c => c.text).join('');
  const transcriptCheck = checkEyd(joined, options);

  return {
    valid: itemErrors.length === 0 && transcriptCheck.valid,
    errorCount: itemErrors.length,
    transcriptErrorCount: transcriptCheck.errorCount,
    errors: itemErrors,
    transcriptErrors: transcriptCheck.errors,
    captions: correctedCaptions
  };
}

function createEydStream(options = {}) {
  const format = options.format || 'ndjson'; // 'ndjson' | 'text' | 'captions'
  const fix = Boolean(options.fix);
  const checkOptions = {
    mode: options.mode || 'general',
    ignoreWords: options.ignoreWords || [],
    preferredPronoun: options.preferredPronoun || null
  };

  let buffer = '';
  let lineIndex = 0;

  function processLine(rawLine) {
    lineIndex += 1;
    const line = rawLine.replace(/\r$/, '');

    if (format === 'text') {
      if (!line) return '\n';
      const res = checkEyd(line, checkOptions);
      return `${fix ? res.correctedText : line}\n`;
    }

    if (!line.trim()) return '';

    if (format === 'captions') {
      let parsed;
      try {
        parsed = JSON.parse(line);
      } catch (err) {
        return JSON.stringify({ line: lineIndex, error: 'INVALID_JSON', message: err.message }) + '\n';
      }
      if (Array.isArray(parsed)) {
        const res = lintRemotionCaptions(parsed, checkOptions);
        return JSON.stringify(fix ? res.captions : { line: lineIndex, ...res }) + '\n';
      }
      const res = lintRemotionCaptionItem(parsed, checkOptions);
      return JSON.stringify(fix ? res.caption : { line: lineIndex, ...res }) + '\n';
    }

    // Default: ndjson
    let text = line;
    let meta = {};
    if (line.trim().startsWith('{')) {
      try {
        const parsed = JSON.parse(line);
        if (parsed && typeof parsed === 'object' && typeof parsed.text === 'string') {
          text = parsed.text;
          const { text: _ignored, ...rest } = parsed;
          meta = rest;
        }
      } catch (_) {
        // Treat malformed brace line as plain text
      }
    }

    const res = checkEyd(text, checkOptions);
    return JSON.stringify({
      line: lineIndex,
      ...meta,
      valid: res.valid,
      errorCount: res.errorCount,
      errors: res.errors,
      correctedText: res.correctedText
    }) + '\n';
  }

  return new Transform({
    decodeStrings: false,
    encoding: 'utf8',
    transform(chunk, encoding, callback) {
      try {
        buffer += typeof chunk === 'string' ? chunk : chunk.toString('utf8');
        const parts = buffer.split('\n');
        buffer = parts.pop() || '';
        for (const part of parts) {
          const out = processLine(part);
          if (out) this.push(out);
        }
        callback();
      } catch (err) {
        callback(err);
      }
    },
    flush(callback) {
      try {
        if (buffer.length > 0) {
          const out = processLine(buffer);
          if (out) this.push(out);
          buffer = '';
        }
        callback();
      } catch (err) {
        callback(err);
      }
    }
  });
}

module.exports = {
  createEydStream,
  lintRemotionCaptionItem,
  lintRemotionCaptions
};
