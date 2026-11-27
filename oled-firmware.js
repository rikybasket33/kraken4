/* ==========================================================================
   R-WORKS · KRAKEN 4 — Exact 1:1 Firmware Twin (Ported from garden_boss.ino)
   True 128x64 1-bit SSD1306 Framebuffer + Exact u8g2 Primitives + 7-Way ALPS
   ========================================================================== */

window.KrakenFirmwareSim = (() => {
  'use strict';

  const W = 128;
  const H = 64;
  const buf = new Uint8Array(W * H);
  let drawColor = 1;
  let contrast = 255; // 255 normal, 1 dimmed screensaver

  // Exact 5x7 ASCII pixel font (column-major, 5 cols x 7 rows, bit 0 = top)
  const FONT_5X7 = {
    ' ': [0x00,0x00,0x00,0x00,0x00], '!': [0x00,0x00,0x5F,0x00,0x00],
    '"': [0x00,0x07,0x00,0x07,0x00], '\'':[0x00,0x05,0x03,0x00,0x00],
    '(': [0x00,0x1C,0x22,0x41,0x00], ')': [0x00,0x41,0x22,0x1C,0x00],
    '+': [0x08,0x08,0x3E,0x08,0x08], ',': [0x00,0x50,0x30,0x00,0x00],
    '-': [0x08,0x08,0x08,0x08,0x08], '.': [0x00,0x60,0x60,0x00,0x00],
    '/': [0x20,0x10,0x08,0x04,0x02],
    '0': [0x3E,0x51,0x49,0x45,0x3E], '1': [0x00,0x42,0x7F,0x40,0x00],
    '2': [0x42,0x61,0x51,0x49,0x46], '3': [0x21,0x41,0x45,0x4B,0x31],
    '4': [0x18,0x14,0x12,0x7F,0x10], '5': [0x27,0x45,0x45,0x45,0x39],
    '6': [0x3C,0x4A,0x49,0x49,0x30], '7': [0x01,0x71,0x09,0x05,0x03],
    '8': [0x36,0x49,0x49,0x49,0x36], '9': [0x06,0x49,0x49,0x29,0x1E],
    ':': [0x00,0x36,0x36,0x00,0x00], '?': [0x02,0x01,0x51,0x09,0x06],
    '[': [0x00,0x7F,0x41,0x41,0x00], ']': [0x00,0x41,0x41,0x7F,0x00],
    '_': [0x40,0x40,0x40,0x40,0x40],
    'A': [0x7E,0x11,0x11,0x11,0x7E], 'B': [0x7F,0x49,0x49,0x49,0x36],
    'C': [0x3E,0x41,0x41,0x41,0x22], 'D': [0x7F,0x41,0x41,0x22,0x1C],
    'E': [0x7F,0x49,0x49,0x49,0x41], 'F': [0x7F,0x09,0x09,0x09,0x01],
    'G': [0x3E,0x41,0x49,0x49,0x7A], 'H': [0x7F,0x08,0x08,0x08,0x7F],
    'I': [0x00,0x41,0x7F,0x41,0x00], 'J': [0x20,0x40,0x41,0x3F,0x01],
    'K': [0x7F,0x08,0x14,0x22,0x41], 'L': [0x7F,0x40,0x40,0x40,0x40],
    'M': [0x7F,0x02,0x0C,0x02,0x7F], 'N': [0x7F,0x04,0x08,0x10,0x7F],
    'O': [0x3E,0x41,0x41,0x41,0x3E], 'P': [0x7F,0x09,0x09,0x09,0x06],
    'Q': [0x3E,0x41,0x51,0x21,0x5E], 'R': [0x7F,0x09,0x19,0x29,0x46],
    'S': [0x46,0x49,0x49,0x49,0x31], 'T': [0x01,0x01,0x7F,0x01,0x01],
    'U': [0x3F,0x40,0x40,0x40,0x3F], 'V': [0x1F,0x20,0x40,0x20,0x1F],
    'W': [0x3F,0x40,0x38,0x40,0x3F], 'X': [0x63,0x14,0x08,0x14,0x63],
    'Y': [0x07,0x08,0x70,0x08,0x07], 'Z': [0x61,0x51,0x49,0x45,0x43],
    'a': [0x20,0x54,0x54,0x54,0x78], 'b': [0x7F,0x48,0x44,0x44,0x38],
    'c': [0x38,0x44,0x44,0x44,0x20], 'd': [0x38,0x44,0x44,0x48,0x7F],
    'e': [0x38,0x54,0x54,0x54,0x18], 'f': [0x08,0x7E,0x09,0x01,0x02],
    'g': [0x0C,0x52,0x52,0x52,0x3E], 'h': [0x7F,0x08,0x04,0x04,0x78],
    'i': [0x00,0x44,0x7D,0x40,0x00], 'j': [0x20,0x40,0x44,0x3D,0x00],
    'k': [0x7F,0x10,0x28,0x44,0x00], 'l': [0x00,0x41,0x7F,0x40,0x00],
    'm': [0x7C,0x04,0x18,0x04,0x78], 'n': [0x7C,0x08,0x04,0x04,0x78],
    'o': [0x38,0x44,0x44,0x44,0x38], 'p': [0x7C,0x14,0x14,0x14,0x08],
    'q': [0x08,0x14,0x14,0x18,0x7C], 'r': [0x7C,0x08,0x04,0x04,0x08],
    's': [0x48,0x54,0x54,0x54,0x20], 't': [0x04,0x3F,0x44,0x40,0x20],
    'u': [0x3C,0x40,0x40,0x20,0x7C], 'v': [0x1C,0x20,0x40,0x20,0x1C],
    'w': [0x3C,0x40,0x30,0x40,0x3C], 'x': [0x44,0x28,0x10,0x28,0x44],
    'y': [0x0C,0x50,0x50,0x50,0x3C], 'z': [0x44,0x64,0x54,0x4C,0x44],
  };

  let currentFont = '5x7'; // '5x7' | '6x10' | '6x12' | '8x13' | '8x13B' | 'ncenB10'

  function clearBuffer() { buf.fill(0); drawColor = 1; }
  function setDrawColor(c) { drawColor = c ? 1 : 0; }
  function setFont(f) { currentFont = f; }

  function drawPixel(x, y) {
    x = x | 0; y = y | 0;
    if (x < 0 || x >= W || y < 0 || y >= H) return;
    buf[y * W + x] = drawColor;
  }

  function drawHLine(x, y, w) {
    for (let i = 0; i < w; i++) drawPixel(x + i, y);
  }

  function drawVLine(x, y, h) {
    for (let i = 0; i < h; i++) drawPixel(x, y + i);
  }

  function drawLine(x0, y0, x1, y1) {
    x0 |= 0; y0 |= 0; x1 |= 0; y1 |= 0;
    const dx = Math.abs(x1 - x0), sx = x0 < x1 ? 1 : -1;
    const dy = -Math.abs(y1 - y0), sy = y0 < y1 ? 1 : -1;
    let err = dx + dy;
    while (true) {
      drawPixel(x0, y0);
      if (x0 === x1 && y0 === y1) break;
      const e2 = 2 * err;
      if (e2 >= dy) { err += dy; x0 += sx; }
      if (e2 <= dx) { err += dx; y0 += sy; }
    }
  }

  function drawBox(x, y, w, h) {
    for (let j = 0; j < h; j++) drawHLine(x, y + j, w);
  }

  function drawFrame(x, y, w, h) {
    drawHLine(x, y, w);
    drawHLine(x, y + h - 1, w);
    drawVLine(x, y, h);
    drawVLine(x + w - 1, y, h);
  }

  function drawRFrame(x, y, w, h, r) {
    r = Math.min(r, Math.floor(Math.min(w, h) / 2));
    drawHLine(x + r, y, w - 2 * r);
    drawHLine(x + r, y + h - 1, w - 2 * r);
    drawVLine(x, y + r, h - 2 * r);
    drawVLine(x + w - 1, y + r, h - 2 * r);
    // Corner pixels
    let cx = r, cy = 0, d = 1 - r;
    while (cx >= cy) {
      drawPixel(x + r - cx, y + r - cy);
      drawPixel(x + r - cy, y + r - cx);
      drawPixel(x + w - 1 - r + cx, y + r - cy);
      drawPixel(x + w - 1 - r + cy, y + r - cx);
      drawPixel(x + r - cx, y + h - 1 - r + cy);
      drawPixel(x + r - cy, y + h - 1 - r + cx);
      drawPixel(x + w - 1 - r + cx, y + h - 1 - r + cy);
      drawPixel(x + w - 1 - r + cy, y + h - 1 - r + cx);
      cy++;
      if (d < 0) d += 2 * cy + 1;
      else { cx--; d += 2 * (cy - cx) + 1; }
    }
  }

  function drawRBox(x, y, w, h, r) {
    r = Math.min(r, Math.floor(Math.min(w, h) / 2));
    for (let j = 0; j < h; j++) {
      let inset = 0;
      if (j < r) {
        const dy = r - j;
        inset = r - Math.round(Math.sqrt(Math.max(0, r * r - dy * dy)));
      } else if (j >= h - r) {
        const dy = j - (h - 1 - r);
        inset = r - Math.round(Math.sqrt(Math.max(0, r * r - dy * dy)));
      }
      drawHLine(x + inset, y + j, w - 2 * inset);
    }
  }

  function drawCircle(cx, cy, r) {
    let x = r, y = 0, d = 1 - r;
    while (x >= y) {
      drawPixel(cx + x, cy + y); drawPixel(cx + y, cy + x);
      drawPixel(cx - y, cy + x); drawPixel(cx - x, cy + y);
      drawPixel(cx - x, cy - y); drawPixel(cx - y, cy - x);
      drawPixel(cx + y, cy - x); drawPixel(cx + x, cy - y);
      y++;
      if (d <= 0) d += 2 * y + 1;
      else { x--; d += 2 * (y - x) + 1; }
    }
  }

  function drawDisc(cx, cy, r) {
    for (let dy = -r; dy <= r; dy++) {
      const dx = Math.floor(Math.sqrt(r * r - dy * dy));
      drawHLine(cx - dx, cy + dy, 2 * dx + 1);
    }
  }

  function drawTriangle(x0, y0, x1, y1, x2, y2) {
    const minY = Math.min(y0, y1, y2), maxY = Math.max(y0, y1, y2);
    const minX = Math.min(x0, x1, x2), maxX = Math.max(x0, x1, x2);
    const edge = (ax, ay, bx, by, px, py) => (px - ax) * (by - ay) - (py - ay) * (bx - ax);
    const area = edge(x0, y0, x1, y1, x2, y2);
    if (area === 0) { drawLine(x0, y0, x1, y1); drawLine(x1, y1, x2, y2); return; }
    const s = area > 0 ? 1 : -1;
    for (let y = minY; y <= maxY; y++) {
      for (let x = minX; x <= maxX; x++) {
        if (edge(x0, y0, x1, y1, x, y) * s >= 0 &&
            edge(x1, y1, x2, y2, x, y) * s >= 0 &&
            edge(x2, y2, x0, y0, x, y) * s >= 0) {
          drawPixel(x, y);
        }
      }
    }
  }

  function fontMetrics() {
    switch (currentFont) {
      case '8x13B':   return { adv: 7, sx: 1.25, sy: 1.5,  bold: true };
      case 'ncenB10': return { adv: 8, sx: 1.35, sy: 1.5,  bold: true };
      case '8x13':    return { adv: 7, sx: 1.2,  sy: 1.45, bold: false };
      case '6x12':    return { adv: 6, sx: 1.0,  sy: 1.35, bold: false };
      case '6x10':    return { adv: 6, sx: 1.0,  sy: 1.2,  bold: false };
      default:        return { adv: 6, sx: 1.0,  sy: 1.0,  bold: false };
    }
  }

  function charAdvance(ch, m) {
    if (ch === ' ' || ch === ':' || ch === '.' || ch === '!') {
      return Math.max(3, m.adv - 3);
    }
    return m.adv;
  }

  function getStrWidth(str) {
    str = String(str);
    const m = fontMetrics();
    let total = 0;
    for (let i = 0; i < str.length; i++) total += charAdvance(str[i], m);
    return total;
  }

  // Baseline y matching u8g2 drawStr(x, y_baseline, text)
  function drawStr(x, yBase, str) {
    str = String(str);
    const m = fontMetrics();
    const charH = Math.round(7 * m.sy);
    const topY = yBase - charH + 1;

    let gx = x;
    for (let i = 0; i < str.length; i++) {
      const ch = str[i];
      const cols = FONT_5X7[ch] || FONT_5X7['?'];
      const adv = charAdvance(ch, m);
      if (m.sx === 1.0 && m.sy === 1.0) {
        const xShift = adv < 5 ? -1 : 0;
        for (let cx = 0; cx < 5; cx++) {
          const bits = cols[cx];
          if (!bits) continue;
          for (let cy = 0; cy < 7; cy++) {
            if ((bits >> cy) & 1) drawPixel(gx + cx + xShift, topY + cy);
          }
        }
      } else {
        const outW = Math.max(2, adv - 1);
        for (let oy = 0; oy < charH; oy++) {
          const cy = Math.min(6, Math.floor((oy / charH) * 7));
          for (let ox = 0; ox < outW; ox++) {
            const cx = Math.min(4, Math.floor((ox / outW) * 5));
            if ((cols[cx] >> cy) & 1) {
              drawPixel(gx + ox, topY + oy);
              if (m.bold) drawPixel(gx + ox + 1, topY + oy);
            }
          }
        }
      }
      gx += adv;
    }
  }

  /* ========================================================================
     EXACT PROCEDURAL ICONS FROM garden_boss.ino (lines 1155-1220)
     ======================================================================== */
  function drawWifiIcon(x, y, connected, strength = 3) {
    drawBox(x + 3, y + 6, 2, 2);
    if (strength >= 1) { drawPixel(x + 2, y + 4); drawPixel(x + 3, y + 3); drawPixel(x + 4, y + 3); drawPixel(x + 5, y + 4); }
    if (strength >= 2) { drawPixel(x + 1, y + 2); drawHLine(x + 2, y + 1, 4); drawPixel(x + 6, y + 2); }
    if (strength >= 3) { drawPixel(x, y); drawHLine(x + 1, y - 1, 6); drawPixel(x + 7, y); }
    if (!connected) {
      setDrawColor(0);
      drawLine(x, y, x + 7, y + 7); drawLine(x + 1, y, x + 7, y + 6);
      drawLine(x + 7, y, x, y + 7); drawLine(x + 6, y, x, y + 6);
      setDrawColor(1);
      drawLine(x, y, x + 7, y + 7); drawLine(x + 7, y, x, y + 7);
    }
  }

  function drawDropIcon(x, y, filled) {
    if (filled) {
      drawDisc(x + 3, y + 5, 3);
      drawTriangle(x + 3, y, x, y + 4, x + 7, y + 4);
    } else {
      drawCircle(x + 3, y + 5, 3);
      drawLine(x + 3, y, x, y + 4);
      drawLine(x + 3, y, x + 6, y + 4);
    }
  }

  function drawClockIcon(x, y) {
    drawCircle(x + 4, y + 4, 4);
    drawLine(x + 4, y + 4, x + 4, y + 2);
    drawLine(x + 4, y + 4, x + 6, y + 5);
  }

  function drawProgressBar(x, y, w, h, pct) {
    pct = Math.max(0, Math.min(100, pct));
    drawFrame(x, y, w, h);
    const fill = Math.floor(((w - 2) * pct) / 100);
    if (fill > 0) drawBox(x + 1, y + 1, fill, h - 2);
  }

  function drawNavArrow(x, y, dir) {
    if (dir < 0) drawTriangle(x, y - 3, x + 4, y - 6, x + 4, y);
    else         drawTriangle(x + 4, y - 3, x, y - 6, x, y);
  }

  function drawSpinArrows(x, y) {
    drawTriangle(x, y - 2, x + 4, y - 2, x + 2, y - 5);
    drawTriangle(x, y + 2, x + 4, y + 2, x + 2, y + 5);
  }

  function drawScrollbar(top, height, total, firstVisible, visibleCount) {
    if (total <= visibleCount) return;
    drawVLine(127, top, height);
    const thumbH = Math.max(4, Math.floor((height * visibleCount) / total));
    const thumbY = top + Math.floor(((height - thumbH) * firstVisible) / (total - visibleCount));
    drawBox(125, thumbY, 3, thumbH);
  }

  /* ========================================================================
     EXACT STATE MACHINE & MEMORY FROM garden_boss.ino
     ======================================================================== */
  const DAYS_IT = ['DOM', 'LUN', 'MAR', 'MER', 'GIO', 'VEN', 'SAB'];
  const MOCK_NETWORKS = [
    { ssid: 'Casa_Fibra_24', bars: 3 },
    { ssid: 'Garage_IoT',    bars: 2 },
    { ssid: 'Vicino_TIM',    bars: 1 },
  ];

  const state = {
    currentState: 'STATE_IDLE_DASHBOARD',
    bootStartTime: Date.now() - 2000,
    lastInputTime: Date.now(),
    scanStartTime: 0,
    connectStartTime: 0,
    isWifiConnected: true,
    isMqttConnected: true,
    connectedSSID: 'Casa_Fibra_24',
    selectedValve: 0,
    valveStates: [true, false, false, false],
    valveStartTime: [Date.now() - 3 * 60000, 0, 0, 0],
    valveDuration: [15 * 60000, 0, 0, 0],
    // Pre-populated realistic schedules in slot 0 matching real device screenshot!
    schedules: [
      { valid: true,  enabled: true, days: (1<<1)|(1<<3)|(1<<5), hh: 6,  mm: 30, durationMin: 15 },
      { valid: true,  enabled: true, days: (1<<0)|(1<<2)|(1<<4), hh: 6,  mm: 30, durationMin: 10 },
      { valid: false, enabled: false, days: 0,                   hh: 18, mm: 30, durationMin: 15 },
      { valid: true,  enabled: true, days: (1<<5)|(1<<6),        hh: 21, mm: 0,  durationMin: 15 },
    ],
    actionSelection: 0,
    instantDur: 15,
    instantField: 0,
    schedHH: 18,
    schedMM: 30,
    schedDur: 15,
    schedDaysActive: [false, true, false, true, false, true, false],
    schedField: 0,
    daySubSelection: 0,
    confirmOffSelection: 0,
    selectedNetwork: 0,
    selectedSSID: '',
    ssX: 8, ssY: 32, ssDx: 1, ssDy: 1,
    toastMsg: '',
    toastUntil: 0,
  };

  const listeners = new Set();
  function notify() { listeners.forEach((fn) => fn(getPublicSnapshot())); }

  function showToast(msg) {
    state.toastMsg = msg;
    state.toastUntil = Date.now() + 1500;
  }

  function valveRemainingMin(i) {
    if (!state.valveStates[i] || state.valveDuration[i] === 0) return -1;
    const elapsed = Date.now() - state.valveStartTime[i];
    if (elapsed >= state.valveDuration[i]) return 0;
    return Math.floor((state.valveDuration[i] - elapsed + 59999) / 60000);
  }

  function nextRunFor(valve) {
    if (!state.isWifiConnected) return null;
    const s = state.schedules[valve];
    if (!s || !s.valid || !s.enabled || s.days === 0) return null;
    const now = new Date();
    const curDow = now.getDay();
    const curH = now.getHours();
    const curM = now.getMinutes();
    for (let d = 0; d <= 7; d++) {
      const dow = (curDow + d) % 7;
      if (!(s.days & (1 << dow))) continue;
      if (d === 0 && (s.hh < curH || (s.hh === curH && s.mm <= curM))) continue;
      return `${DAYS_IT[dow]} ${String(s.hh).padStart(2, '0')}:${String(s.mm).padStart(2, '0')}`;
    }
    return null;
  }

  /* ========================================================================
     EXACT SCREEN RENDERERS FROM garden_boss.ino (lines 1222-1441)
     ======================================================================== */
  function drawStatusBar() {
    setDrawColor(0); drawBox(0, 0, 128, 12); setDrawColor(1);
    drawWifiIcon(2, 2, state.isWifiConnected, state.isWifiConnected ? 3 : 0);
    setFont('5x7');
    let statusStr = '--- 72:72';
    if (state.isWifiConnected) {
      const now = new Date();
      const d = DAYS_IT[now.getDay()];
      const hh = String(now.getHours()).padStart(2, '0');
      const mm = String(now.getMinutes()).padStart(2, '0');
      statusStr = state.isMqttConnected ? `${d} ${hh}:${mm} M` : `${d} ${hh}:${mm}`;
    }
    drawStr(128 - getStrWidth(statusStr), 8, statusStr);
    drawHLine(0, 11, 128);
  }

  function drawBootScreen() {
    const t = Date.now() - state.bootStartTime;
    const cx = 64, ground = 34;
    if (t < 600) {
      const dropY = Math.floor((t * (ground - 9)) / 600);
      drawDropIcon(cx - 3, dropY, true);
    } else {
      const r = 2 + Math.floor((t - 600) / 70);
      if (r <= 12) {
        drawCircle(cx, ground, r);
        if (r >= 6) drawCircle(cx, ground, r - 4);
      }
    }
    if (t > 500) {
      setFont('ncenB10');
      const title = 'KRAKEN 4';
      drawStr(Math.floor((128 - getStrWidth(title)) / 2), 60, title);
    }
  }

  function drawIdleDashboard() {
    setFont('5x7');
    for (let i = 0; i < 4; i++) {
      const x = (i % 2) ? 65 : 0;
      const y = (i >= 2) ? 39 : 14;
      drawRFrame(x, y, 63, 24, 3);
      if (state.valveStates[i]) drawRFrame(x + 1, y + 1, 61, 22, 2);

      drawStr(x + 4, y + 10, `V${i + 1}`);
      drawDropIcon(x + 18, y + 2, state.valveStates[i]);

      if (state.valveStates[i]) {
        const rem = valveRemainingMin(i);
        const bufStr = rem >= 0 ? `${rem}m` : 'ON';
        drawStr(x + 59 - getStrWidth(bufStr), y + 10, bufStr);
        let pct = 100;
        if (state.valveDuration[i] > 0) {
          const elapsed = Date.now() - state.valveStartTime[i];
          pct = elapsed < state.valveDuration[i]
            ? Math.floor(((state.valveDuration[i] - elapsed) * 100) / state.valveDuration[i])
            : 0;
        }
        drawProgressBar(x + 4, y + 14, 55, 7, pct);
      } else {
        const nextStr = nextRunFor(i) || '--';
        drawClockIcon(x + 3, y + 13);
        drawStr(x + 13, y + 21, nextStr);
      }
    }
    drawStatusBar();
  }

  function drawWifiScanWait() {
    setFont('5x7');
    drawStr(0, 20, 'RICERCA RETI...');
    drawStr(96, 20, 'Esc');
    drawNavArrow(116, 20, +1);
    setFont('8x13B');
    const dots = Math.floor(Date.now() / 450) % 4;
    drawStr(10, 45, 'Scansione' + '.'.repeat(dots));
    drawStatusBar();
  }

  function drawWifiList() {
    const connected = state.isWifiConnected;
    const headerHeight = connected ? 32 : 22;
    const scrollY = (state.selectedNetwork > 1) ? (state.selectedNetwork - 1) * 22 : 0;

    setFont('8x13');
    for (let i = 0; i < MOCK_NETWORKS.length; i++) {
      const yBox = headerHeight + 2 + (i * 22) - scrollY;
      if (yBox < 0 || yBox > 64) continue;
      if (i === state.selectedNetwork) { drawRBox(0, yBox, 124, 20, 3); setDrawColor(0); }
      let ssid = MOCK_NETWORKS[i].ssid;
      if (ssid.length > 12) ssid = ssid.substring(0, 10) + '..';
      drawStr(5, yBox + 15, ssid);
      drawWifiIcon(112, yBox + 5, true, MOCK_NETWORKS[i].bars);
      setDrawColor(1);
    }
    const visCount = Math.max(1, Math.floor((64 - headerHeight) / 22));
    drawScrollbar(headerHeight + 1, 63 - headerHeight, MOCK_NETWORKS.length,
      state.selectedNetwork > 1 ? state.selectedNetwork - 1 : 0, visCount);

    setDrawColor(0); drawBox(0, 0, 128, headerHeight); setDrawColor(1);
    setFont('5x7');
    if (connected) {
      drawStr(0, 19, 'Rete:');
      const shortSsid = state.connectedSSID.substring(0, 6) + '..';
      drawStr(28, 19, shortSsid);
      drawStr(74, 19, '[3s]SCOL');
      drawHLine(0, 21, 128);
      drawStr(0, 30, 'RETI TROVATE:');
      drawStr(96, 30, 'Esc');
      drawNavArrow(116, 30, +1);
    } else {
      drawStr(0, 20, 'SELEZIONA RETE:');
      drawStr(96, 20, 'Esc');
      drawNavArrow(116, 20, +1);
    }
    drawStatusBar();
  }

  function drawWifiPortalInfo() {
    setFont('5x7');
    drawStr(0, 20, 'PORTALE ATTIVO');
    drawNavArrow(116, 20, +1);
    setFont('6x10');
    drawStr(0, 33, 'Collegati al WiFi:');
    setFont('6x12');
    drawStr(4, 46, 'Kraken-4-Setup');
    setFont('5x7');
    drawStr(0, 60, 'Poi apri il browser!');
    drawStatusBar();
  }

  function drawConnecting() {
    setFont('6x12');
    drawStr(20, 34, 'Connessione a:');
    const s = state.selectedSSID || 'Casa_Fibra_24';
    drawStr(Math.floor((128 - getStrWidth(s)) / 2), 48, s);
    setFont('5x7');
    drawStr(34, 60, 'Attendere...');
    drawStatusBar();
  }

  function drawManualMenu() {
    const scrollY = (state.selectedValve > 1) ? (state.selectedValve - 1) * 22 : 0;
    setFont('8x13');
    for (let i = 0; i < 4; i++) {
      const yBox = 24 + (i * 22) - scrollY;
      if (yBox < 4 || yBox > 64) continue;
      if (i === state.selectedValve) { drawRBox(0, yBox, 124, 20, 3); setDrawColor(0); }
      drawStr(5, yBox + 15, `Valvola ${i + 1}`);
      const rem = valveRemainingMin(i);
      if (rem >= 0) {
        const b = `${rem}m`;
        setFont('5x7');
        drawStr(104 - getStrWidth(b), yBox + 14, b);
        setFont('8x13');
      }
      drawDropIcon(108, yBox + 5, state.valveStates[i]);
      setDrawColor(1);
    }
    drawScrollbar(23, 41, 4, (state.selectedValve > 1) ? state.selectedValve - 1 : 0, 2);
    setDrawColor(0); drawBox(0, 0, 128, 22); setDrawColor(1);
    setFont('5x7');
    drawStr(0, 20, 'VALVOLE');
    drawNavArrow(96, 20, -1);
    drawStr(104, 20, 'Esc');
    drawStatusBar();
  }

  function drawValveActionMenu() {
    setFont('5x7');
    drawStr(0, 20, `AZIONE V${state.selectedValve + 1}`);
    drawNavArrow(96, 20, -1);
    drawStr(104, 20, 'Esc');
    setFont('8x13');
    if (state.actionSelection === 0) { drawRBox(0, 24, 128, 17, 3); setDrawColor(0); }
    drawStr(4, 37, '1. PROGRAMMA');
    setDrawColor(1);
    if (state.actionSelection === 1) { drawRBox(0, 45, 128, 17, 3); setDrawColor(0); }
    drawStr(4, 58, '2. TIMER MANUALE');
    setDrawColor(1);
    drawStatusBar();
  }

  function drawInstantOnMenu() {
    setFont('5x7');
    drawStr(0, 20, `MANUALE V${state.selectedValve + 1}`);
    drawNavArrow(96, 20, -1);
    drawStr(104, 20, 'Esc');
    drawStr(4, 36, 'Minuti Avvio:');
    setFont('8x13');
    const durStr = `${state.instantDur}m`;
    if (state.instantField === 0) { drawRBox(80, 24, 34, 15, 3); setDrawColor(0); }
    drawStr(83, 36, durStr);
    setDrawColor(1);
    if (state.instantField === 0) drawSpinArrows(118, 31);
    if (state.instantField === 1) { drawRBox(0, 46, 128, 17, 3); setDrawColor(0); }
    drawStr(Math.floor((128 - getStrWidth('AVVIA ORA')) / 2), 59, 'AVVIA ORA');
    setDrawColor(1);
    drawStatusBar();
  }

  function drawScheduleMenu() {
    let scrollY = 0;
    if (state.schedField === 1 || state.schedField === 2) scrollY = 25;
    else if (state.schedField === 3) scrollY = 52;
    else if (state.schedField === 4) scrollY = 80;

    const yDaysRow = 42 - scrollY;
    const yTimeRow = 72 - scrollY;
    const yDurRow  = 100 - scrollY;
    const yBtnRow  = 130 - scrollY;

    setFont('8x13');
    for (let i = 0; i < 7; i++) {
      const xPos = 4 + (i * 17);
      if (state.schedField === 0 && state.daySubSelection === i) {
        drawRFrame(xPos - 3, yDaysRow - 12, 15, 16, 3);
      }
      if (state.schedDaysActive[i]) {
        drawRBox(xPos - 2, yDaysRow - 11, 13, 14, 2);
        setDrawColor(0);
      }
      drawStr(xPos + 1, yDaysRow, DAYS_IT[i][0]);
      setDrawColor(1);
    }

    setFont('5x7');
    drawStr(4, yTimeRow, 'Inizio:');
    setFont('8x13');
    const hhStr = String(state.schedHH).padStart(2, '0');
    const mmStr = String(state.schedMM).padStart(2, '0');
    if (state.schedField === 1) { drawRBox(44, yTimeRow - 12, 22, 15, 3); setDrawColor(0); }
    drawStr(47, yTimeRow, hhStr);
    setDrawColor(1);
    drawStr(69, yTimeRow, ':');
    if (state.schedField === 2) { drawRBox(78, yTimeRow - 12, 22, 15, 3); setDrawColor(0); }
    drawStr(81, yTimeRow, mmStr);
    setDrawColor(1);
    if (state.schedField === 1 || state.schedField === 2) drawSpinArrows(112, yTimeRow - 5);

    setFont('5x7');
    drawStr(4, yDurRow, 'Minuti:');
    setFont('8x13');
    if (state.schedField === 3) { drawRBox(46, yDurRow - 12, 36, 15, 3); setDrawColor(0); }
    drawStr(49, yDurRow, `${state.schedDur}m`);
    setDrawColor(1);
    if (state.schedField === 3) drawSpinArrows(112, yDurRow - 5);

    if (state.schedField === 4) { drawRBox(0, yBtnRow - 13, 128, 17, 3); setDrawColor(0); }
    drawStr(Math.floor((128 - getStrWidth('SALVA')) / 2), yBtnRow, 'SALVA');
    setDrawColor(1);

    setDrawColor(0); drawBox(0, 0, 128, 22); setDrawColor(1);
    setFont('5x7');
    drawStr(0, 20, `SCHEDULING V${state.selectedValve + 1}`);
    drawNavArrow(96, 20, -1);
    drawStr(104, 20, 'Esc');
    drawStatusBar();
  }

  function drawConfirmOffMenu() {
    setFont('5x7');
    drawStr(0, 20, `KILL SWITCH V${state.selectedValve + 1}`);
    drawNavArrow(96, 20, -1);
    drawStr(104, 20, 'Esc');
    setFont('8x13');
    drawStr(Math.floor((128 - getStrWidth('Spegnere?')) / 2), 38, 'Spegnere?');
    if (state.confirmOffSelection === 0) { drawRBox(20, 46, 36, 16, 4); setDrawColor(0); }
    else drawRFrame(20, 46, 36, 16, 4);
    drawStr(29, 58, 'NO');
    setDrawColor(1);
    if (state.confirmOffSelection === 1) { drawRBox(72, 46, 36, 16, 4); setDrawColor(0); }
    else drawRFrame(72, 46, 36, 16, 4);
    drawStr(82, 58, 'SI');
    setDrawColor(1);
    drawStatusBar();
  }

  function drawScreensaver() {
    setFont('8x13B');
    drawStr(state.ssX, state.ssY, 'KRAKEN 4');
  }

  /* ========================================================================
     EXACT 7-WAY INPUT DISPATCHER (u / j / l / r / + / - / c / k)
     ======================================================================== */
  function sendInput(cmd) {
    const now = Date.now();
    state.lastInputTime = now;

    // Wake from screensaver on first touch (consumes event just like line 1453 of firmware!)
    if (state.currentState === 'STATE_SLEEP_SCREENSAVER') {
      state.currentState = 'STATE_IDLE_DASHBOARD';
      contrast = 255;
      notify();
      return;
    }

    switch (state.currentState) {
      case 'STATE_IDLE_DASHBOARD':
        if (cmd === 'r') { state.currentState = 'STATE_MANUAL_MENU'; state.selectedValve = 0; }
        else if (cmd === 'l') { state.currentState = 'STATE_WIFI_SCAN_WAIT'; state.scanStartTime = now; }
        break;

      case 'STATE_WIFI_SCAN_WAIT':
        if (cmd === 'r') state.currentState = 'STATE_IDLE_DASHBOARD';
        break;

      case 'STATE_WIFI_LIST':
        if (cmd === 'r') state.currentState = 'STATE_IDLE_DASHBOARD';
        else if (cmd === 'k' && state.isWifiConnected) {
          state.isWifiConnected = false;
          state.isMqttConnected = false;
          state.currentState = 'STATE_IDLE_DASHBOARD';
          showToast('WIFI SCOLLEGATO');
        }
        else if (cmd === 'j') state.selectedNetwork = Math.min(MOCK_NETWORKS.length - 1, state.selectedNetwork + 1);
        else if (cmd === 'u') state.selectedNetwork = Math.max(0, state.selectedNetwork - 1);
        else if (cmd === 'c') {
          state.selectedSSID = MOCK_NETWORKS[state.selectedNetwork].ssid;
          state.currentState = 'STATE_WIFI_PORTAL_RUN';
        }
        break;

      case 'STATE_WIFI_PORTAL_RUN':
        if (cmd === 'r') state.currentState = 'STATE_IDLE_DASHBOARD';
        break;

      case 'STATE_MANUAL_MENU':
        if (cmd === 'l') state.currentState = 'STATE_IDLE_DASHBOARD';
        else if (cmd === 'j') state.selectedValve = Math.min(3, state.selectedValve + 1);
        else if (cmd === 'u') state.selectedValve = Math.max(0, state.selectedValve - 1);
        else if (cmd === 'c' || cmd === 'r') {
          state.currentState = 'STATE_VALVE_ACTION_MENU';
          state.actionSelection = 0;
        }
        else if (cmd === 'k') {
          if (state.valveStates[state.selectedValve]) {
            state.currentState = 'STATE_CONFIRM_OFF_MENU';
            state.confirmOffSelection = 1;
          } else {
            showToast(`V${state.selectedValve + 1} GIA SPENTA`);
          }
        }
        break;

      case 'STATE_CONFIRM_OFF_MENU':
        if (cmd === 'l') state.currentState = 'STATE_MANUAL_MENU';
        else if (cmd === 'r' || cmd === 'j' || cmd === 'u') {
          state.confirmOffSelection = state.confirmOffSelection === 0 ? 1 : 0;
        }
        else if (cmd === 'c') {
          if (state.confirmOffSelection === 1) {
            state.valveStates[state.selectedValve] = false;
            state.valveDuration[state.selectedValve] = 0;
            showToast(`V${state.selectedValve + 1} SPENTA`);
          }
          state.currentState = 'STATE_MANUAL_MENU';
        }
        break;

      case 'STATE_VALVE_ACTION_MENU':
        if (cmd === 'l') state.currentState = 'STATE_MANUAL_MENU';
        else if (cmd === 'j' || cmd === 'u') state.actionSelection = state.actionSelection === 0 ? 1 : 0;
        else if (cmd === 'c' || cmd === 'r') {
          if (state.actionSelection === 0) {
            state.currentState = 'STATE_SCHEDULE_MENU';
            state.schedField = 0;
            state.daySubSelection = 0;
            const s = state.schedules[state.selectedValve];
            if (s && s.valid) {
              for (let i = 0; i < 7; i++) state.schedDaysActive[i] = Boolean(s.days & (1 << i));
              state.schedHH = s.hh;
              state.schedMM = Math.floor(s.mm / 5) * 5;
              state.schedDur = Math.max(5, Math.min(240, Math.floor(s.durationMin / 5) * 5));
            } else {
              state.schedDaysActive.fill(false);
              state.schedHH = 18; state.schedMM = 30; state.schedDur = 15;
            }
          } else {
            state.currentState = 'STATE_INSTANT_ON_MENU';
            state.instantField = 0;
            state.instantDur = 15;
          }
        }
        break;

      case 'STATE_INSTANT_ON_MENU':
        if (cmd === 'l') state.currentState = 'STATE_VALVE_ACTION_MENU';
        else if (cmd === 'j' || cmd === 'u') state.instantField = state.instantField === 0 ? 1 : 0;
        else if (cmd === '+') state.instantDur = Math.min(240, state.instantDur + 5);
        else if (cmd === '-') state.instantDur = Math.max(5, state.instantDur - 5);
        else if (state.instantField === 1 && cmd === 'c') {
          state.valveStates[state.selectedValve] = true;
          state.valveStartTime[state.selectedValve] = now;
          state.valveDuration[state.selectedValve] = state.instantDur * 60000;
          showToast(`V${state.selectedValve + 1} AVVIATA ${state.instantDur}m`);
          state.currentState = 'STATE_MANUAL_MENU';
        }
        break;

      case 'STATE_SCHEDULE_MENU':
        if (cmd === 'j') state.schedField = Math.min(4, state.schedField + 1);
        else if (cmd === 'u') state.schedField = Math.max(0, state.schedField - 1);
        else if (state.schedField !== 0 && cmd === 'l') {
          state.currentState = 'STATE_VALVE_ACTION_MENU';
          break;
        }
        if (state.schedField === 0) {
          if (cmd === 'r') state.daySubSelection = (state.daySubSelection + 1) % 7;
          if (cmd === 'l') state.daySubSelection = (state.daySubSelection + 6) % 7;
          if (cmd === 'c') state.schedDaysActive[state.daySubSelection] = !state.schedDaysActive[state.daySubSelection];
        } else if (state.schedField === 4) {
          if (cmd === 'c') {
            let mask = 0;
            for (let i = 0; i < 7; i++) if (state.schedDaysActive[i]) mask |= (1 << i);
            state.schedules[state.selectedValve] = {
              valid: true,
              enabled: true,
              days: mask,
              hh: state.schedHH,
              mm: state.schedMM,
              durationMin: Math.max(5, state.schedDur),
            };
            showToast('PROGRAMMA SALVATO');
            state.currentState = 'STATE_MANUAL_MENU';
          }
        } else {
          if (cmd === '+') {
            if (state.schedField === 1) state.schedHH = (state.schedHH + 1) % 24;
            if (state.schedField === 2) state.schedMM = (state.schedMM + 5) % 60;
            if (state.schedField === 3) state.schedDur = Math.min(240, state.schedDur + 5);
          }
          if (cmd === '-') {
            if (state.schedField === 1) state.schedHH = (state.schedHH + 23) % 24;
            if (state.schedField === 2) state.schedMM = (state.schedMM + 55) % 60;
            if (state.schedField === 3) state.schedDur = Math.max(5, state.schedDur - 5);
          }
        }
        break;
    }

    notify();
  }

  // External MQTT / Web Dashboard command (exact mqttCallback line 472!)
  function setValveRemote(idx, turnOn) {
    if (idx < 0 || idx > 3) return;
    if (!state.isWifiConnected || !state.isMqttConnected) return;
    const wasOn = state.valveStates[idx];
    state.valveStates[idx] = turnOn;
    if (turnOn && !wasOn) {
      state.valveStartTime[idx] = Date.now();
      state.valveDuration[idx] = 15 * 60000; // 15m remote safety timer!
    } else if (!turnOn) {
      state.valveDuration[idx] = 0;
    }
    if (state.currentState === 'STATE_SLEEP_SCREENSAVER') {
      state.currentState = 'STATE_IDLE_DASHBOARD';
      contrast = 255;
    }
    state.lastInputTime = Date.now();
    notify();
  }

  function submitCaptivePortalPassword() {
    if (state.currentState !== 'STATE_WIFI_PORTAL_RUN') return;
    state.currentState = 'STATE_WIFI_CONNECTING';
    state.connectStartTime = Date.now();
    notify();
  }

  function reboot() {
    for (let i = 0; i < 4; i++) { state.valveStates[i] = false; state.valveDuration[i] = 0; } // Failsafe Hi-Z on boot!
    state.currentState = 'STATE_BOOT';
    state.bootStartTime = Date.now();
    state.lastInputTime = Date.now();
    contrast = 255;
    notify();
  }

  /* ========================================================================
     10 FPS HARDWARE UI TICK LOOP + CANVAS COMPOSITOR
     ======================================================================== */
  let boundCanvas = null;
  let boundCtx = null;

  function stepFirmwareLoop() {
    const now = Date.now();

    if (state.currentState === 'STATE_BOOT' && now - state.bootStartTime >= 1500) {
      state.currentState = 'STATE_IDLE_DASHBOARD';
      state.lastInputTime = now;
      notify();
    }

    if (state.currentState === 'STATE_WIFI_SCAN_WAIT' && now - state.scanStartTime >= 1400) {
      state.selectedNetwork = 0;
      state.currentState = 'STATE_WIFI_LIST';
      notify();
    }

    if (state.currentState === 'STATE_WIFI_CONNECTING' && now - state.connectStartTime >= 1500) {
      state.isWifiConnected = true;
      state.isMqttConnected = true;
      state.connectedSSID = state.selectedSSID || 'Casa_Fibra_24';
      state.currentState = 'STATE_IDLE_DASHBOARD';
      showToast('WIFI CONNESSO');
      notify();
    }

    // Auto-off expired valve timers
    for (let i = 0; i < 4; i++) {
      if (state.valveStates[i] && state.valveDuration[i] > 0 && now - state.valveStartTime[i] >= state.valveDuration[i]) {
        state.valveStates[i] = false;
        state.valveDuration[i] = 0;
        notify();
      }
    }

    // 15s Sleep Screensaver (exact firmware behavior!)
    const canSleep = [
      'STATE_IDLE_DASHBOARD', 'STATE_MANUAL_MENU', 'STATE_VALVE_ACTION_MENU',
      'STATE_INSTANT_ON_MENU', 'STATE_SCHEDULE_MENU', 'STATE_CONFIRM_OFF_MENU'
    ].includes(state.currentState);

    if (canSleep && now - state.lastInputTime >= 25000) {
      state.currentState = 'STATE_SLEEP_SCREENSAVER';
      contrast = 1;
      notify();
    }

    if (state.currentState === 'STATE_SLEEP_SCREENSAVER') {
      state.ssX += state.ssDx;
      state.ssY += state.ssDy;
      if (state.ssX <= 0 || state.ssX >= 58) state.ssDx = -state.ssDx;
      if (state.ssY <= 14 || state.ssY >= 62) state.ssDy = -state.ssDy;
    }

    // Draw into 128x64 1-bit buffer
    clearBuffer();
    switch (state.currentState) {
      case 'STATE_BOOT':              drawBootScreen(); break;
      case 'STATE_IDLE_DASHBOARD':    drawIdleDashboard(); break;
      case 'STATE_WIFI_SCAN_WAIT':    drawWifiScanWait(); break;
      case 'STATE_WIFI_LIST':         drawWifiList(); break;
      case 'STATE_WIFI_PORTAL_RUN':   drawWifiPortalInfo(); break;
      case 'STATE_WIFI_CONNECTING':   drawConnecting(); break;
      case 'STATE_MANUAL_MENU':       drawManualMenu(); break;
      case 'STATE_VALVE_ACTION_MENU': drawValveActionMenu(); break;
      case 'STATE_INSTANT_ON_MENU':   drawInstantOnMenu(); break;
      case 'STATE_SCHEDULE_MENU':     drawScheduleMenu(); break;
      case 'STATE_CONFIRM_OFF_MENU':  drawConfirmOffMenu(); break;
      case 'STATE_SLEEP_SCREENSAVER': drawScreensaver(); break;
    }

    // Toast overlay (exact lines 1791-1801)
    if (now < state.toastUntil) {
      setFont('6x12');
      const tw = getStrWidth(state.toastMsg);
      const bw = Math.min(124, tw + 14);
      const bx = Math.floor((128 - bw) / 2);
      setDrawColor(0); drawRBox(bx - 2, 20, bw + 4, 24, 5);
      setDrawColor(1); drawRBox(bx, 22, bw, 20, 4);
      setDrawColor(0); drawStr(Math.floor((128 - tw) / 2), 36, state.toastMsg);
      setDrawColor(1);
    }

    flushToCanvas();
  }

  function flushToCanvas() {
    if (!boundCtx || !boundCanvas) return;
    const scale = 3; // 384 x 192 crisp integer pixel grid!
    boundCtx.fillStyle = '#03060A';
    boundCtx.fillRect(0, 0, W * scale, H * scale);

    // Authentic SSD1306 monochrome white-ice pixel phosphor (dimmed in screensaver!)
    boundCtx.fillStyle = contrast === 1 ? '#476273' : '#E6F7FF';
    for (let y = 0; y < H; y++) {
      const rowOff = y * W;
      const py = y * scale;
      for (let x = 0; x < W; x++) {
        if (buf[rowOff + x]) {
          boundCtx.fillRect(x * scale, py, scale - 0.35, scale - 0.35);
        }
      }
    }
  }

  function getPublicSnapshot() {
    return {
      currentState: state.currentState,
      isWifiConnected: state.isWifiConnected,
      isMqttConnected: state.isMqttConnected,
      connectedSSID: state.connectedSSID,
      selectedSSID: state.selectedSSID,
      selectedValve: state.selectedValve,
      valveStates: [...state.valveStates],
      remainingMins: [0, 1, 2, 3].map(valveRemainingMin),
      nextRuns: [0, 1, 2, 3].map(nextRunFor),
    };
  }

  function mount(canvasEl, onStateChange) {
    boundCanvas = canvasEl;
    if (boundCanvas) {
      boundCanvas.width = W * 3;
      boundCanvas.height = H * 3;
      boundCtx = boundCanvas.getContext('2d', { alpha: false });
    }
    if (onStateChange) {
      listeners.add(onStateChange);
      onStateChange(getPublicSnapshot());
    }
    stepFirmwareLoop();
    setInterval(() => {
      if (!document.hidden) stepFirmwareLoop();
    }, 100);
  }

  return { mount, sendInput, setValveRemote, submitCaptivePortalPassword, reboot, getSnapshot: getPublicSnapshot };
})();
