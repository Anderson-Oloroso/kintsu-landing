/**
 * Pure ES Module QR Code Generator (ISO/IEC 18004, Model 2, Byte mode).
 * Zero external dependencies. Supports Versions 1–10 (up to 213 bytes at EC Level M).
 */

const GF_EXP = new Uint8Array(512);
const GF_LOG = new Uint8Array(256);

(() => {
  let x = 1;
  for (let i = 0; i < 255; i++) {
    GF_EXP[i] = x;
    GF_LOG[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i++) {
    GF_EXP[i] = GF_EXP[i - 255];
  }
})();

function gfMul(a, b) {
  if (a === 0 || b === 0) return 0;
  return GF_EXP[GF_LOG[a] + GF_LOG[b]];
}

function rsGeneratorPoly(degree) {
  let poly = [1];
  for (let i = 0; i < degree; i++) {
    const next = new Array(poly.length + 1).fill(0);
    const factor = GF_EXP[i];
    for (let j = 0; j < poly.length; j++) {
      next[j] ^= poly[j];
      next[j + 1] ^= gfMul(poly[j], factor);
    }
    poly = next;
  }
  return poly;
}

function rsComputeRemainder(data, ecCount) {
  const gen = rsGeneratorPoly(ecCount);
  const res = new Uint8Array(ecCount);
  for (let i = 0; i < data.length; i++) {
    const factor = data[i] ^ res[0];
    res.copyWithin(0, 1);
    res[ecCount - 1] = 0;
    if (factor !== 0) {
      for (let j = 0; j < ecCount; j++) {
        res[j] ^= gfMul(gen[j + 1], factor);
      }
    }
  }
  return res;
}

// Version specs for EC Level M (0b00): [version, ecPerBlock, [[numBlocks, dataCodewords], ...]]
const VERSION_SPECS_M = [
  null,
  { v: 1, ec: 10, blocks: [[1, 16]], align: [] },
  { v: 2, ec: 16, blocks: [[1, 28]], align: [6, 18] },
  { v: 3, ec: 26, blocks: [[1, 44]], align: [6, 22] },
  { v: 4, ec: 18, blocks: [[2, 32]], align: [6, 26] },
  { v: 5, ec: 24, blocks: [[2, 43]], align: [6, 30] },
  { v: 6, ec: 16, blocks: [[4, 27]], align: [6, 34] },
  { v: 7, ec: 18, blocks: [[4, 31]], align: [6, 22, 38] },
  { v: 8, ec: 22, blocks: [[2, 38], [2, 39]], align: [6, 24, 42] },
  { v: 9, ec: 22, blocks: [[3, 36], [2, 37]], align: [6, 26, 46] },
  { v: 10, ec: 26, blocks: [[4, 43], [1, 44]], align: [6, 28, 50] },
];

function selectVersion(byteLength) {
  for (let v = 1; v <= 10; v++) {
    const spec = VERSION_SPECS_M[v];
    const totalDataBytes = spec.blocks.reduce((sum, [n, d]) => sum + n * d, 0);
    const charCountBits = v < 10 ? 8 : 16;
    const neededBits = 4 + charCountBits + byteLength * 8;
    if (neededBits <= totalDataBytes * 8) {
      return { spec, totalDataBytes, charCountBits };
    }
  }
  throw new Error(`QR payload too long (${byteLength} bytes; max 213 bytes at Level M).`);
}

function encodeDataCodewords(bytes, totalDataBytes, charCountBits) {
  const bits = [];
  const pushBits = (val, len) => {
    for (let i = len - 1; i >= 0; i--) {
      bits.push((val >>> i) & 1);
    }
  };

  // Mode indicator: Byte (0100)
  pushBits(0b0100, 4);
  // Character count indicator
  pushBits(bytes.length, charCountBits);
  // Payload bytes
  for (let i = 0; i < bytes.length; i++) {
    pushBits(bytes[i], 8);
  }

  const totalBits = totalDataBytes * 8;
  // Terminator (up to 4 zero bits)
  const termLen = Math.min(4, totalBits - bits.length);
  pushBits(0, termLen);

  // Pad to byte boundary
  while (bits.length % 8 !== 0) {
    bits.push(0);
  }

  // Convert bits to bytes
  const codewords = new Uint8Array(totalDataBytes);
  let idx = 0;
  for (let i = 0; i < bits.length; i += 8) {
    let b = 0;
    for (let j = 0; j < 8; j++) {
      b = (b << 1) | bits[i + j];
    }
    codewords[idx++] = b;
  }

  // Pad codewords alternating 0xEC, 0x11
  const padBytes = [0xec, 0x11];
  let padIdx = 0;
  while (idx < totalDataBytes) {
    codewords[idx++] = padBytes[padIdx];
    padIdx ^= 1;
  }

  return codewords;
}

function interleaveBlocks(dataCodewords, spec) {
  const dataBlocks = [];
  const ecBlocks = [];
  let offset = 0;

  for (const [count, dataLen] of spec.blocks) {
    for (let i = 0; i < count; i++) {
      const slice = dataCodewords.slice(offset, offset + dataLen);
      offset += dataLen;
      dataBlocks.push(slice);
      ecBlocks.push(rsComputeRemainder(slice, spec.ec));
    }
  }

  const maxDataLen = Math.max(...dataBlocks.map((b) => b.length));
  const result = [];

  for (let i = 0; i < maxDataLen; i++) {
    for (const block of dataBlocks) {
      if (i < block.length) result.push(block[i]);
    }
  }
  for (let i = 0; i < spec.ec; i++) {
    for (const block of ecBlocks) {
      result.push(block[i]);
    }
  }

  return result;
}

function bchFormatBits(ecLevelBits, maskPattern) {
  const data = (ecLevelBits << 3) | maskPattern;
  let rem = data << 10;
  const poly = 0x537;
  for (let i = 4; i >= 0; i--) {
    if (rem & (1 << (i + 10))) {
      rem ^= poly << i;
    }
  }
  return ((data << 10) | rem) ^ 0x5412;
}

function bchVersionBits(version) {
  let rem = version << 12;
  const poly = 0x1f25;
  for (let i = 5; i >= 0; i--) {
    if (rem & (1 << (i + 12))) {
      rem ^= poly << i;
    }
  }
  return (version << 12) | rem;
}

function buildBaseMatrix(spec) {
  const size = spec.v * 4 + 17;
  const modules = Array.from({ length: size }, () => new Uint8Array(size));
  const isFunc = Array.from({ length: size }, () => new Uint8Array(size));

  const setFunc = (r, c, dark) => {
    if (r >= 0 && r < size && c >= 0 && c < size) {
      modules[r][c] = dark ? 1 : 0;
      isFunc[r][c] = 1;
    }
  };

  const drawFinder = (top, left) => {
    for (let dr = -1; dr <= 7; dr++) {
      for (let dc = -1; dc <= 7; dc++) {
        const r = top + dr;
        const c = left + dc;
        if (r < 0 || r >= size || c < 0 || c >= size) continue;
        const inOuter = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
        const onBorder = dr === 0 || dr === 6 || dc === 0 || dc === 6;
        const inCenter = dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4;
        setFunc(r, c, inOuter && (onBorder || inCenter));
      }
    }
  };

  drawFinder(0, 0);
  drawFinder(0, size - 7);
  drawFinder(size - 7, 0);

  // Timing patterns
  for (let i = 8; i < size - 8; i++) {
    const dark = i % 2 === 0;
    setFunc(6, i, dark);
    setFunc(i, 6, dark);
  }

  // Alignment patterns
  const centers = spec.align;
  for (const r of centers) {
    for (const c of centers) {
      const overlapsFinder =
        (r <= 8 && c <= 8) ||
        (r <= 8 && c >= size - 9) ||
        (r >= size - 9 && c <= 8);
      if (overlapsFinder) continue;
      for (let dr = -2; dr <= 2; dr++) {
        for (let dc = -2; dc <= 2; dc++) {
          const dist = Math.max(Math.abs(dr), Math.abs(dc));
          setFunc(r + dr, c + dc, dist !== 1);
        }
      }
    }
  }

  // Reserve format info areas
  for (let i = 0; i <= 8; i++) {
    if (i !== 6) {
      isFunc[8][i] = 1;
      isFunc[i][8] = 1;
    }
  }
  for (let i = 0; i < 8; i++) {
    isFunc[8][size - 1 - i] = 1;
  }
  for (let i = 0; i < 7; i++) {
    isFunc[size - 1 - i][8] = 1;
  }
  // Dark module
  setFunc(size - 8, 8, true);

  // Version info for Version >= 7
  if (spec.v >= 7) {
    const bits = bchVersionBits(spec.v);
    for (let i = 0; i < 18; i++) {
      const dark = ((bits >>> i) & 1) === 1;
      const a = Math.floor(i / 3);
      const b = size - 11 + (i % 3);
      setFunc(a, b, dark);
      setFunc(b, a, dark);
    }
  }

  return { size, modules, isFunc };
}

function placeDataBits(size, modules, isFunc, codewords) {
  let bitIndex = 0;
  const totalBits = codewords.length * 8;
  let upward = true;

  for (let right = size - 1; right >= 1; right -= 2) {
    if (right === 6) right = 5;
    for (let vert = 0; vert < size; vert++) {
      const r = upward ? size - 1 - vert : vert;
      for (let j = 0; j < 2; j++) {
        const c = right - j;
        if (isFunc[r][c]) continue;
        let dark = 0;
        if (bitIndex < totalBits) {
          dark = (codewords[bitIndex >>> 3] >>> (7 - (bitIndex & 7))) & 1;
        }
        modules[r][c] = dark;
        bitIndex++;
      }
    }
    upward = !upward;
  }
}

function applyMaskAndFormat(base, maskPattern) {
  const { size, modules: src, isFunc } = base;
  const mat = src.map((row) => new Uint8Array(row));

  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (isFunc[r][c]) continue;
      let invert = false;
      switch (maskPattern) {
        case 0: invert = (r + c) % 2 === 0; break;
        case 1: invert = r % 2 === 0; break;
        case 2: invert = c % 3 === 0; break;
        case 3: invert = (r + c) % 3 === 0; break;
        case 4: invert = (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0; break;
        case 5: invert = ((r * c) % 2) + ((r * c) % 3) === 0; break;
        case 6: invert = (((r * c) % 2) + ((r * c) % 3)) % 2 === 0; break;
        case 7: invert = (((r + c) % 2) + ((r * c) % 3)) % 2 === 0; break;
      }
      if (invert) mat[r][c] ^= 1;
    }
  }

  // Write format info (EC Level M = 0b00)
  const format = bchFormatBits(0b00, maskPattern);
  for (let i = 0; i <= 5; i++) mat[8][i] = (format >>> (14 - i)) & 1;
  mat[8][7] = (format >>> 8) & 1;
  mat[8][8] = (format >>> 7) & 1;
  mat[7][8] = (format >>> 6) & 1;
  for (let i = 9; i < 15; i++) mat[14 - i][8] = (format >>> (14 - i)) & 1;

  for (let i = 0; i < 8; i++) mat[8][size - 1 - i] = (format >>> i) & 1;
  for (let i = 0; i < 7; i++) mat[size - 1 - i][8] = (format >>> (14 - i)) & 1;
  mat[size - 8][8] = 1;

  return mat;
}

