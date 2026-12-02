#!/usr/bin/env node
// A complete design system from the answers of an interview, by the numbers of the practical-ui skill, and a check of it.
//   node tokens.mjs make --answers design-system/answers.json [--out design-system]
//   node tokens.mjs make --brand "#1f6feb" [--library shadcn|mui|mantine|antd|none] [--out design-system]
//                        [--density comfortable|compact] [--radius none|small|medium|large] [--base 16] [--ratio 1.2]
//                        [--font "Inter"] [--heading-font "Inter"] [--neutral] [--action auto|brand|darkest] [--no-dark]
//   node tokens.mjs check <tokens.json>
//   node tokens.mjs selftest
// "make" also writes specimen.html and kit.html (tools/specimen.mjs). No dependencies. Node 18 or later.
//
// answers.json — every key is optional except colour.primary; a missing key takes the default in DEFAULTS below.
// The full question list, with options and reasons, is references/interview.md; the ids there are these paths.
// {
//   "context":    { "product": "new|existing", "users": "", "devices": ["phone", "desktop"], "likes": [],
//                   "mood": { "tone": "calm|expressive", "manner": "strict|friendly", "density": "dense|balanced|spacious" } },
//   "colour":     { "primary": "#hex", "secondary": "#hex|null", "secondaryUse": ["decoration", "badges", "text", "action"],
//                   "neutral": "tinted|warm|cool|pure", "states": "standard" | { "error": "#hex", "warning": …, "success": …, "info": … },
//                   "primaryOn": { "fill": true|false|"auto", "text": true|false, "links": true|false|"auto", "selected": true|false },
//                   "dark": "none|dim|black" },
//   "type":       { "text": "font stack", "heading": "same|font stack", "mono": "font stack|null", "scripts": ["latin", "cyrillic", …],
//                   "specialLetters": "ʻ ʼ", "base": 16, "ratio": 1.2, "weights": [400, 600], "weightsReason": "", "tabular": true,
//                   "files": [{ "family": "Inter", "weight": 400, "src": "fonts/inter-400.woff2", "unicodeRange": "optional" }] },
//   "shape":      { "control": 8|"pill", "card": 12, "dialog": 16, "badge": 4|"pill", "border": 1, "depth": "borders|floating|shadows|both",
//                   "shadowLevels": 0-3 },
//   "space":      { "step": 4|8, "control": 48, "controlCompact": 40|null, "row": 48, "contentMax": 1200 },
//   "layout":     { "nav": "side|top|none", "navWidth": 240, "phoneNav": "bottom|top", "detail": "panel|page|dialog", "panelWidth": 440,
//                   "breakpoints": { "phone": 0, "tablet": 768, "desktop": 1200 }, "fields": { "short": 120, "medium": 240, "long": 480 } },
//   "components": { "button": { "secondary": "outline|tinted", "tertiary": "text" }, "field": "outlined|filled|underlined",
//                   "table": "lines|zebra|none", "tabs": "underline|pills|segmented", "badge": "soft|solid|dot",
//                   "focus": { "colour": "primary|text|secondary|#hex", "width": 2, "offset": 2 }, "selected": "fill|border|mark",
//                   "choice": "segmented|radio", "danger": "filled|outline", "date": "picker|native", "count": "badge|number",
//                   "inlineState": "badge|word" },
//   "icons":      { "set": "Lucide", "stroke": 1.5, "size": 20, "licence": "for a set not in the list: its licence, checked by hand" },
//   "motion":     { "fast": 120, "medium": 200, "slow": 300, "easing": "cubic-bezier(…)", "reduced": "remove|fade" },
//   "text":       { "headingCase": "sentence|title|upper", "buttonCase": "sentence|title|upper", "locale": "en-GB", "currency": "EUR", "moneyDecimals": "auto|0|2",
//                   "dateStyle": "short|medium|long|numeric", "dateSeparator": ".|/|-", "hour12": false, "relative": "long|short",
//                   "longId": "middle|end", "voice": "" },
//   "library":    "shadcn|mui|mantine|antd|none",
//   "reasons":    { "<question id>": "the person's own reason, quoted in DESIGN-SYSTEM.md" }
// }
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { darkSelector, emitTheme, LIBRARIES, themeGaps } from './themes.mjs';
import { kitHtml, specimenHtml, writeSpecimens } from './specimen.mjs';

// ---------- colour maths ----------
const clamp = (x, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, x));

export function hexToRgb(hex) {
  const m = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(String(hex).trim());
  if (!m) throw new Error(`Not a hex colour: ${hex}`);
  const h = m[1].length === 3 ? [...m[1]].map((c) => c + c).join('') : m[1];
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
}
export const rgbToHex = (rgb) => '#' + rgb.map((v) => Math.round(clamp(v, 0, 255)).toString(16).padStart(2, '0')).join('');
const norm = (hex) => rgbToHex(hexToRgb(hex));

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
const hsbOf = (hex) => rgbToHsb(hexToRgb(hex));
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
// `vivid` raises saturation while darkening, so that a pale colour does not turn into a dull grey.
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
const reachHex = (hex, backgrounds, min, direction, vivid) => reach(...hsbOf(hex), backgrounds, min, direction, vivid);
// The nearest colour that passes, moving away from the backgrounds: darker on light ones, lighter on dark ones.
const nearestPassing = (hex, backgrounds, min) =>
  reachHex(hex, backgrounds, min, luminance(backgrounds[0]) > 0.18 ? -1 : 1, true);

// Money and date formats of answers.text; specimen.mjs has a copy, since each tool works alone
export function formatMoney(f, n) {
  const d = f.moneyDecimals ?? 'auto';
  const digits = d === 'auto' ? { minimumFractionDigits: 0, maximumFractionDigits: 2 } : d === undefined ? {} : { minimumFractionDigits: Number(d), maximumFractionDigits: Number(d) };
  return new Intl.NumberFormat(f.locale, { style: 'currency', currency: f.currency, ...digits }).format(n);
}
export function formatDate(f, date) {
  if (f.dateStyle !== 'numeric') return new Intl.DateTimeFormat(f.locale, { dateStyle: f.dateStyle, timeZone: 'UTC' }).format(date);
  const parts = new Intl.DateTimeFormat(f.locale, { day: '2-digit', month: '2-digit', year: 'numeric', timeZone: 'UTC' }).formatToParts(date);
  return f.dateSeparator ? parts.map((p) => (p.type === 'literal' ? f.dateSeparator : p.value)).join('') : parts.map((p) => p.value).join('');
}

// ---------- answers ----------
export const DEFAULTS = {
  context: { product: 'new', users: '', devices: ['phone', 'desktop'], likes: [], mood: { tone: 'calm', manner: 'friendly', density: 'balanced' } },
  colour: {
    primary: null, secondary: null, secondaryUse: ['decoration'], neutral: 'tinted', states: 'standard',
    primaryOn: { fill: 'auto', text: true, links: 'auto', selected: true }, dark: 'dim',
  },
  type: {
    text: 'system-ui, sans-serif', heading: 'same', mono: null, scripts: ['latin'], specialLetters: '',
    base: 16, ratio: 1.2, weights: [400, 600], weightsReason: '', tabular: true, files: [],
  },
  shape: { control: 8, card: 12, dialog: 16, badge: 4, border: 1, depth: 'both', shadowLevels: 3 },
  space: { step: 8, control: 48, controlCompact: null, row: 48, contentMax: 1200 },
  layout: {
    nav: 'side', navWidth: 240, phoneNav: 'bottom', detail: 'panel', panelWidth: 440,
    breakpoints: { phone: 0, tablet: 768, desktop: 1200 }, fields: { short: 120, medium: 240, long: 480 },
  },
  components: {
    button: { secondary: 'outline', tertiary: 'text' }, field: 'outlined', table: 'lines', tabs: 'underline', badge: 'soft',
    focus: { colour: 'primary', width: 2, offset: 2 }, selected: 'fill',
    choice: 'segmented', danger: 'filled', date: 'picker', count: 'badge', inlineState: 'word',
  },
  icons: { set: 'Lucide', stroke: 1.5, size: 20 },
  motion: { fast: 120, medium: 200, slow: 300, easing: 'cubic-bezier(0.2, 0, 0, 1)', reduced: 'remove' },
  text: { headingCase: 'sentence', buttonCase: 'sentence', locale: 'en-GB', currency: 'EUR', moneyDecimals: 'auto', dateStyle: 'medium', dateSeparator: null, hour12: false, relative: 'long', longId: 'middle', voice: '' },
  library: 'shadcn',
  reasons: {},
};

