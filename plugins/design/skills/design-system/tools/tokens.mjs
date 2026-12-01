#!/usr/bin/env node
// Design tokens from one brand colour, by the numbers of the practical-ui skill, and a check of the result.
//   node tokens.mjs make --brand "#1f6feb" [--library shadcn|mui|mantine|antd] [--out design-system]
//                        [--density comfortable|compact] [--radius none|small|medium|large] [--base 16] [--ratio 1.2]
//                        [--font "Inter"] [--heading-font "Inter"] [--neutral] [--action auto|brand|darkest] [--no-dark]
//   node tokens.mjs check <tokens.json>
//   node tokens.mjs selftest
// No dependencies. Node 18 or later.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { darkSelector, emitTheme, LIBRARIES } from './themes.mjs';

// ---------- colour maths ----------
const clamp = (x, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, x));

export function hexToRgb(hex) {
  const m = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(String(hex).trim());
  if (!m) throw new Error(`Not a hex colour: ${hex}`);
  const h = m[1].length === 3 ? [...m[1]].map((c) => c + c).join('') : m[1];
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
}
export const rgbToHex = (rgb) => '#' + rgb.map((v) => Math.round(clamp(v, 0, 255)).toString(16).padStart(2, '0')).join('');

export function rgbToHsb([r, g, b]) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min;
  let h = 0;
  if (d) {
    if (max === r) h = ((g - b) / d) % 6;
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    h = (h * 60 + 360) % 360;
  }
  return [h, max ? d / max : 0, max];
}
export function hsbToHex(h, s, v) {
  s = clamp(s); v = clamp(v);
  const c = v * s, x = c * (1 - Math.abs(((h / 60) % 2) - 1)), m = v - c;
  const [r, g, b] = h < 60 ? [c, x, 0] : h < 120 ? [x, c, 0] : h < 180 ? [0, c, x] : h < 240 ? [0, x, c] : h < 300 ? [x, 0, c] : [c, 0, x];
  return rgbToHex([r, g, b].map((n) => (n + m) * 255));
}
// WCAG 2 relative luminance and contrast ratio
export function luminance(hex) {
  const [r, g, b] = hexToRgb(hex).map((v) => {
    v /= 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
export function contrast(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}
const worst = (colour, backgrounds) => Math.min(...backgrounds.map((bg) => contrast(colour, bg)));
const rgba = (hex, alpha) => `rgba(${hexToRgb(hex).join(', ')}, ${alpha})`;

// Move brightness (then saturation) until the colour reaches `min` contrast against every background.
// `vivid` raises saturation while darkening, so that a pale brand colour does not turn into a dull grey.
function reach(h, s, v, backgrounds, min, direction, vivid = false) {
  let hex = hsbToHex(h, s, v);
  for (let i = 0; i < 400 && worst(hex, backgrounds) < min; i++) {
    if (direction < 0) {
      if (v <= 0.02) break;
      v -= 0.005;
      if (vivid && s > 0.05 && s < 0.75) s = Math.min(0.75, s + 0.006);
    }
    else if (v < 1) v = Math.min(1, v + 0.005);
    else if (s > 0) s = Math.max(0, s - 0.01);
    else break;
    hex = hsbToHex(h, s, v);
  }
  return hex;
}

// ---------- tokens ----------
const SPACE = {
  comfortable: { xs: 8, sm: 16, md: 24, lg: 32, xl: 48, xxl: 80 },
  compact: { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 },
};
const RADIUS = { none: 0, small: 4, medium: 8, large: 12 };
const STATE_HUES = { error: 4, warning: 36, success: 145, info: 212 };
// Hues that already mean a state (red, orange-yellow, green): PU-COL-9
const meansState = (h, s) => s > 0.25 && (h >= 345 || h <= 20 || (h >= 30 && h <= 70) || (h >= 80 && h <= 165));

export function makeTokens(input) {
  const opt = {
    brand: '#1f6feb', library: 'shadcn', density: 'comfortable', radius: 'medium', base: 16, ratio: 1.2,
    font: 'system-ui, sans-serif', headingFont: null, neutral: false, action: 'auto', dark: true, ...input,
  };
  if (!SPACE[opt.density]) throw new Error(`density: comfortable or compact, got ${opt.density}`);
  if (!(opt.radius in RADIUS)) throw new Error(`radius: none, small, medium or large, got ${opt.radius}`);
  if (!LIBRARIES.includes(opt.library)) throw new Error(`library: ${LIBRARIES.join(', ')}, got ${opt.library}`);
  const [h, s, v] = rgbToHsb(hexToRgb(opt.brand));
  const tint = (limit) => (opt.neutral ? 0 : Math.min(s, limit));
  const notes = [];

  // Light palette (PU-COL-8): white main background, five steps from the brand hue
  const L = { background: '#ffffff', surface: hsbToHex(h, tint(0.04), 0.97) };
  const D = { background: hsbToHex(h, tint(0.35), 0.13), surface: hsbToHex(h, tint(0.3), 0.19), text: '#ffffff' };
  for (const [name, hue] of Object.entries(STATE_HUES)) {
    L[`${name}Surface`] = hsbToHex(hue, 0.08, 1);
    D[`${name}Surface`] = hsbToHex(hue, 0.55, 0.24);
  }
  const stateSurfaces = (p) => Object.keys(STATE_HUES).map((name) => p[`${name}Surface`]);
  // text, secondary text and the action colour must read on every background, the soft state surfaces included
  const lightBgs = [L.background, L.surface, ...stateSurfaces(L)];
  L.text = reach(h, tint(0.5), 0.16, lightBgs, 4.5, -1);
  L.textMuted = reach(h, tint(0.3), 0.42, lightBgs, 4.5, -1);
  L.borderControl = reach(h, tint(0.22), 0.6, lightBgs, 3, -1);
  L.borderSubtle = hsbToHex(h, tint(0.1), 0.88);
  // Dark palette (PU-COL-10): the same roles, reversed
  const darkBgs = [D.background, D.surface, ...stateSurfaces(D)];
  D.textMuted = reach(h, tint(0.08), 0.78, darkBgs, 4.5, 1);
  D.borderControl = reach(h, tint(0.15), 0.52, darkBgs, 3, 1);
  D.borderSubtle = hsbToHex(h, tint(0.25), 0.3);

  // Action colour (PU-COL-7, PU-COL-9)
  const stateHue = meansState(h, s);
  const useDarkest = opt.action === 'darkest' || (opt.action === 'auto' && stateHue);
  if (useDarkest) {
    L.action = L.text;
    D.action = D.text;
    notes.push(stateHue && opt.action === 'auto'
      ? 'The brand hue already means a state (red, yellow or green), so actions take the darkest step and the brand colour stays for decoration (PU-COL-9). Pass --action brand to override.'
      : 'Actions take the darkest step; the brand colour stays for decoration.');
  } else {
    L.action = reach(h, s, v, lightBgs, 4.5, -1, true);
    D.action = reach(h, s, Math.max(v, 0.6), darkBgs, 4.5, 1);
    if (L.action.toLowerCase() !== rgbToHex(hexToRgb(opt.brand)).toLowerCase()) {
      notes.push(`The brand colour ${opt.brand} was darkened to ${L.action} for actions on a light background: it must reach 4.5:1 (PU-COL-7).`);
    }
    if (stateHue) notes.push('The brand hue is close to a state colour; check that actions and states do not compete (PU-COL-9).');
  }
  const onColour = (fill, candidates) => candidates.find((c) => contrast(c, fill) >= 4.5) ?? candidates.sort((a, b) => contrast(b, fill) - contrast(a, fill))[0];
  L.onAction = onColour(L.action, ['#ffffff', L.text]);
  D.onAction = onColour(D.action, [D.background, '#ffffff']);
  L.focus = L.action;
  D.focus = D.action;
  L.brand = D.brand = rgbToHex(hexToRgb(opt.brand));

  // State colours (PU-COL-4): text or icon colour; the soft surface behind it was set above
  for (const [name, hue] of Object.entries(STATE_HUES)) {
    L[name] = reach(hue, 0.82, 0.7, [L.background, L.surface, L[`${name}Surface`]], 4.5, -1);
    D[name] = reach(hue, 0.55, 0.95, [D.background, D.surface, D[`${name}Surface`]], 4.5, 1);
  }

  // Type scale (PU-TYPE-3, 4, 6, 7): base × ratio, two weights, tighter lines for larger text
  const size = (n) => Math.round(opt.base * opt.ratio ** n);
  const fontSize = { sm: size(-1), md: opt.base, lg: size(1), xl: size(2), xxl: size(3), xxxl: size(4) };
  const lineHeight = { sm: 1.5, md: 1.5, lg: 1.4, xl: 1.3, xxl: 1.2, xxxl: 1.15 };
  if (opt.base < 18) notes.push(`Base text is ${opt.base} px. For long reading text the book asks for 18 px or more (PU-TYPE-5): use --base 18 for articles and help pages.`);

  const r = RADIUS[opt.radius];
  const control = opt.density === 'compact' ? 40 : 48;
  if (control < 48) notes.push('Compact density: controls are 40 high. The book asks for a 48 × 48 press area (PU-BTN-9); keep the press area at 48 with padding around small controls.');

  const shadow = (ink, a) => ({ sm: `0 1px 2px ${rgba(ink, a)}`, md: `0 4px 12px ${rgba(ink, a)}`, lg: `0 16px 40px ${rgba(ink, a + 0.04)}` });
  const tokens = {
    meta: { tool: 'design-system/tools/tokens.mjs', format: 1, input: opt, notes },
    color: { light: L, ...(opt.dark ? { dark: D } : {}) },
    space: SPACE[opt.density],
    font: {
      family: { text: opt.font, heading: opt.headingFont ?? opt.font },
      weight: { regular: 400, bold: 600 },
      size: fontSize,
      lineHeight,
    },
    radius: { sm: Math.round(r / 2), md: r, lg: Math.round(r * 1.5) },
    border: { thin: 1, thick: 2 },
    shadow: { light: shadow(L.text, 0.12), ...(opt.dark ? { dark: shadow('#000000', 0.4) } : {}) },
    size: { target: 48, control },
    state: { hoverOpacity: 0.08, pressedOpacity: 0.16 },
  };
  return tokens;
}

// ---------- check ----------
const ALL_BGS = ['background', 'surface', 'errorSurface', 'warningSurface', 'successSurface', 'infoSurface'];
const PAIRS = [
  ['text', ALL_BGS, 4.5, 'body text and headings (PU-COL-8)'],
  ['textMuted', ALL_BGS, 4.5, 'secondary text (PU-COL-8)'],
  ['action', ALL_BGS, 4.5, 'links and button fills (PU-COL-7)'],
  ['onAction', ['action'], 4.5, 'text on a filled button (PU-BTN-1)'],
  ['borderControl', ['background', 'surface'], 3, 'field and checkbox borders (PU-FORM-16)'],
  ['focus', ['background', 'surface'], 3, 'focus ring (WCAG 1.4.11)'],
  ['error', ['background', 'surface', 'errorSurface'], 4.5, 'error text and icon (PU-COL-4)'],
  ['warning', ['background', 'surface', 'warningSurface'], 4.5, 'warning text and icon (PU-COL-4)'],
  ['success', ['background', 'surface', 'successSurface'], 4.5, 'success text and icon (PU-COL-4)'],
  ['info', ['background', 'surface', 'infoSurface'], 4.5, 'information text and icon'],
];

export function checkTokens(tokens) {
  const rows = [];
  for (const [theme, palette] of Object.entries(tokens.color)) {
    for (const [role, against, min, what] of PAIRS) {
      for (const bg of against) {
        const ratio = contrast(palette[role], palette[bg]);
        rows.push({ ok: ratio >= min, level: 'fail', what: `${theme}: ${role} on ${bg} — ${what}`, got: `${ratio.toFixed(2)}:1`, need: `${min}:1` });
      }
    }
    const pure = ['#000000', '#000'].includes(String(palette.text).toLowerCase()) && ['#ffffff', '#fff'].includes(String(palette.background).toLowerCase());
    rows.push({ ok: !pure, level: 'fail', what: `${theme}: no pure black on white (PU-COL-6)`, got: `${palette.text} on ${palette.background}`, need: 'a dark tint' });
  }
  const space = Object.values(tokens.space);
  rows.push({ ok: space.every((v) => v % 4 === 0), level: 'fail', what: 'spacing: every value is a multiple of 4 (PU-LAY-7)', got: space.join(' · '), need: 'multiples of 4' });
  rows.push({ ok: space.every((v, i) => i === 0 || v > space[i - 1]), level: 'fail', what: 'spacing: values grow (PU-LAY-7)', got: space.join(' · '), need: 'ascending' });
  const jumps = space.slice(1).map((v, i) => v - space[i]);
  rows.push({ ok: jumps.every((j, i) => i === 0 || j >= jumps[i - 1]), level: 'warn', what: 'spacing: the larger the value, the bigger the jump (PU-LAY-7)', got: jumps.join(' · '), need: 'non-decreasing jumps' });
  const sizes = Object.values(tokens.font.size);
  rows.push({ ok: sizes.every((v, i) => i === 0 || v > sizes[i - 1]), level: 'fail', what: 'type: sizes grow along the scale (PU-TYPE-4)', got: sizes.join(' · '), need: 'ascending' });
  rows.push({ ok: Object.keys(tokens.font.weight).length <= 2, level: 'fail', what: 'type: two weights (PU-TYPE-3)', got: Object.values(tokens.font.weight).join(' · '), need: 'at most 2' });
  rows.push({ ok: tokens.font.lineHeight.md >= 1.5, level: 'fail', what: 'type: body line height (PU-TYPE-6)', got: String(tokens.font.lineHeight.md), need: '1.5 or more' });
  const lh = Object.values(tokens.font.lineHeight);
  rows.push({ ok: lh.every((v, i) => i === 0 || v <= lh[i - 1]), level: 'fail', what: 'type: larger text has a smaller line height (PU-TYPE-7)', got: lh.join(' · '), need: 'non-increasing' });
  rows.push({ ok: tokens.font.size.md >= 18, level: 'warn', what: 'type: long reading text from 18 px (PU-TYPE-5)', got: `${tokens.font.size.md} px`, need: '18 px for articles' });
  rows.push({ ok: tokens.size.target >= 48, level: 'fail', what: 'press area (PU-BTN-9)', got: `${tokens.size.target}`, need: '48' });
  rows.push({ ok: tokens.size.control >= 48, level: 'warn', what: 'control height (PU-BTN-9)', got: `${tokens.size.control}`, need: '48, or padding up to 48' });
  const failed = rows.filter((r) => !r.ok && r.level === 'fail');
  const warned = rows.filter((r) => !r.ok && r.level === 'warn');
  return { rows, failed, warned, ok: failed.length === 0 };
}

export function report(result) {
  const line = (r) => `${r.ok ? 'pass' : r.level === 'warn' ? 'WARN' : 'FAIL'}  ${r.what}: ${r.got}${r.ok ? '' : ` (need ${r.need})`}`;
  return [...result.rows.map(line), '', `${result.rows.length} checks: ${result.rows.filter((r) => r.ok).length} pass, ${result.failed.length} fail, ${result.warned.length} warn`].join('\n');
}

// ---------- files ----------
const kebab = (s) => s.replace(/[A-Z]/g, (c) => '-' + c.toLowerCase());

export function tokensCss(tokens) {
  const vars = (palette) => Object.entries(palette).map(([k, v]) => `  --color-${kebab(k)}: ${v};`);
  const shared = [
    ...Object.entries(tokens.space).map(([k, v]) => `  --space-${k}: ${v}px;`),
    `  --font-text: ${tokens.font.family.text};`,
    `  --font-heading: ${tokens.font.family.heading};`,
    ...Object.entries(tokens.font.weight).map(([k, v]) => `  --font-weight-${k}: ${v};`),
    ...Object.entries(tokens.font.size).map(([k, v]) => `  --font-size-${k}: ${v / 16}rem;`),
    ...Object.entries(tokens.font.lineHeight).map(([k, v]) => `  --line-height-${k}: ${v};`),
    ...Object.entries(tokens.radius).map(([k, v]) => `  --radius-${k}: ${v}px;`),
    ...Object.entries(tokens.border).map(([k, v]) => `  --border-${k}: ${v}px;`),
    `  --size-target: ${tokens.size.target}px;`,
    `  --size-control: ${tokens.size.control}px;`,
    `  --state-hover-opacity: ${tokens.state.hoverOpacity};`,
    `  --state-pressed-opacity: ${tokens.state.pressedOpacity};`,
  ];
  const shadows = (set) => Object.entries(set).map(([k, v]) => `  --shadow-${k}: ${v};`);
  const out = [':root {', ...vars(tokens.color.light), ...shadows(tokens.shadow.light), ...shared, '}'];
  if (tokens.color.dark) out.push('', `${darkSelector(tokens.meta.input.library)} {`, ...vars(tokens.color.dark), ...shadows(tokens.shadow.dark), '}');
  return out.join('\n') + '\n';
}

export function systemDoc(tokens, result) {
  const { light, dark } = tokens.color;
  const roles = [
    ['background', 'Main background of a page'],
    ['surface', 'Second background: cards on a tinted page, side panels, table headers'],
    ['text', 'Headings and body text'],
    ['textMuted', 'Secondary text: hints, captions, metadata'],
    ['action', 'Only things that can be pressed: links, the filled button, the border and text of the secondary button'],
    ['onAction', 'Text and icons on a filled button'],
    ['borderControl', 'Borders people recognise a control by: fields, checkboxes, radio buttons'],
    ['borderSubtle', 'Decorative borders and dividers'],
    ['focus', 'Focus ring'],
    ['error', 'Error text and icon; always with an icon or a word, never colour alone'],
    ['warning', 'Warning text and icon; always with an icon or a word'],
    ['success', 'Success text and icon; always with an icon or a word'],
    ['info', 'Information text and icon: a notice that is not an error, a warning or a success'],
    ['brand', 'The brand colour as given; decoration only, unless it is also the action colour'],
  ];
  const t = tokens;
  const lines = [
    '# Design system',
    '',
    `Generated by \`tokens.mjs\` from the brand colour ${t.meta.input.brand} for ${t.meta.input.library}. Change the answers and generate again; do not edit the values by hand, or the check stops meaning anything.`,
    '',
    '## Colour roles',
    '',
    `| Role | Light | ${dark ? 'Dark | ' : ''}Use it for |`,
    `| --- | --- | ${dark ? '--- | ' : ''}--- |`,
    ...roles.map(([k, use]) => `| \`${k}\` | ${light[k]} | ${dark ? `${dark[k]} | ` : ''}${use} |`),
    '',
    `Soft surfaces behind a state message: \`errorSurface\`, \`warningSurface\`, \`successSurface\`, \`infoSurface\`; text, secondary text and the action colour read on all of them. Hover and pressed states are the same colour with an overlay of ${t.state.hoverOpacity * 100}% and ${t.state.pressedOpacity * 100}%, not new colours.`,
    '',
    '## Spacing',
    '',
    `${Object.entries(t.space).map(([k, v]) => `\`${k}\` ${v}`).join(' · ')}. Gaps inside a group are smaller than gaps between groups, and they grow outwards.`,
    '',
    '## Type',
    '',
    `Text: ${t.font.family.text}. Headings: ${t.font.family.heading}. Two weights: ${t.font.weight.regular} and ${t.font.weight.bold}.`,
    '',
    '| Step | Size | Line height |',
    '| --- | --- | --- |',
    ...Object.keys(t.font.size).map((k) => `| \`${k}\` | ${t.font.size[k]} px | ${t.font.lineHeight[k]} |`),
    '',
    '## Shape and depth',
    '',
    `Radius: ${Object.entries(t.radius).map(([k, v]) => `\`${k}\` ${v}`).join(' · ')}. Border width: \`thin\` ${t.border.thin} for fields and dividers, \`thick\` ${t.border.thick} for the focus ring and a selected control. Three shadows, \`sm\`, \`md\`, \`lg\`: the more important an element, the higher it sits.`,
    '',
    '## Controls',
    '',
    `Press area ${t.size.target} × ${t.size.target}; control height ${t.size.control}. Three button weights: primary (filled with \`action\`, text \`onAction\`), secondary (no fill, border and text \`action\`), tertiary (text \`action\`, underlined). One primary button per screen.`,
    '',
    '## Check',
    '',
    `${result.rows.length} checks: ${result.rows.filter((r) => r.ok).length} pass, ${result.failed.length} fail, ${result.warned.length} warn.`,
    ...result.rows.filter((r) => !r.ok).map((r) => `- ${r.level === 'warn' ? 'Warn' : 'Fail'}: ${r.what} — ${r.got}, need ${r.need}`),
    ...(t.meta.notes.length ? ['', '## Notes', '', ...t.meta.notes.map((n) => `- ${n}`)] : []),
    '',
  ];
  return lines.join('\n');
}