function computePenalty(mat) {
  const n = mat.length;
  let penalty = 0;

  // N1: adjacent same-color modules in rows/cols
  for (let r = 0; r < n; r++) {
    let runColor = mat[r][0];
    let runLen = 1;
    for (let c = 1; c < n; c++) {
      if (mat[r][c] === runColor) {
        runLen++;
      } else {
        if (runLen >= 5) penalty += 3 + (runLen - 5);
        runColor = mat[r][c];
        runLen = 1;
      }
    }
    if (runLen >= 5) penalty += 3 + (runLen - 5);
  }
  for (let c = 0; c < n; c++) {
    let runColor = mat[0][c];
    let runLen = 1;
    for (let r = 1; r < n; r++) {
      if (mat[r][c] === runColor) {
        runLen++;
      } else {
        if (runLen >= 5) penalty += 3 + (runLen - 5);
        runColor = mat[r][c];
        runLen = 1;
      }
    }
    if (runLen >= 5) penalty += 3 + (runLen - 5);
  }

  // N2: 2x2 blocks
  for (let r = 0; r < n - 1; r++) {
    for (let c = 0; c < n - 1; c++) {
      const v = mat[r][c];
      if (v === mat[r][c + 1] && v === mat[r + 1][c] && v === mat[r + 1][c + 1]) {
        penalty += 3;
      }
    }
  }

  // N4: dark/light balance
  let darkCount = 0;
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if (mat[r][c]) darkCount++;
    }
  }
  const ratio = Math.abs((darkCount * 100) / (n * n) - 50);
  penalty += Math.floor(ratio / 5) * 10;

  return penalty;
}