// Why each answer matters, one line each, for DESIGN-SYSTEM.md. The long form is references/interview.md.
export const WHY = {
  'context.product': 'An existing product keeps its values; only the gaps are filled.',
  'context.users': 'Who uses it sets the density, the text size and the risk of each choice (PU-BASE-1).',
  'context.devices': 'The narrowest screen is designed first (PU-LESS-7).',
  'context.likes': 'Products the person likes give the taste in words that can be checked on the specimen.',
  'context.mood': 'Calm or expressive, strict or friendly: decides saturation, radius and how loud the secondary colour is.',
  'colour.primary': 'The one colour of things that can be pressed (PU-COL-7).',
  'colour.secondary': 'A second colour for accents only; never on actions unless asked, so actions stay findable (PU-COL-5).',
  'colour.secondaryUse': 'Where the secondary colour may go; text or action use is held to 4.5:1 (PU-COL-1).',
  'colour.neutral': 'Greys carry most of the screen; their tint sets the temperature (PU-COL-6, PU-COL-8).',
  'colour.states': 'Red, yellow, green and blue mean error, warning, success and information, and only that (PU-COL-4).',
  'colour.primaryOn': 'Where the primary colour goes; colour shows importance (PU-COL-5, PU-COL-7).',
  'colour.dark': 'A dark theme is the same roles reversed, not a filter (PU-COL-10, PU-COL-11).',
  'type.text': 'One sans serif for text (PU-TYPE-1).',
  'type.heading': 'A second typeface only for headings, if at all (PU-TYPE-2).',
  'type.mono': 'Codes, amounts and IDs line up and do not jump when they change.',
  'type.scripts': 'Every script the product shows must be in the typeface, or letters fall back to another font.',
  'type.specialLetters': 'Letters such as ʻ must exist in the typeface and survive sorting and search.',
  'type.base': 'Base text size; long reading text starts at 18 px (PU-TYPE-5).',
  'type.ratio': 'Sizes come from one scale (PU-TYPE-4).',
  'type.weights': 'Two weights: regular and bold (PU-TYPE-3).',
  'type.tabular': 'Figures of equal width keep columns of numbers aligned.',
  'type.files': 'Font files that ship with the product; without them every screen and screenshot shows a fallback face.',
  'shape.control': 'Radius of buttons and fields.',
  'shape.card': 'Radius of cards; a container is larger than what it holds.',
  'shape.dialog': 'Radius of dialogs and panels: the largest container.',
  'shape.badge': 'Radius of badges and tags; a pill reads as a label, not a button (PU-LAY-3).',
  'shape.border': 'Border width of fields and dividers; field borders need 3:1 (PU-FORM-16).',
  'shape.depth': 'Depth by borders, shadows or both; use a container only where spacing is not enough (PU-LAY-2).',
  'shape.shadowLevels': 'Up to three shadow levels; higher means more important (PU-LAY-6).',
  'space.step': 'Every gap comes from a scale on this step (PU-LAY-7).',
  'space.control': 'Height of buttons and fields; the press area stays 48 (PU-BTN-9).',
  'space.controlCompact': 'Height of controls in filter bars and toolbars; the press area stays 48 (PU-BTN-9).',
  'space.row': 'Table row height: the density people feel most.',
  'space.contentMax': 'Text lines stay 40–80 characters wide (PU-TYPE-8).',
  'layout.nav': 'Where the main navigation sits on a wide screen; the selected item is always visible (PU-LAY-15).',
  'layout.navWidth': 'Width of the side navigation; labels fit without being cut.',
  'layout.phoneNav': 'Navigation on a phone: a bottom bar is in reach of the thumb, a top bar keeps the screen taller.',
  'layout.detail': 'Where the details of a list row open: beside the list, on their own page, or in a dialog.',
  'layout.panelWidth': 'Width of the side panel with details.',
  'layout.breakpoints': 'The widths where the layout changes; the narrowest is designed first (PU-LESS-7).',
  'layout.fields': 'Field widths match the length of the answer (PU-FORM-5).',
  'components.choice': 'Choosing one of 2–5 options in view: segmented is compact, radio buttons read as a form (PU-FORM-9).',
  'components.danger': 'The confirmation of a noticeable loss is red, and only there (PU-BTN-11).',
  'components.date': 'A date picker shows the system date format; a native field shows the browser’s.',
  'components.count': 'How work waiting behind a tab or a menu item is counted.',
  'components.inlineState': 'A state in a secondary column: a badge, or an icon and a word, so a row carries one pill at most.',
  'components.button': 'Three button weights that differ without colour (PU-BTN-1, PU-BTN-2).',
  'components.field': 'Fields look the way people expect (PU-FORM-6).',
  'components.table': 'Lines or zebra help the eye follow a row; none suits short tables.',
  'components.tabs': 'The selected tab must be visible without colour alone (PU-COL-3).',
  'components.badge': 'A badge must not look like a button (PU-LAY-3).',
  'components.focus': 'A visible focus ring of at least 3:1 (WCAG 2.4.7, 1.4.11).',
  'components.selected': 'The selected item is visible (PU-LAY-15) and not shown by colour alone (PU-COL-3).',
  'icons.set': 'One icon set, with a licence that allows use; an icon and its text have the same weight (PU-BTN-10).',
  'icons.stroke': 'Stroke weight should match the text weight next to it (PU-BTN-10).',
  'icons.size': 'Icon size from the same 4 px grid as the rest.',
  'motion.fast': 'Hover, press and focus feedback; fast enough to feel instant.',
  'motion.medium': 'Things that open or move inside a component.',
  'motion.slow': 'Dialogs, drawers and page-level changes.',
  'motion.easing': 'One curve for everything, so motion reads as one product.',
  'motion.reduced': 'People who ask the system for less motion get none or a fade (WCAG 2.3.3).',
  'text.headingCase': 'Sentence case reads fastest (PU-COPY-2).',
  'text.buttonCase': 'All capitals only for short labels (PU-COPY-7).',
  'text.locale': 'Numbers, money and dates follow the reader’s locale; digits, not words (PU-COPY-11).',
  'text.currency': 'Money shows one currency format everywhere (PU-BASE-9).',
  'text.dateStyle': 'One date format everywhere (PU-BASE-9).',
  'text.hour12': 'A 12- or 24-hour clock, as the readers use it.',
  'text.relative': 'How "how long ago" is written: whole words, or short units.',
  'text.longId': 'A long identifier that does not fit is cut in the middle (both ends stay) or at the end.',
  'text.voice': 'Plain words, the main point first (PU-COPY-3, PU-COPY-4).',
  library: 'The UI library the theme file is written for; an installed one is kept.',
};

const isObj = (x) => x && typeof x === 'object' && !Array.isArray(x);
function merge(base, over) {
  if (!isObj(over)) return over === undefined ? base : over;
  const out = { ...base };
  for (const [k, v] of Object.entries(over)) out[k] = isObj(base?.[k]) && isObj(v) ? merge(base[k], v) : v;
  return out;
}
// Ids of the questions the person answered: the top two levels of answers.json, as in WHY
function answeredIds(answers) {
  const ids = [];
  for (const [k, v] of Object.entries(answers ?? {})) {
    if (k === 'reasons' || k === 'format' || k === 'meta') continue;
    if (isObj(v)) for (const sub of Object.keys(v)) ids.push(`${k}.${sub}`);
    else ids.push(k);
  }
  return ids;
}

// The flags of 0.11 as answers, so that old command lines still work
const RADIUS_NAMES = {
  none: { control: 0, card: 0, dialog: 0, badge: 0 },
  small: { control: 4, card: 6, dialog: 8, badge: 2 },
  medium: { control: 8, card: 12, dialog: 16, badge: 4 },
  large: { control: 12, card: 16, dialog: 24, badge: 6 },
};
export function flagsToAnswers(f) {
  const a = { colour: { primary: f.brand ?? '#1f6feb' } };
  if (f.neutral === true) a.colour.neutral = 'pure';
  else if (typeof f.neutral === 'string') a.colour.neutral = f.neutral;
  if (f.dark === false) a.colour.dark = 'none';
  if (f.action && f.action !== 'auto') a.colour.primaryOn = { fill: f.action === 'brand' };
  const type = {};
  if (f.font) type.text = f.font;
  if (f.headingFont) type.heading = f.headingFont;
  if (f.base !== undefined) type.base = f.base;
  if (f.ratio !== undefined) type.ratio = f.ratio;
  if (Object.keys(type).length) a.type = type;
  if (f.radius !== undefined) {
    if (!RADIUS_NAMES[f.radius]) throw new Error(`radius: none, small, medium or large, got ${f.radius}`);
    a.shape = { ...RADIUS_NAMES[f.radius] };
  }
  if (f.density !== undefined) {
    if (!['comfortable', 'compact'].includes(f.density)) throw new Error(`density: comfortable or compact, got ${f.density}`);
    const compact = f.density === 'compact';
    a.space = { step: compact ? 4 : 8, control: compact ? 40 : 48, row: compact ? 40 : 48 };
  }
  if (f.library) a.library = f.library;
  return a;
}

// ---------- tokens ----------
const SPACE = {
  8: { xs: 8, sm: 16, md: 24, lg: 32, xl: 48, xxl: 80, xxxl: 128 },
  4: { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32, xxxl: 48 },
};
const PILL = 999;
const STATE_HUES = { error: 4, warning: 36, success: 145, info: 212 };
const STATES = Object.keys(STATE_HUES);
// Hues that already mean a state (red, orange-yellow, green): PU-COL-9
const meansState = (h, s) => s > 0.25 && (h >= 345 || h <= 20 || (h >= 30 && h <= 70) || (h >= 80 && h <= 165));
const NEUTRAL = { tinted: null, warm: [38, 0.35], cool: [215, 0.35], pure: [0, 0] };
export const ICON_LICENCES = { lucide: 'ISC', phosphor: 'MIT', 'material symbols': 'Apache-2.0', tabler: 'MIT', heroicons: 'MIT' };
const NEUTRAL_STEPS = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900];

// Inner padding of containers: the nearest step of the scale at or above the size each one needs
const atLeast = (scale, px) => Object.values(scale).find((v) => v >= px) ?? px;
const padding = (scale) => ({ card: atLeast(scale, 16), popover: atLeast(scale, 16), panel: atLeast(scale, 24), dialog: atLeast(scale, 24), dialogPhone: atLeast(scale, 16) });

const onColour = (fill, candidates) =>
  [...candidates, '#ffffff', '#000000'].find((c) => contrast(c, fill) >= 4.5) ?? '#000000';