// ---------- command line ----------
function parseArgs(argv) {
  const out = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (!a.startsWith('--')) { out._.push(a); continue; }
    const key = a.slice(2).replace(/-([a-z])/g, (_, c) => c.toUpperCase());
    if (key === 'neutral') out.neutral = true;
    else if (key === 'noDark') out.dark = false;
    else out[key] = argv[++i];
  }
  for (const k of ['base', 'ratio']) if (out[k] !== undefined) out[k] = Number(out[k]);
  return out;
}

function selftest() {
  const brands = ['#1f6feb', '#0c6b78', '#7c3aed', '#e11d48', '#f59e0b', '#16a34a', '#fde047', '#f9a8d4', '#111827', '#f5f5f5', '#808080'];
  let bad = 0;
  for (const brand of brands) {
    for (const density of ['comfortable', 'compact']) {
      for (const neutral of [false, true]) {
        const tokens = makeTokens({ brand, density, neutral });
        const result = checkTokens(tokens);
        if (!result.ok) { bad++; console.log(`FAIL ${brand} ${density}${neutral ? ' neutral' : ''}`); result.failed.forEach((r) => console.log(`   ${r.what}: ${r.got}, need ${r.need}`)); }
        for (const library of LIBRARIES) emitTheme(library, tokens);
      }
    }
  }
  console.log(bad ? `selftest: ${bad} palettes failed` : `selftest: ${brands.length * 4} palettes pass, ${LIBRARIES.length} theme writers ran on each`);
  process.exit(bad ? 1 : 0);
}