/**
 * Generates a 2D QR module matrix (Uint8Array[]) for the given text.
 * @param {string} text
 * @returns {{ matrix: Uint8Array[], size: number, version: number }}
 */
export function generateQrMatrix(text) {
  const bytes = new TextEncoder().encode(String(text));
  const { spec, totalDataBytes, charCountBits } = selectVersion(bytes.length);
  const dataCodewords = encodeDataCodewords(bytes, totalDataBytes, charCountBits);
  const interleaved = interleaveBlocks(dataCodewords, spec);
  const base = buildBaseMatrix(spec);
  placeDataBits(base.size, base.modules, base.isFunc, interleaved);

  let bestMatrix = null;
  let bestPenalty = Infinity;
  for (let mask = 0; mask < 8; mask++) {
    const candidate = applyMaskAndFormat(base, mask);
    const score = computePenalty(candidate);
    if (score < bestPenalty) {
      bestPenalty = score;
      bestMatrix = candidate;
    }
  }

  return { matrix: bestMatrix, size: base.size, version: spec.v };
}

/**
 * Renders a crisp, scannable inline SVG QR code for the given text.
 * @param {string} text
 * @param {object} [options]
 * @param {number} [options.margin=4] Quiet zone in modules
 * @param {string} [options.dark='#0D0C0F'] Dark module color
 * @param {string} [options.light='#FAF7F2'] Background color
 * @param {string} [options.label='Código QR de descarga del APK de Kintsu'] ARIA label
 * @returns {string}
 */
export function renderQrSvg(text, options = {}) {
  const {
    margin = 4,
    dark = '#0D0C0F',
    light = '#FAF7F2',
    label = 'Código QR de descarga del APK de Kintsu',
  } = options;

  const { matrix, size } = generateQrMatrix(text);
  const total = size + margin * 2;
  const parts = [];

  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (matrix[r][c]) {
        parts.push(`M${c + margin},${r + margin}h1v1h-1z`);
      }
    }
  }

  const safeLabel = String(label).replace(/"/g, '&quot;');
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${total} ${total}" role="img" aria-label="${safeLabel}" shape-rendering="crispEdges" class="qr-svg">`,
    `<rect width="${total}" height="${total}" fill="${light}" rx="2"/>`,
    `<path d="${parts.join('')}" fill="${dark}"/>`,
    `</svg>`,
  ].join('');
}

export default renderQrSvg;