const GENERIC = /(^|,)\s*(system-ui|ui-sans-serif|ui-serif|ui-monospace|sans-serif|serif|monospace)\s*$/;
// A font stack that ends in a generic family; a stack without one gets the platform's
const withGeneric = (stack, generic) => (GENERIC.test(String(stack)) ? stack : `${stack}, ${generic}`);
const SYSTEM_FACES = ['system-ui', '-apple-system', 'blinkmacsystemfont', 'segoe ui', 'roboto', 'helvetica', 'helvetica neue', 'arial', 'sans-serif', 'ui-sans-serif', 'ui-monospace', 'monospace', 'sf mono', 'menlo', 'consolas'];
const firstFace = (stack) => String(stack).split(',')[0].trim().replace(/^["']|["']$/g, '');

export function makeTokens(input = {}) {
  return makeFromAnswers(flagsToAnswers(input));
}

export function makeFromAnswers(given) {
  const a = merge(DEFAULTS, given);
  const answered = answeredIds(given);
  const c = a.colour;
  if (!c.primary) throw new Error('colour.primary must be answered: a hex value');
  if (!NEUTRAL.hasOwnProperty(c.neutral)) throw new Error(`colour.neutral: tinted, warm, cool or pure, got ${c.neutral}`);
  if (!['none', 'dim', 'black'].includes(c.dark)) throw new Error(`colour.dark: none, dim or black, got ${c.dark}`);
  if (!SPACE[a.space.step]) throw new Error(`space.step: 4 or 8, got ${a.space.step}`);
  if (a.library !== 'none' && !LIBRARIES.includes(a.library)) throw new Error(`library: ${LIBRARIES.join(', ')} or none, got ${a.library}`);
  const notes = [];
  const primary = norm(c.primary);
  const [h, s, v] = hsbOf(primary);
  const [nh, ns] = NEUTRAL[c.neutral] ?? [h, s];
  const tint = (limit) => Math.min(ns, limit);
  const black = c.dark === 'black';

  // Backgrounds of both themes (PU-COL-8, PU-COL-10)
  const L = { background: '#ffffff', surface: hsbToHex(nh, tint(0.04), 0.97) };
  const D = black
    ? { background: '#000000', surface: hsbToHex(nh, tint(0.2), 0.1), text: hsbToHex(nh, tint(0.03), 0.93) }
    : { background: hsbToHex(nh, tint(0.35), 0.13), surface: hsbToHex(nh, tint(0.3), 0.19), text: '#ffffff' };
  const custom = isObj(c.states) ? c.states : {};
  const stateHue = {};
  for (const name of STATES) {
    stateHue[name] = custom[name] ? hsbOf(norm(custom[name])) : [STATE_HUES[name], null, null];
    const hue = stateHue[name][0];
    L[`${name}Surface`] = hsbToHex(hue, 0.08, 1);
    D[`${name}Surface`] = hsbToHex(hue, 0.55, black ? 0.2 : 0.24);
  }
  L.actionSurface = hsbToHex(h, Math.min(s, 0.1), 1);
  D.actionSurface = hsbToHex(h, Math.min(s, 0.5), black ? 0.18 : 0.26);
  L.selectedSurface = c.primaryOn.selected ? L.actionSurface : hsbToHex(nh, tint(0.06), 0.93);
  D.selectedSurface = c.primaryOn.selected ? D.actionSurface : hsbToHex(nh, tint(0.2), black ? 0.16 : 0.26);
  const bgKeys = ['background', 'surface', 'actionSurface', 'selectedSurface', ...STATES.map((n) => `${n}Surface`)];
  const lightBgs = bgKeys.map((k) => L[k]);
  const darkBgs = bgKeys.map((k) => D[k]);

  // Text, borders and the neutral scale
  L.text = reach(nh, tint(0.5), 0.16, lightBgs, 4.5, -1);
  L.textMuted = reach(nh, tint(0.3), 0.42, lightBgs, 4.5, -1);
  L.borderControl = reach(nh, tint(0.22), 0.6, [L.background, L.surface], 3, -1);
  L.borderSubtle = hsbToHex(nh, tint(0.1), 0.88);
  D.textMuted = reach(nh, tint(0.08), 0.78, darkBgs, 4.5, 1);
  D.borderControl = reach(nh, tint(0.15), 0.52, [D.background, D.surface], 3, 1);
  D.borderSubtle = hsbToHex(nh, tint(0.25), black ? 0.22 : 0.3);
  const lightV = [0.98, 0.96, 0.92, 0.85, 0.72, 0.58, 0.46, 0.35, 0.25, 0.16];
  const darkV = (black ? [0.06, 0.1, 0.16, 0.24, 0.36, 0.5, 0.62, 0.74, 0.85, 0.94] : [0.16, 0.2, 0.26, 0.33, 0.44, 0.56, 0.66, 0.76, 0.86, 0.95]);
  NEUTRAL_STEPS.forEach((step, i) => {
    L[`neutral${step}`] = hsbToHex(nh, tint(0.03 + i * 0.02), lightV[i]);
    D[`neutral${step}`] = hsbToHex(nh, tint(0.3 - i * 0.025), darkV[i]);
  });

  // Primary colour and where it goes (PU-COL-7, PU-COL-9)
  const stateLike = meansState(h, s);
  const fill = c.primaryOn.fill === 'auto' ? !stateLike : !!c.primaryOn.fill;
  const links = c.primaryOn.links === 'auto' ? fill : !!c.primaryOn.links;
  const brandL = reach(h, s, v, lightBgs, 4.5, -1, true);
  const brandD = reach(h, s, Math.max(v, 0.6), darkBgs, 4.5, 1);
  if (brandL !== primary) notes.push(`The primary colour ${primary} was darkened to ${brandL} for the light theme: as text and as a fill behind text it must reach 4.5:1 (PU-COL-7).`);
  if (c.primaryOn.fill === 'auto' && stateLike) notes.push('The primary hue already means a state (red, yellow or green), so filled buttons take the darkest step and the primary colour stays for accents (PU-COL-9). Answer colour.primaryOn.fill = true to override.');
  else if (stateLike) notes.push('The primary hue is close to a state colour; check on the specimen that actions and errors do not compete (PU-COL-9).');
  // A light primary (yellow, lime, sky) keeps its own fill when a dark label reaches 4.5:1 on it; only
  // its use as text (secondary and tertiary buttons) takes the darkened step (WCAG 1.4.3 binds the label).
  const keepsFill = fill && brandL !== primary && contrast(L.text, primary) >= 4.5;
  if (keepsFill) notes.push(`The primary ${primary} stays the fill of filled buttons, with a dark label (${contrast(L.text, primary).toFixed(2)}:1); as text it takes ${c.primaryOn.text === false ? 'the text colour' : brandL}.`);
  L.action = keepsFill ? primary : fill ? brandL : L.text;
  D.action = fill ? brandD : D.text;
  const asText = fill && c.primaryOn.text !== false;
  L.actionText = asText ? brandL : L.text;
  D.actionText = asText ? D.action : D.text;
  L.link = links ? brandL : L.text;
  D.link = links ? brandD : D.text;
  L.onAction = keepsFill ? L.text : onColour(L.action, ['#ffffff', L.text]);
  D.onAction = onColour(D.action, [D.background]);
  L.selected = c.primaryOn.selected ? brandL : L.text;
  D.selected = c.primaryOn.selected ? brandD : D.text;
  L.brand = D.brand = primary;
  // A checked box, radio or switch needs a 3:1 edge (WCAG 1.4.11): a light fill keeps its colour inside a dark border
  const edge = (fillHex, bgs, fallback) => (worst(fillHex, bgs) >= 3 ? fillHex : fallback);
  L.checkedBorder = edge(L.action, [L.background, L.surface], asText ? brandL : L.text);
  D.checkedBorder = edge(D.action, [D.background, D.surface], D.text);
  if (L.checkedBorder !== L.action) notes.push(`The action fill ${L.action} reaches only ${worst(L.action, [L.background, L.surface]).toFixed(2)}:1 on the background, so checked boxes, radio buttons and switches keep it inside a ${L.checkedBorder} border with an \`onAction\` mark (WCAG 1.4.11). A filled button needs no such border: its label identifies it.`);

  // Secondary colour, if any
  const secondaryStrict = c.secondary && c.secondaryUse.some((u) => u === 'text' || u === 'action');
  if (c.secondary) {
    const sec = norm(c.secondary);
    const [sh, ss, sv] = hsbOf(sec);
    if (secondaryStrict) {
      L.secondary = reach(sh, ss, sv, [L.background, L.surface], 4.5, -1, true);
      D.secondary = reach(sh, ss, Math.max(sv, 0.6), [D.background, D.surface], 4.5, 1);
      if (L.secondary !== sec) notes.push(`The secondary colour ${sec} was darkened to ${L.secondary}: it is used as text or an action, so it must reach 4.5:1 (PU-COL-1).`);
    } else {
      L.secondary = sec;
      D.secondary = reach(sh, ss, Math.max(sv, 0.5), [D.background], 3, 1);
    }
    L.onSecondary = onColour(L.secondary, ['#ffffff', L.text]);
    D.onSecondary = onColour(D.secondary, [D.background, D.text]);
    L.secondarySurface = hsbToHex(sh, Math.min(ss, 0.1), 1);
    D.secondarySurface = hsbToHex(sh, Math.min(ss, 0.5), black ? 0.18 : 0.26);
  }

  // State colours (PU-COL-4); a custom one is moved only as far as contrast needs
  for (const name of STATES) {
    const [hue, cs, cv] = stateHue[name];
    L[name] = reach(hue, cs ?? 0.82, cv ?? 0.7, [L.background, L.surface, L.selectedSurface, L[`${name}Surface`]], 4.5, -1);
    D[name] = reach(hue, cs ? Math.min(cs, 0.6) : 0.55, cv ? Math.max(cv, 0.8) : 0.95, [D.background, D.surface, D.selectedSurface, D[`${name}Surface`]], 4.5, 1);
    if (custom[name] && L[name] !== norm(custom[name])) notes.push(`The ${name} colour ${norm(custom[name])} was moved to ${L[name]} in the light theme to reach 4.5:1 (PU-COL-1).`);
  }

  // Floating layers: the dimmed page behind a dialog stays see-through in both themes; a toast is the reversed pair
  L.raised = L.background; D.raised = D.surface;
  L.scrim = rgba(L.text, 0.45); D.scrim = rgba('#000000', black ? 0.72 : 0.6);
  L.toast = L.text; L.onToast = L.background;
  D.toast = D.neutral300; D.onToast = onColour(D.toast, [D.text]);
  L.onError = onColour(L.error, ['#ffffff', L.text]); D.onError = onColour(D.error, [D.background]);

  // Focus ring (WCAG 1.4.11): one answer, components.focus.colour. The 0.12 draft key colour.primaryOn.focus is still read.
  const legacy = c.primaryOn.focus;
  const fc = legacy === true ? 'primary' : legacy === false && a.components.focus.colour === 'primary' ? 'text' : a.components.focus.colour;
  if (fc === 'primary') { L.focus = brandL; D.focus = brandD; }
  else if (fc === 'secondary' && c.secondary) {
    L.focus = reachHex(L.secondary, [L.background, L.surface], 3, -1);
    D.focus = reachHex(D.secondary, [D.background, D.surface], 3, 1);
  } else if (/^#/.test(String(fc))) {
    L.focus = reachHex(norm(fc), [L.background, L.surface], 3, -1);
    D.focus = reachHex(norm(fc), [D.background, D.surface], 3, 1);
  } else { L.focus = L.text; D.focus = D.text; }

  // Type (PU-TYPE-1 to 7)
  const t = { ...a.type, text: withGeneric(a.type.text, 'system-ui, sans-serif'), mono: a.type.mono && withGeneric(a.type.mono, 'ui-monospace, monospace') };
  if (t.heading !== 'same') t.heading = withGeneric(t.heading, 'system-ui, sans-serif');
  for (const k of ['text', 'mono', 'heading']) if (t[k] && a.type[k] && t[k] !== a.type[k]) notes.push(`The ${k} font stack ends in a generic family now (${t[k]}), so a missing file falls to the platform face, not to Times or Courier.`);
  const size = (n) => Math.round(t.base * t.ratio ** n);
  const fontSize = { sm: size(-1), md: t.base, lg: size(1), xl: size(2), xxl: size(3), xxxl: size(4) };
  const lineHeight = { sm: 1.5, md: 1.5, lg: 1.4, xl: 1.3, xxl: 1.2, xxxl: 1.15 };
  if (t.base < 18) notes.push(`Base text is ${t.base} px. For long reading text the book asks for 18 px or more (PU-TYPE-5): use 18 for articles and help pages.`);
  const weights = [...t.weights].sort((x, y) => x - y);
  const weight = weights.length >= 3 ? { regular: weights[0], medium: weights[1], bold: weights[weights.length - 1] } : { regular: weights[0], bold: weights[weights.length - 1] };
  if (weights.length >= 3 && t.weightsReason) notes.push(`Three weights, because: ${t.weightsReason}`);
  if (t.scripts.some((x) => x !== 'latin') || t.specialLetters) notes.push(`The typefaces must cover: ${t.scripts.join(', ')}${t.specialLetters ? `, and the letters ${t.specialLetters}` : ''}. Look at the type section of the specimen: a letter in another shape is a fallback font.`);

  // Shape and depth (PU-LAY-2, PU-LAY-6)
  const sh = a.shape;
  const px = (r) => (r === 'pill' ? PILL : Number(r));
  const radius = { control: px(sh.control), card: px(sh.card), dialog: px(sh.dialog), badge: px(sh.badge) };
  radius.sm = sh.badge === 'pill' ? Math.round(Math.min(radius.control, PILL) / 2) : radius.badge;
  radius.md = radius.control;
  radius.lg = radius.card;
  const levels = sh.depth === 'borders' ? 0 : clamp(Number(sh.shadowLevels), 0, 3);
  const shadowSet = (ink, al) => {
    const all = { sm: `0 1px 2px ${rgba(ink, al)}`, md: `0 4px 12px ${rgba(ink, al)}`, lg: `0 16px 40px ${rgba(ink, al + 0.04)}` };
    if (levels === 3) return all;
    // With floating depth cards carry no shadow, so two levels are the panel and menu (md) and the dialog (lg)
    if (levels === 2) return sh.depth === 'floating' ? all : { sm: all.sm, md: all.lg, lg: all.lg };
    if (levels === 1) return { sm: all.md, md: all.md, lg: all.md };
    return { sm: 'none', md: 'none', lg: 'none' };
  };
  if (levels === 0) notes.push('No shadows: cards are told apart by a border, and dialogs and menus by the dimmed page behind them (PU-LAY-2).');

  // Text formats as data, with examples made by the reader's locale
  const x = a.text;
  let examples;
  try {
    const sample = new Date(Date.UTC(2026, 2, 14, 9, 5));
    examples = {
      number: new Intl.NumberFormat(x.locale).format(1234567.89),
      money: formatMoney(x, 1234.5),
      date: formatDate(x, sample),
      time: new Intl.DateTimeFormat(x.locale, { timeStyle: 'short', hour12: !!x.hour12, timeZone: 'UTC' }).format(sample),
      relative: new Intl.RelativeTimeFormat(x.locale, { style: x.relative === 'short' ? 'short' : 'long', numeric: 'always' }).format(-3, 'hour'),
    };
  } catch (e) {
    examples = { error: String(e.message) };
  }

  const comp = a.components;
  const tokens = {
    meta: {
      tool: 'design-system/tools/tokens.mjs', format: 2,
      input: { brand: primary, library: a.library },
      answers: a, answered, notes,
    },
    color: { light: L, ...(c.dark !== 'none' ? { dark: D } : {}) },
    space: SPACE[a.space.step],
    font: {
      family: { text: t.text, heading: t.heading === 'same' ? t.text : t.heading, ...(t.mono ? { mono: t.mono } : {}) },
      weight,
      size: fontSize,
      lineHeight,
      numeric: t.tabular ? 'tabular-nums' : 'normal',
      scripts: t.scripts,
      specialLetters: t.specialLetters,
      files: t.files ?? [],
    },
    radius,
    border: { thin: Number(sh.border), thick: Math.max(2, Number(sh.border) + 1) },
    depth: sh.depth,
    shadow: { light: shadowSet(L.text, 0.12), ...(c.dark !== 'none' ? { dark: shadowSet('#000000', black ? 0.6 : 0.4) } : {}) },
    size: {
      target: 48, targetInline: 24, control: Number(a.space.control), controlCompact: Number(a.space.controlCompact ?? a.space.control),
      row: Number(a.space.row), contentMax: Number(a.space.contentMax),
    },
    padding: padding(SPACE[a.space.step]),
    layout: {
      nav: a.layout.nav, navWidth: Number(a.layout.navWidth), phoneNav: a.layout.phoneNav, detail: a.layout.detail, panelWidth: Number(a.layout.panelWidth),
      breakpoints: { ...a.layout.breakpoints }, fields: { ...a.layout.fields },
    },
    focus: { width: Number(comp.focus.width), offset: Number(comp.focus.offset) },
    state: { hoverOpacity: 0.08, pressedOpacity: 0.16 },
    components: {
      button: comp.button, field: comp.field, table: comp.table, tabs: comp.tabs, badge: comp.badge, selected: comp.selected,
      choice: comp.choice, danger: comp.danger, date: comp.date, count: comp.count, inlineState: comp.inlineState,
      card: { border: sh.depth !== 'shadows', shadow: levels && sh.depth !== 'floating' ? 'sm' : 'none' },
      secondaryUse: c.secondary ? c.secondaryUse : [],
    },
    icons: { ...a.icons, licence: ICON_LICENCES[String(a.icons.set).toLowerCase()] ?? a.icons.licence ?? null },
    motion: { ...a.motion },
    format: { headingCase: x.headingCase, buttonCase: x.buttonCase, locale: x.locale, currency: x.currency, moneyDecimals: x.moneyDecimals, dateStyle: x.dateStyle, dateSeparator: x.dateSeparator, hour12: !!x.hour12, relative: x.relative, longId: x.longId, voice: x.voice, examples },
  };
  return tokens;
}

// ---------- check ----------
const BGS = ['background', 'surface', 'raised', 'actionSurface', 'selectedSurface', 'errorSurface', 'warningSurface', 'successSurface', 'infoSurface'];
const PAIRS = [
  ['text', BGS, 4.5, 'body text and headings (PU-COL-8)', 'colour.neutral'],
  ['textMuted', BGS, 4.5, 'secondary text (PU-COL-8)', 'colour.neutral'],
  ['actionText', BGS, 4.5, 'the text and border of secondary and tertiary buttons (PU-COL-7)', 'colour.primary'],
  ['link', ['background', 'surface'], 4.5, 'links (PU-COL-7)', 'colour.primary'],
  ['onAction', ['action'], 4.5, 'text on a filled button (PU-BTN-1)', 'colour.primary'],
  ['checkedBorder', ['background', 'surface'], 3, 'edge of a checked box, radio button or switch (WCAG 1.4.11)', 'colour.primaryOn'],
  ['onError', ['error'], 4.5, 'text on a danger button (PU-BTN-11)', 'colour.states'],
  ['onToast', ['toast'], 4.5, 'text of a toast', 'colour.neutral'],
  ['onSecondary', ['secondary'], 4.5, 'text on a secondary fill', 'colour.secondary'],
  ['borderControl', ['background', 'surface'], 3, 'field and checkbox borders (PU-FORM-16)', 'colour.neutral'],
  ['selected', ['background', 'surface'], 3, 'selected mark or border (WCAG 1.4.11)', 'colour.primaryOn'],
  ['focus', ['background', 'surface'], 3, 'focus ring (WCAG 1.4.11)', 'components.focus'],
  ['error', ['background', 'surface', 'selectedSurface', 'errorSurface'], 4.5, 'error text and icon (PU-COL-4)', 'colour.states'],
  ['warning', ['background', 'surface', 'selectedSurface', 'warningSurface'], 4.5, 'warning text and icon (PU-COL-4)', 'colour.states'],
  ['success', ['background', 'surface', 'selectedSurface', 'successSurface'], 4.5, 'success text and icon (PU-COL-4)', 'colour.states'],
  ['info', ['background', 'surface', 'selectedSurface', 'infoSurface'], 4.5, 'information text and icon', 'colour.states'],
];

export function checkTokens(tokens) {
  const rows = [];
  const row = (ok, level, what, got, need, answer, fix) => rows.push({ ok, level, what, got, need, answer, fix });
  const strict = (tokens.components?.secondaryUse ?? []).some((u) => u === 'text' || u === 'action');
  for (const [theme, given] of Object.entries(tokens.color)) {
    // tokens.json of 0.11 has no actionText: there the action colour was also the text colour
    const palette = given.actionText ? given : { ...given, actionText: given.action };
    const pairs = strict ? [...PAIRS, ['secondary', ['background', 'surface'], 4.5, 'secondary colour as text or action (PU-COL-1)', 'colour.secondary']] : PAIRS;
    for (const [role, against, min, what, answer] of pairs) {
      if (!palette[role]) continue;
      for (const bg of against) {
        if (!palette[bg]) continue;
        const ratio = contrast(palette[role], palette[bg]);
        const fix = ratio >= min ? null : `${role} ${nearestPassing(palette[role], [palette[bg]], min)}`;
        row(ratio >= min, 'fail', `${theme}: ${role} on ${bg} — ${what}`, `${ratio.toFixed(2)}:1`, `${min}:1`, answer, fix);
      }
    }
    const pure = ['#000000', '#000'].includes(String(palette.text).toLowerCase()) && ['#ffffff', '#fff'].includes(String(palette.background).toLowerCase());
    row(!pure, 'fail', `${theme}: no pure black on white (PU-COL-6)`, `${palette.text} on ${palette.background}`, 'a dark tint', 'colour.neutral', 'tinted');
  }
  const space = Object.values(tokens.space);
  row(space.every((v) => v % 4 === 0), 'fail', 'spacing: every value is a multiple of 4 (PU-LAY-7)', space.join(' · '), 'multiples of 4', 'space.step', '4 or 8');
  row(space.every((v, i) => i === 0 || v > space[i - 1]), 'fail', 'spacing: values grow (PU-LAY-7)', space.join(' · '), 'ascending', 'space.step', '4 or 8');
  const jumps = space.slice(1).map((v, i) => v - space[i]);
  row(jumps.every((j, i) => i === 0 || j >= jumps[i - 1]), 'warn', 'spacing: the larger the value, the bigger the jump (PU-LAY-7)', jumps.join(' · '), 'non-decreasing jumps');
  const sizes = Object.values(tokens.font.size);
  row(sizes.every((v, i) => i === 0 || v > sizes[i - 1]), 'fail', 'type: sizes grow along the scale (PU-TYPE-4)', sizes.join(' · '), 'ascending', 'type.ratio', '1.2');
  const nWeights = Object.keys(tokens.font.weight).length;
  const reason = tokens.meta?.answers?.type?.weightsReason;
  row(nWeights <= 2 || (nWeights === 3 && !!reason), 'fail', `type: two weights, three only with a reason (PU-TYPE-3)${nWeights === 3 && reason ? ` — reason: ${reason}` : ''}`,
    Object.values(tokens.font.weight).join(' · '), nWeights > 3 ? 'at most 3' : 'at most 2, or a reason for 3', nWeights > 3 ? 'type.weights' : 'type.weightsReason',
    nWeights > 3 ? '[400, 600]' : 'give a reason, or [400, 600]');
  row(tokens.font.lineHeight.md >= 1.5, 'fail', 'type: body line height (PU-TYPE-6)', String(tokens.font.lineHeight.md), '1.5 or more');
  const lh = Object.values(tokens.font.lineHeight);
  row(lh.every((v, i) => i === 0 || v <= lh[i - 1]), 'fail', 'type: larger text has a smaller line height (PU-TYPE-7)', lh.join(' · '), 'non-increasing');
  row(tokens.font.size.md >= 18, 'warn', 'type: long reading text from 18 px (PU-TYPE-5)', `${tokens.font.size.md} px`, '18 px for articles', 'type.base', '18');
  row(tokens.size.target >= 48, 'fail', 'press area (PU-BTN-9)', `${tokens.size.target}`, '48');
  row(tokens.size.control >= 48, 'warn', 'control height (PU-BTN-9)', `${tokens.size.control}`, '48, or padding up to 48', 'space.control', '48');
  if (tokens.size.controlCompact !== undefined) {
    const cc = tokens.size.controlCompact;
    row(cc >= 32 && cc <= tokens.size.control && cc % 4 === 0, 'fail', 'size: compact control between 32 and the control height, on the 4 px grid', `${cc}`, `32–${tokens.size.control}`, 'space.controlCompact', '40');
  }
  if (tokens.shadow?.light && tokens.depth !== 'borders') {
    const sl = tokens.shadow.light;
    row(sl.md !== sl.lg || sl.md === 'none', 'warn', 'depth: a panel (md) and a dialog (lg) can be told apart', `md ${sl.md === sl.lg ? '=' : '≠'} lg`, 'different shadows', 'shape.shadowLevels', '2 with depth floating, or 3');
  }

  if (tokens.radius.control !== undefined) {
    const r = tokens.radius;
    const cardOk = r.control >= PILL || r.card >= r.control;
    row(cardOk, 'fail', 'shape: a card is at least as round as the controls in it', `card ${r.card}, control ${r.control}`, 'card ≥ control', 'shape.card', String(r.control));
    row(r.dialog >= r.card, 'fail', 'shape: a dialog is at least as round as a card', `dialog ${r.dialog}, card ${r.card}`, 'dialog ≥ card', 'shape.dialog', String(r.card));
  }
  if (tokens.size.row !== undefined) {
    const min = tokens.size.control - 8;
    row(tokens.size.row >= min, 'fail', 'size: a table row fits a control', `row ${tokens.size.row}, control ${tokens.size.control}`, `row ≥ ${min}`, 'space.row', String(Math.ceil(min / 4) * 4));
    row(tokens.size.control % 4 === 0 && tokens.size.row % 4 === 0, 'fail', 'size: control and row heights on the 4 px grid (PU-LAY-7)', `${tokens.size.control}, ${tokens.size.row}`, 'multiples of 4', 'space.control', String(Math.round(tokens.size.control / 4) * 4));
    row(tokens.size.contentMax >= 480, 'warn', 'size: content width leaves room for 40–80 characters (PU-TYPE-8)', `${tokens.size.contentMax}`, '480 or more', 'space.contentMax', '720');
  }
  if (tokens.layout) {
    const l = tokens.layout, bp = Object.values(l.breakpoints);
    row(bp.every((v, i) => i === 0 || v > bp[i - 1]), 'fail', 'layout: breakpoints grow', bp.join(' · '), 'ascending', 'layout.breakpoints', '0, 768, 1200');
    const list = (l.nav === 'side' ? l.navWidth : 0) + (l.detail === 'panel' ? l.panelWidth : 0) + 480;
    row(l.detail !== 'panel' || list <= Math.max(...bp), 'warn', 'layout: the list keeps 480 px beside the navigation and the side panel on the widest breakpoint', `${list} px needed, widest ${Math.max(...bp)}`, `≤ ${Math.max(...bp)}`, 'layout.panelWidth', String(Math.max(320, Math.max(...bp) - 480 - (l.nav === 'side' ? l.navWidth : 0))));
    const widths = [l.navWidth, l.panelWidth, ...Object.values(l.fields)];
    row(widths.every((v) => v % 4 === 0), 'fail', 'layout: widths on the 4 px grid (PU-LAY-7)', widths.join(' · '), 'multiples of 4', 'layout.fields');
    const f = Object.values(l.fields);
    row(f.every((v, i) => i === 0 || v > f[i - 1]), 'fail', 'layout: field widths short < medium < long (PU-FORM-5)', f.join(' · '), 'ascending', 'layout.fields', '120, 240, 480');
  }
  if (tokens.font.files) {
    const faces = [tokens.font.family.text, tokens.font.family.mono].filter(Boolean).map(firstFace);
    const shipped = new Set(tokens.font.files.map((f) => String(f.family).toLowerCase()));
    const missing = faces.filter((f) => !SYSTEM_FACES.includes(f.toLowerCase()) && !shipped.has(f.toLowerCase()));
    row(!missing.length, 'warn', 'type: the font files ship with the system', missing.length ? `no files for ${missing.join(', ')}` : 'all present', 'a file per family and weight in type.files', 'type.files', 'woff2 files in design-system/fonts/');
  }
  if (tokens.focus) {
    row(tokens.focus.width >= 2, 'warn', 'focus ring at least 2 px (WCAG 2.4.13)', `${tokens.focus.width}`, '2', 'components.focus', 'width 2');
    row(tokens.focus.offset >= 0, 'fail', 'focus ring offset', `${tokens.focus.offset}`, '0 or more', 'components.focus', 'offset 2');
  }
  if (tokens.motion) {
    const m = tokens.motion;
    row(m.fast <= 200, 'fail', 'motion: fast feedback within 200 ms', `${m.fast} ms`, '≤ 200', 'motion.fast', '150');
    row(m.medium <= 400, 'fail', 'motion: medium within 400 ms', `${m.medium} ms`, '≤ 400', 'motion.medium', String(Math.min(400, Math.max(m.fast + 40, 200))));
    row(m.slow <= 600, 'warn', 'motion: slow within 600 ms', `${m.slow} ms`, '≤ 600', 'motion.slow', '400');
    row(m.fast < m.medium && m.medium < m.slow, 'fail', 'motion: fast < medium < slow', `${m.fast} · ${m.medium} · ${m.slow}`, 'ascending', 'motion.medium', `${m.fast + 80} and slow ${m.fast + 180}`);
    row(['remove', 'fade'].includes(m.reduced), 'fail', 'motion: reduced motion removes movement (WCAG 2.3.3)', String(m.reduced), 'remove or fade', 'motion.reduced', 'remove');
  }
  if (tokens.icons) {
    row(!!tokens.icons.licence, 'warn', 'icons: the set has a known open licence', `${tokens.icons.set}`, `one of ${Object.keys(ICON_LICENCES).join(', ')}, or a licence checked by hand`, 'icons.set', 'Lucide');
    row(tokens.icons.size % 4 === 0 && tokens.icons.size >= 16, 'warn', 'icons: size on the 4 px grid, 16 or more', `${tokens.icons.size}`, '16, 20 or 24', 'icons.size', '20');
  }
  if (tokens.format) {
    row(!tokens.format.examples?.error, 'fail', 'formats: the locale and currency are known', `${tokens.format.locale}, ${tokens.format.currency}`, 'a BCP 47 locale and an ISO 4217 code', 'text.locale', 'en-GB and EUR');
    row(tokens.format.headingCase === 'sentence', 'warn', 'headings in sentence case (PU-COPY-2)', tokens.format.headingCase, 'sentence', 'text.headingCase', 'sentence');
    row(tokens.format.buttonCase !== 'upper', 'warn', 'no all-capitals buttons (PU-COPY-7)', tokens.format.buttonCase, 'sentence or title', 'text.buttonCase', 'sentence');
  }
  const failed = rows.filter((r) => !r.ok && r.level === 'fail');
  const warned = rows.filter((r) => !r.ok && r.level === 'warn');
  return { rows, failed, warned, ok: failed.length === 0 };
}

const advice = (r) => (r.answer ? ` → change ${r.answer}${r.fix ? `; nearest passing: ${r.fix}` : ''}` : '');
export function report(result) {
  const line = (r) => `${r.ok ? 'pass' : r.level === 'warn' ? 'WARN' : 'FAIL'}  ${r.what}: ${r.got}${r.ok ? '' : ` (need ${r.need})${advice(r)}`}`;
  return [...result.rows.map(line), '', `${result.rows.length} checks: ${result.rows.filter((r) => r.ok).length} pass, ${result.failed.length} fail, ${result.warned.length} warn`].join('\n');
}

// ---------- files ----------
const kebab = (s) => s.replace(/[A-Z]/g, (ch) => '-' + ch.toLowerCase());

export function cssVariables(tokens) {
  const shared = [
    ...Object.entries(tokens.space).map(([k, v]) => `  --space-${k}: ${v}px;`),
    ...Object.entries(tokens.font.family).map(([k, v]) => `  --font-${k}: ${v};`),
    ...Object.entries(tokens.font.weight).map(([k, v]) => `  --font-weight-${k}: ${v};`),
    ...Object.entries(tokens.font.size).map(([k, v]) => `  --font-size-${k}: ${v / 16}rem;`),
    ...Object.entries(tokens.font.lineHeight).map(([k, v]) => `  --line-height-${k}: ${v};`),
    ...(tokens.font.numeric ? [`  --font-numeric: ${tokens.font.numeric};`] : []),
    ...Object.entries(tokens.radius).map(([k, v]) => `  --radius-${k}: ${v}px;`),
    ...Object.entries(tokens.border).map(([k, v]) => `  --border-${k}: ${v}px;`),
    ...Object.entries(tokens.size).map(([k, v]) => `  --size-${kebab(k)}: ${v}px;`),
    ...Object.entries(tokens.padding ?? {}).map(([k, v]) => `  --padding-${kebab(k)}: ${v}px;`),
    ...(tokens.layout ? [
      `  --layout-nav-width: ${tokens.layout.navWidth}px;`, `  --layout-panel-width: ${tokens.layout.panelWidth}px;`,
      ...Object.entries(tokens.layout.fields).map(([k, v]) => `  --field-${k}: ${v}px;`),
      ...Object.entries(tokens.layout.breakpoints).map(([k, v]) => `  --breakpoint-${k}: ${v}px; /* media queries cannot read it: write ${v}px there */`),
    ] : []),
    ...(tokens.focus ? [`  --focus-width: ${tokens.focus.width}px;`, `  --focus-offset: ${tokens.focus.offset}px;`] : []),
    ...(tokens.icons ? [`  --icon-size: ${tokens.icons.size}px;`, `  --icon-stroke: ${tokens.icons.stroke};`] : []),
    ...(tokens.motion ? [`  --motion-fast: ${tokens.motion.fast}ms;`, `  --motion-medium: ${tokens.motion.medium}ms;`, `  --motion-slow: ${tokens.motion.slow}ms;`, `  --motion-easing: ${tokens.motion.easing};`] : []),
    `  --state-hover-opacity: ${tokens.state.hoverOpacity};`,
    `  --state-pressed-opacity: ${tokens.state.pressedOpacity};`,
  ];
  const colours = (palette) => Object.entries(palette).map(([k, v]) => `  --color-${kebab(k)}: ${v};`);
  const shadows = (set) => Object.entries(set).map(([k, v]) => `  --shadow-${k}: ${v};`);
  return { shared, light: [...colours(tokens.color.light), ...shadows(tokens.shadow.light)], dark: tokens.color.dark ? [...colours(tokens.color.dark), ...shadows(tokens.shadow.dark)] : null };
}

// @font-face rules for type.files; src is relative to the folder of tokens.css
export function fontFaces(tokens) {
  return (tokens.font.files ?? []).map((f) => `@font-face { font-family: "${f.family}"; src: url("${f.src}") format("${String(f.src).endsWith('.woff') ? 'woff' : 'woff2'}"); font-weight: ${f.weight ?? 400}; font-style: ${f.style ?? 'normal'};${f.unicodeRange ? ` unicode-range: ${f.unicodeRange};` : ''} font-display: swap; }`);
}

export function tokensCss(tokens) {
  const v = cssVariables(tokens);
  const faces = fontFaces(tokens);
  const out = [...faces, ...(faces.length ? [''] : []), ':root {', ...v.light, ...v.shared, '}'];
  if (v.dark) out.push('', `${darkSelector(tokens.meta.input.library)} {`, ...v.dark, '}');
  if (tokens.motion) {
    const reduced = tokens.motion.reduced === 'fade'
      ? '  *, *::before, *::after { transition-property: opacity !important; animation: none !important; }'
      : '  *, *::before, *::after { transition: none !important; animation: none !important; scroll-behavior: auto !important; }';
    out.push('', '@media (prefers-reduced-motion: reduce) {', reduced, '}');
  }
  return out.join('\n') + '\n';
}

const ROLES = [
  ['background', 'Main background of a page'],
  ['surface', 'Second background: cards on a tinted page, side panels, table headers, filled fields, zebra rows'],
  ['text', 'Headings and body text'],
  ['textMuted', 'Secondary text: hints, captions, metadata'],
  ['action', 'Fill of the primary button, checked boxes and switches'],
  ['actionText', 'Border and text of the secondary button; text of the tertiary button'],
  ['onAction', 'Text and icons on a filled button; the mark inside a checked box, radio button or switch'],
  ['checkedBorder', 'Edge of a checked box, radio button or switch; the action colour when it reaches 3:1 by itself'],
  ['actionSurface', 'Soft fill of a tinted secondary button'],
  ['link', 'Links in text, always underlined (PU-LESS-4)'],
  ['selected', 'Border or mark of a selected item'],
  ['selectedSurface', 'Fill of a selected row, tab or option'],
  ['secondary', 'Secondary colour, only where answered in colour.secondaryUse'],
  ['onSecondary', 'Text on a secondary fill'],
  ['secondarySurface', 'Soft secondary fill behind a badge or a highlight'],
  ['borderControl', 'Borders people recognise a control by: fields, checkboxes, radio buttons'],
  ['borderSubtle', 'Decorative borders and dividers'],
  ['focus', 'Focus ring'],
  ['error', 'Error text and icon; always with an icon or a word, never colour alone'],
  ['warning', 'Warning text and icon; always with an icon or a word'],
  ['success', 'Success text and icon; always with an icon or a word'],
  ['info', 'Information text and icon: a notice that is not an error, a warning or a success'],
  ['onError', 'Text on the danger button, which is filled with `error`'],
  ['raised', 'Background of floating layers: menus, popovers, dialogs, side panels'],
  ['scrim', 'The dimmed page behind a dialog or a phone panel; see-through, so the page stays recognisable'],
  ['toast', 'Background of a toast'],
  ['onToast', 'Text and icons of a toast'],
  ['brand', 'The primary colour as given; decoration only, unless it is also the action colour'],
];
const show = (v) => (v === null || v === undefined || v === '' ? '—' : Array.isArray(v) ? v.join(', ') : isObj(v) ? Object.entries(v).map(([k, x]) => `${k}: ${show(x)}`).join('; ') : String(v));

function componentRules(t) {
  const c = t.components;
  const sec = c.button.secondary === 'tinted' ? 'soft `actionSurface` fill, text `action`' : 'no fill, border and text `action`';
  const sel = { fill: 'the `selectedSurface` fill plus a bold label', border: 'a `selected` border of the thick width', mark: 'a check mark or bar in `selected`' }[c.selected];
  return [
    `- **Buttons.** Primary: \`action\` fill, \`onAction\` text — one per screen, for the main action (PU-BTN-3). Secondary: ${sec} — for the other actions of equal standing (PU-BTN-4). Tertiary: \`action\` text, underlined, no border — repeated and destructive actions (PU-BTN-5). Height \`size.control\`, radius \`radius.control\`.`,
    '- **Button states.** Hover: an overlay of 8% of the text colour; pressed: 16%; focus: the focus ring outside the button; loading: a spinner before the label, label kept, width kept; disabled: avoid (PU-BTN-6) — if unavoidable, keep the label readable and say next to it why it is unavailable.',
    `- **Fields** (${c.field}). Label above, hint above the field (PU-FORM-1, PU-FORM-7). Border \`borderControl\` at \`border.thin\`; focus: the focus ring; error: border and message in \`error\`, the message with an icon and words saying what to do (PU-FORM-17); disabled: \`surface\` fill, text stays at \`textMuted\`.`,
    `- **Checkbox, radio, switch.** Box border \`borderControl\`; checked: \`action\` fill, \`checkedBorder\` edge and an \`onAction\` mark (the radio dot and the switch knob are \`onAction\` too); focus: the ring; a switch only for a setting that applies at once (PU-FORM-12).`,
    `- **Tabs** (${c.tabs}). The selected tab is shown by ${c.tabs === 'underline' ? 'a thick `selected` underline and a bold label' : c.tabs === 'pills' ? 'a `selectedSurface` pill and a bold label' : 'a raised `background` segment on a `surface` track and a bold label'}, never by colour alone.`,
    `- **Selected items** in lists and tables: ${sel}.`,
    `- **Badges** (${c.badge}). ${c.badge === 'soft' ? 'State surface fill with state-coloured text' : c.badge === 'solid' ? 'State colour fill with background-coloured text' : 'A dot in the state colour followed by the word in `text`'}; radius \`radius.badge\`; never pressable, so never styled like a button (PU-LAY-3).`,
    `- **Tables** (${c.table}). Row height \`size.row\`; numbers right-aligned with \`--font-numeric\`; a long name wraps or is cut with the full text on hover, never so that rows look alike (PU-LAY-16).`,
    `- **Cards.** ${c.card.border ? '`borderSubtle` border' : 'no border'}${c.card.shadow !== 'none' ? ', shadow `sm`' : ''}; radius \`radius.card\`. **Dialogs**: \`raised\` fill, radius \`radius.dialog\`, shadow \`lg\`, \`scrim\` behind. **Toasts**: \`toast\` fill, \`onToast\` text, radius \`radius.control\`, shadow \`md\`.`,
    ...(c.choice ? patternRules(t) : []),
  ];
}

// Rules of the composite parts every product screen is built from, beyond the basic controls
function patternRules(t) {
  const c = t.components, l = t.layout;
  const bp = l ? Object.entries(l.breakpoints).map(([k, v]) => `${k} from ${v}`).join(', ') : '';
  return [
    ...(l ? [
      `- **App shell.** ${l.nav === 'side' ? `Side navigation \`${l.navWidth}\` px wide on \`surface\`` : l.nav === 'top' ? 'Top navigation bar on `surface`' : 'No app navigation'}; items \`size.control\` high, icon and label; the current item has the selected style (${c.selected}) and a bold label. On a phone: ${l.phoneNav === 'bottom' ? 'a bottom bar with up to 5 items, the rest under «More»' : 'a top bar with a menu button'}. Breakpoints: ${bp}; between the tablet and the desktop breakpoints the side navigation stays and the details cover the page.`,
      `- **Details of a row** open ${l.detail === 'panel' ? `in a side panel \`${l.panelWidth}\` px wide beside the list (\`raised\` fill, \`borderSubtle\` edge, ${t.depth === 'floating' || t.depth === 'shadows' || t.depth === 'both' ? 'shadow `md` only when it covers the list' : 'no shadow'}); below the desktop breakpoint it covers the page, and on a phone it is a full screen with a back button; padding \`--padding-panel\`` : l.detail === 'page' ? 'on a page of their own, with a back link to the list that keeps its filters' : 'in a dialog'}.`,
      `- **Field widths** follow the answer (PU-FORM-5): \`--field-short\` ${l.fields.short} for codes and dates, \`--field-medium\` ${l.fields.medium} for names and search, \`--field-long\` ${l.fields.long} for addresses and comments; full width on a phone.`,
      '- **Columns that do not fit** leave the table in reverse order of importance (each table names its order); the first cell and the column the screen is about never leave, and a left column\'s value moves into the details.',
    ] : []),
    `- **Filter bar** above a list: one row — search first (\`--field-medium\`), then at most two filters people change most, as compact controls (\`size.controlCompact\` ${t.size.controlCompact} high, press area 48; ${c.choice === 'segmented' ? 'a segmented control' : 'a select'} for 2–3 options, a select for more), then a «Filters» secondary button with a count of the filters set, which opens a popover with the rest. Never a row of radio buttons or checkboxes in the bar. On a phone: search at full width and «Filters» beside it; every other filter goes into the popover, which there is a sheet from the bottom. Gaps: \`space.sm\` inside the bar, \`space.lg\` between the bar and the list; the result count sits on the list's own line in \`textMuted\`, one weight. A filter that is set shows as a removable chip under the bar, with «Clear all».`,
    `- **Removable chip:** pressable, so not a badge — \`borderControl\` edge, \`background\` fill, radius \`radius.badge\`, label «Field: value» in \`text\`, and a cross button of \`size.targetInline\` (24) whose name says what it removes.`,
    `- **Popover** (more filters, a column menu): \`raised\` fill, \`borderSubtle\` edge, radius \`radius.card\`, shadow \`md\`, padding \`--padding-popover\`, ${'`space.xs`'} below its button, aligned to its leading edge; fields stacked in one column; «Apply» and «Clear» at the bottom; Esc closes and focus returns to the button.`,
    '- **Select with search** for more than 7 options (tenants, locations): a field that opens a list with a search field on top; the chosen value shows in the field; keyboard: arrows, Enter, Esc.',
    '- **Selection bar:** while rows are selected, the count line turns into «N selected», the main action for them (primary) and «Clear selection» (tertiary); it sticks to the top of the list.',
    '- **Group row** in a table (a day, «needs attention»): a full-width row in the header style (`surface`, `textMuted`, small bold) with the group\'s count.',
    '- **Tabs** split one page into 2–5 views of the same work (journal, sessions, deliveries) or sections of one object; they sit under the page heading, the selected tab survives a reload (in the address), and a tab never acts as a filter of the same list.',
    `- **Dialogs** are for a decision before going on: confirming a risky action, creating a small object (up to 5 fields), choosing an export period. Reading details goes ${l?.detail === 'panel' ? 'to the side panel' : l?.detail === 'page' ? 'to its own page' : 'to a dialog'}, a long form to its own page. A dialog has a heading that names the action, the facts it acts on (a facts list), the main button on the leading side and «Cancel»; padding \`--padding-dialog\`, \`--padding-dialog-phone\` on a phone, where it is a full-width sheet.`,
    `- **Facts list** (label and value in panels, dialogs, phone cards): two columns, label in \`textMuted\` at least ${l?.fields?.short ?? 120} px wide, value in \`text\`; \`space.sm\` between rows, \`space.lg\` between groups; on a phone below 360 px the label goes above the value.`,
    '- **Icon button** (close, copy, more): tertiary style, a 48 press area in a toolbar or a header, \`size.targetInline\` (24) inside a row or a chip; it always has an accessible name, and a visible label when the icon alone is not common.',
    '- **Message thread:** messages one under another on `surface`, ours on `infoSurface`, radius `radius.control`; the author in bold, the time in `textMuted` small; the reply field under the last message, with the reply as the one filled button.',
    '- **Table cells:** one emphasis per cell. A graphic (meter, strip) only in the column the screen is about, or only for values near the limit; a warning is an icon and a word, not a word and a coloured bar. Counts such as «6 / 8» and dates are in the text face with tabular figures; the mono face is for codes, plates, identifiers and the amount column only — an amount inside a sentence is in the text face.',
    `- **Spacing in a screen:** label to its control \`space.xs\`; controls inside one group \`space.sm\`; groups \`space.lg\`; page sections \`space.xl\`; table cells keep \`space.md\` left and right. When a block looks crowded, the gap between groups grows first, never the gap inside one.`,
    `- **Choice of 2–5 options** in view: ${c.choice === 'segmented' ? 'a segmented control (a `surface` track, the selected segment `background` with a bold label), not wider than its options; when it does not fit the width (a phone, a long language), a select' : 'radio buttons in a row under a legend'}; more options: a select with search. In a form, a choice the person must read (a refund reason) is a radio group under a legend, the error under the group.`,
    `- **Danger button.** Only in the confirmation of a noticeable loss (refund, delete, suspend), never on the page before it (PU-BTN-11): ${c.danger === 'filled' ? '`error` fill, `onError` label' : '`error` border and label, no fill'}; the label names the object and the amount.`,
    `- **Date field.** ${c.date === 'picker' ? 'A picker that writes and reads the system date format' : 'The native date field; its format follows the browser, so the system date format is shown in the hint'}; a period is two fields or a picker with presets, \`--field-short\` each. Typing is always allowed: \`1.12.2026\` and \`01/12/2026\` are read and written back in the system format; the calendar opens from an icon button in a popover, weeks start on Monday unless the locale says otherwise.`,
    `- **Counts** on tabs and menu items: ${c.count === 'badge' ? 'a warning badge with the number' : 'the number after the label in `textMuted`'}, only for work that waits for someone; the words go to screen readers («6 waiting»).`,
    `- **State in a secondary column:** ${c.inlineState === 'word' ? 'an icon and a word in the state colour, no pill' : 'a badge'}; one pill per row at most.`,
    '- **Note** (a message inside a page): the state surface, the state icon, text in `text`, radius `radius.control`; a heading only when it holds more than one sentence.',
    '- **Timeline of steps:** a state icon per step joined by a `border.thick` line in `borderControl`; a step still ahead is an empty circle in `textMuted` with its label in `textMuted`; the failed step carries its fix as a secondary button.',
    '- **Unknown or neutral state** (never reported, skipped): an empty-circle icon and the word in `text`, no state colour.',
    '- **Live data** (refreshed on its own): a caption «as of 14:30» beside the count line and a «Pause» tertiary button (WCAG 2.2.2); a refresh never moves focus or the scroll position, and new rows are announced politely to screen readers.',
    '- **Meter and time strip:** a 4–8 px track in `borderControl`, the fill in `text`; full or over: the whole bar in `warning` (no track is left to contrast with) and the word beside it carries the state; outages in a strip are `error` blocks with the time on hover.',
    '- **Skeleton:** `neutral200` bars in the shape of the rows to come, no motion when reduced motion is asked for; after 10 s the skeleton turns into a message.',
    `- **Table rows:** the first cell is the link and the whole row is its press area; selection checkboxes in the first column; on a phone each row stacks as a card with the label beside each value. Amounts in the amount column: digits in \`--font-numeric\`${t.font.family.mono ? ' and the mono face' : ''}, the currency word in the text face. Controls inside a row (a link, a checkbox, a copy button) have at least the \`size.targetInline\` (24) press area. A long identifier is cut ${t.format?.longId === 'end' ? 'at the end' : 'in the middle, both ends kept'}, with the full value on hover and a copy button in the details.`,
  ];
}