function main() {
  const [command, ...rest] = process.argv.slice(2);
  const args = parseArgs(rest);
  if (command === 'selftest') return selftest();
  if (command === 'check') {
    const tokens = JSON.parse(readFileSync(resolve(args._[0] ?? 'design-system/tokens.json'), 'utf8'));
    const result = checkTokens(tokens);
    console.log(report(result));
    process.exit(result.ok ? 0 : 1);
  }
  if (command === 'make') {
    const { _, out = 'design-system', ...input } = args;
    const tokens = makeTokens(input);
    const result = checkTokens(tokens);
    const dir = resolve(out);
    mkdirSync(dir, { recursive: true });
    const theme = emitTheme(tokens.meta.input.library, tokens);
    writeFileSync(join(dir, 'tokens.json'), JSON.stringify(tokens, null, 2) + '\n');
    writeFileSync(join(dir, 'tokens.css'), tokensCss(tokens));
    writeFileSync(join(dir, theme.file), theme.content);
    writeFileSync(join(dir, 'DESIGN-SYSTEM.md'), systemDoc(tokens, result));
    console.log(report(result));
    console.log(`\nWritten to ${dir}: tokens.json, tokens.css, ${theme.file}, DESIGN-SYSTEM.md`);
    tokens.meta.notes.forEach((n) => console.log(`note: ${n}`));
    process.exit(result.ok ? 0 : 1);
  }
  console.log('Usage: node tokens.mjs make --brand "#1f6feb" [--library shadcn|mui|mantine|antd] [--out dir] | check <tokens.json> | selftest');
  process.exit(command ? 1 : 0);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main();