export function systemDoc(tokens, result) {
  const { light, dark } = tokens.color;
  const t = tokens;
  const a = t.meta.answers ?? {};
  const answered = new Set(t.meta.answered ?? []);
  const reasons = a.reasons ?? {};
  const answerRows = Object.keys(WHY).map((id) => {
    const [blk, key] = id.split('.');
    const value = key ? a[blk]?.[key] : a[blk];
    const why = reasons[id] ? `${reasons[id]} — ${WHY[id]}` : WHY[id];
    return `| \`${id}\` | ${show(value).replace(/\|/g, '\\|')} | ${answered.has(id) ? 'answered' : 'default'} | ${why} |`;
  });
  const gaps = t.meta.input.library !== 'none' ? themeGaps(t.meta.input.library, t) : [];
  const lines = [
    '# Design system',
    '',
    `Generated by \`tokens.mjs\` from \`answers.json\` (primary colour ${t.meta.input.brand}, library ${t.meta.input.library}). Change an answer and generate again; do not edit the values by hand, or the check stops meaning anything. Look at \`specimen.html\` and \`kit.html\` after each change.`,
    '',
    '## Answers',
    '',
    '| Question | Answer | Source | Why it matters |',
    '| --- | --- | --- | --- |',
    ...answerRows,
    '',
    '## Colour roles',
    '',
    `| Role | Light | ${dark ? 'Dark | ' : ''}Use it for |`,
    `| --- | --- | ${dark ? '--- | ' : ''}--- |`,
    ...ROLES.filter(([k]) => light[k]).map(([k, use]) => `| \`${k}\` | ${light[k]} | ${dark ? `${dark[k]} | ` : ''}${use} |`),
    '',
    `Soft surfaces behind a state message: \`errorSurface\`, \`warningSurface\`, \`successSurface\`, \`infoSurface\`; text, secondary text and the action colour read on all of them. Hover and pressed states are the same colour with an overlay of ${t.state.hoverOpacity * 100}% and ${t.state.pressedOpacity * 100}%, not new colours.`,
    '',
    ...(light.neutral50 ? [
      `Neutral scale (${a.colour?.neutral ?? 'tinted'}), from the background towards the text in each theme:`,
      '',
      `| Step | ${NEUTRAL_STEPS.join(' | ')} |`,
      `| --- | ${NEUTRAL_STEPS.map(() => '---').join(' | ')} |`,
      `| Light | ${NEUTRAL_STEPS.map((n) => light[`neutral${n}`]).join(' | ')} |`,
      ...(dark ? [`| Dark | ${NEUTRAL_STEPS.map((n) => dark[`neutral${n}`]).join(' | ')} |`] : []),
      '',
    ] : []),
    '## Spacing and sizes',
    '',
    `${Object.entries(t.space).map(([k, v]) => `\`${k}\` ${v}`).join(' · ')}. Gaps inside a group are smaller than gaps between groups, and they grow outwards (PU-LAY-8).`,
    '',
    `Press area ${t.size.target} × ${t.size.target}, ${t.size.targetInline ?? 24} × ${t.size.targetInline ?? 24} for controls inside a row or a chip; control height ${t.size.control}${t.size.controlCompact && t.size.controlCompact !== t.size.control ? `, ${t.size.controlCompact} in filter bars and toolbars` : ''}; table row ${t.size.row ?? '—'}; content at most ${t.size.contentMax ?? '—'} wide.${t.layout ? ` Navigation ${t.layout.nav}${t.layout.nav === 'side' ? ` ${t.layout.navWidth}` : ''}, side panel ${t.layout.panelWidth}, fields ${Object.values(t.layout.fields).join(' / ')}; breakpoints ${Object.entries(t.layout.breakpoints).map(([k, v]) => `${k} ${v}`).join(', ')}.` : ''}`,
    '',
    ...(t.padding ? [`Padding: card ${t.padding.card}, popover ${t.padding.popover}, side panel ${t.padding.panel}, dialog ${t.padding.dialog} (${t.padding.dialogPhone} on a phone).`, ''] : []),
    '## Type',
    '',
    `${t.font.files?.length ? `Font files: ${t.font.files.map((f) => `${f.family} ${f.weight ?? 400} (\`${f.src}\`)`).join(', ')}. ` : ''}Text: ${t.font.family.text}. Headings: ${t.font.family.heading}.${t.font.family.mono ? ` Numbers and codes: ${t.font.family.mono}.` : ''} Weights: ${Object.entries(t.font.weight).map(([k, v]) => `${k} ${v}`).join(', ')}. Figures: ${t.font.numeric ?? 'normal'}.${t.font.scripts ? ` Scripts: ${t.font.scripts.join(', ')}${t.font.specialLetters ? `; letters ${t.font.specialLetters}` : ''}.` : ''}`,
    '',
    '| Step | Size | Line height |',
    '| --- | --- | --- |',
    ...Object.keys(t.font.size).map((k) => `| \`${k}\` | ${t.font.size[k]} px | ${t.font.lineHeight[k]} |`),
    '',
    '## Shape and depth',
    '',
    `Radius: ${['control', 'card', 'dialog', 'badge'].filter((k) => t.radius[k] !== undefined).map((k) => `\`${k}\` ${t.radius[k] >= PILL ? 'pill' : t.radius[k]}`).join(' · ')} (aliases for theme files: \`sm\` ${t.radius.sm}, \`md\` ${t.radius.md}, \`lg\` ${t.radius.lg}). Border width: \`thin\` ${t.border.thin} for fields and dividers, \`thick\` ${t.border.thick} for a selected control. Depth: ${t.depth ?? 'shadows'}; shadows \`sm\`, \`md\`, \`lg\` — the more important an element, the higher it sits (PU-LAY-6).`,
    '',
    ...(t.components ? ['## Components', '', ...componentRules(t), ''] : []),
    ...(t.icons ? ['## Icons and motion', '', `Icons: ${t.icons.set} (${t.icons.licence ?? 'licence not known: check it before use'}), ${t.icons.size} px, stroke ${t.icons.stroke}. Motion: fast ${t.motion.fast} ms (hover, press, focus), medium ${t.motion.medium} ms (inside a component), slow ${t.motion.slow} ms (dialogs, drawers), easing \`${t.motion.easing}\`. With reduced motion asked for: ${t.motion.reduced === 'fade' ? 'only fades remain' : 'no motion'}.`, ''] : []),
    ...(t.format ? ['## Text and formats', '', `Headings in ${t.format.headingCase} case, buttons in ${t.format.buttonCase} case. Locale ${t.format.locale}: number ${t.format.examples.number ?? '—'}, money ${t.format.examples.money ?? '—'}, date ${t.format.examples.date ?? '—'}, time ${t.format.examples.time ?? '—'}, how long ago ${t.format.examples.relative ?? '—'}.${t.format.voice ? ` Voice: ${t.format.voice}.` : ''}`, ''] : []),
    ...(gaps.length ? ['## Not in the theme file', '', `These values have no key in ${t.meta.input.library}'s theme that was checked (references/libraries.md); take them from \`tokens.css\`:`, '', ...gaps.map((g) => `- ${g}`), ''] : []),
    '## Check',
    '',
    `${result.rows.length} checks: ${result.rows.filter((r) => r.ok).length} pass, ${result.failed.length} fail, ${result.warned.length} warn.`,
    ...result.rows.filter((r) => !r.ok).map((r) => `- ${r.level === 'warn' ? 'Warn' : 'Fail'}: ${r.what} — ${r.got}, need ${r.need}${advice(r)}`),
    ...(t.meta.notes.length ? ['', '## Notes', '', ...t.meta.notes.map((n) => `- ${n}`)] : []),
    '',
  ];
  return lines.join('\n');
}

// ---------- command line ----------
function parseArgs(argv) {
  const out = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (!arg.startsWith('--')) { out._.push(arg); continue; }
    const key = arg.slice(2).replace(/-([a-z])/g, (_, ch) => ch.toUpperCase());
    if (key === 'neutral') out.neutral = true;
    else if (key === 'noDark') out.dark = false;
    else out[key] = argv[++i];
  }
  for (const k of ['base', 'ratio']) if (out[k] !== undefined) out[k] = Number(out[k]);
  return out;
}

export function writeAll(tokens, dir) {
  const result = checkTokens(tokens);
  mkdirSync(dir, { recursive: true });
  const files = ['tokens.json', 'tokens.css'];
  writeFileSync(join(dir, 'tokens.json'), JSON.stringify(tokens, null, 2) + '\n');
  writeFileSync(join(dir, 'tokens.css'), tokensCss(tokens));
  if (tokens.meta.input.library !== 'none') {
    const theme = emitTheme(tokens.meta.input.library, tokens);
    writeFileSync(join(dir, theme.file), theme.content);
    files.push(theme.file);
  }
  writeFileSync(join(dir, 'DESIGN-SYSTEM.md'), systemDoc(tokens, result));
  files.push('DESIGN-SYSTEM.md', ...writeSpecimens(tokens, dir));
  return { result, files };
}

function selftest() {
  const brands = ['#1f6feb', '#0c6b78', '#7c3aed', '#e11d48', '#f59e0b', '#16a34a', '#fde047', '#f9a8d4', '#111827', '#f5f5f5', '#808080'];
  let bad = 0, ran = 0;
  const fail = (label, result) => { bad++; console.log(`FAIL ${label}`); result.failed.forEach((r) => console.log(`   ${r.what}: ${r.got}, need ${r.need}`)); };
  for (const brand of brands) {
    for (const density of ['comfortable', 'compact']) {
      for (const neutral of [false, true]) {
        const tokens = makeTokens({ brand, density, neutral });
        const result = checkTokens(tokens);
        ran++;
        if (!result.ok) fail(`${brand} ${density}${neutral ? ' neutral' : ''}`, result);
        for (const library of LIBRARIES) emitTheme(library, tokens);
      }
    }
  }
  // Answers fixtures: every primary colour under each fixture's other answers, both dark variants
  const dir = join(dirname(fileURLToPath(import.meta.url)), 'fixtures');
  const fixtures = readdirSync(dir).filter((f) => f.endsWith('.json')).sort();
  for (const file of fixtures) {
    const answers = JSON.parse(readFileSync(join(dir, file), 'utf8'));
    for (const primary of [answers.colour.primary, ...brands]) {
      for (const dark of ['dim', 'black']) {
        const tokens = makeFromAnswers(merge(answers, { colour: { primary, dark } }));
        const result = checkTokens(tokens);
        ran++;
        if (!result.ok) fail(`${file} ${primary} ${dark}`, result);
        for (const library of LIBRARIES) emitTheme(library, tokens);
        systemDoc(tokens, result);
        specimenHtml(tokens); kitHtml(tokens);
      }
    }
  }
  // A bad answer must fail with the answer to change
  const broken = checkTokens(makeFromAnswers({ colour: { primary: '#1f6feb' }, shape: { control: 12, card: 8, dialog: 4 }, motion: { fast: 300 } }));
  const named = ['shape.card', 'shape.dialog', 'motion.fast'].every((id) => broken.failed.some((r) => r.answer === id && r.fix));
  if (!named) { bad++; console.log('FAIL a broken answers set did not name the answers to change'); }
  console.log(bad ? `selftest: ${bad} failed` : `selftest: ${ran} palettes pass (${fixtures.length} answers fixtures), ${LIBRARIES.length} theme writers ran on each, broken answers are named`);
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
    const { _, out = 'design-system', answers, ...flags } = args;
    const tokens = answers ? makeFromAnswers(JSON.parse(readFileSync(resolve(answers), 'utf8'))) : makeTokens(flags);
    const dir = resolve(out);
    const { result, files } = writeAll(tokens, dir);
    console.log(report(result));
    console.log(`\nWritten to ${dir}: ${files.join(', ')}`);
    tokens.meta.notes.forEach((n) => console.log(`note: ${n}`));
    process.exit(result.ok ? 0 : 1);
  }
  console.log('Usage: node tokens.mjs make --answers answers.json [--out dir] | make --brand "#1f6feb" [--library …] [--out dir] | check <tokens.json> | selftest');
  process.exit(command ? 1 : 0);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main();
