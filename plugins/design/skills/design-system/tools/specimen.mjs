#!/usr/bin/env node
// A live specimen of a design system, for the person to react to ("darker", "rounder"), and a kit of every component state.
//   node specimen.mjs <tokens.json> [--out dir]     writes specimen.html and kit.html next to tokens.json, or into --out
// Both pages are self-contained: inline CSS made only from the tokens, no network, a light/dark switch (?theme=dark).
// No dependencies. Node 18 or later. tokens.mjs make calls writeSpecimens() after every generation.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

// ---------- small helpers (copied, not imported, so that this file works alone) ----------
const rgb = (hex) => { const h = hex.replace('#', ''); return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)); };
const lum = (hex) => { const [r, g, b] = rgb(hex).map((v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const kebab = (s) => s.replace(/[A-Z]/g, (c) => '-' + c.toLowerCase());
const PILL = 999;

// Tokens of 0.11 lack some roles and blocks; fill them from what they have
function normalise(tokens) {
  const fillRoles = (p) => p && ({
    actionSurface: p.surface, link: p.action, selected: p.action, selectedSurface: p.surface, checkedBorder: p.action, onError: '#ffffff',
    raised: p.background, scrim: 'rgba(0, 0, 0, 0.5)', toast: p.text, onToast: p.background, ...p,
  });
  const r = tokens.radius;
  return {
    ...tokens,
    color: { light: fillRoles(tokens.color.light), ...(tokens.color.dark ? { dark: fillRoles(tokens.color.dark) } : {}) },
    radius: { control: r.control ?? r.md, card: r.card ?? r.lg, dialog: r.dialog ?? r.lg, badge: r.badge ?? r.sm, ...r },
    size: { row: tokens.size.control, contentMax: 1200, ...tokens.size },
    focus: tokens.focus ?? { width: 2, offset: 2 },
    motion: tokens.motion ?? { fast: 120, medium: 200, slow: 300, easing: 'ease', reduced: 'remove' },
    icons: tokens.icons ?? { set: '—', stroke: 1.5, size: 20 },
    layout: tokens.layout ?? null,
    components: {
      button: { secondary: 'outline', tertiary: 'text' }, field: 'outlined', table: 'lines', tabs: 'underline', badge: 'soft', selected: 'fill',
      choice: 'segmented', danger: 'filled', count: 'badge', inlineState: 'word',
      card: { border: true, shadow: 'sm' }, ...(tokens.components ?? {}),
    },
    format: tokens.format ?? { headingCase: 'sentence', buttonCase: 'sentence', locale: 'en-GB', currency: 'EUR', dateStyle: 'medium', hour12: false, examples: {} },
  };
}

// ---------- CSS from the tokens ----------
function css(t) {
  const colours = (p) => Object.entries(p).map(([k, v]) => `--color-${kebab(k)}:${v};`).join('');
  const shadows = (s) => Object.entries(s).map(([k, v]) => `--shadow-${k}:${v};`).join('');
  const px = (v) => `${v}px`;
  const shared = [
    ...Object.entries(t.space).map(([k, v]) => `--space-${k}:${px(v)};`),
    ...Object.entries(t.font.family).map(([k, v]) => `--font-${k}:${v};`),
    ...Object.entries(t.font.weight).map(([k, v]) => `--font-weight-${k}:${v};`),
    ...Object.entries(t.font.size).map(([k, v]) => `--font-size-${k}:${px(v)};`),
    ...Object.entries(t.font.lineHeight).map(([k, v]) => `--line-height-${k}:${v};`),
    `--font-numeric:${t.font.numeric ?? 'normal'};`,
    ...Object.entries(t.radius).map(([k, v]) => `--radius-${k}:${px(v)};`),
    ...Object.entries(t.border).map(([k, v]) => `--border-${k}:${px(v)};`),
    ...Object.entries(t.size).map(([k, v]) => `--size-${kebab(k)}:${px(v)};`),
    `--focus-width:${px(t.focus.width)};--focus-offset:${px(t.focus.offset)};`,
    `--icon-size:${px(t.icons.size)};--icon-stroke:${t.icons.stroke};`,
    `--motion-fast:${t.motion.fast}ms;--motion-medium:${t.motion.medium}ms;--motion-slow:${t.motion.slow}ms;--motion-easing:${t.motion.easing};`,
  ].join('');
  const c = t.components;
  const padX = t.space.sm >= 16 ? 'var(--space-sm)' : 'var(--space-md)';
  const gap = t.space.xs >= 8 ? 'var(--space-xs)' : 'var(--space-sm)';
  const bold = 'var(--font-weight-bold)';
  const overlay = (n) => `linear-gradient(color-mix(in srgb,currentColor ${n}%,transparent),color-mix(in srgb,currentColor ${n}%,transparent))`;
  const field = {
    outlined: 'background:var(--color-background);border:var(--border-thin) solid var(--color-border-control);border-radius:var(--radius-control);',
    filled: 'background:var(--color-surface);border:0;border-bottom:var(--border-thin) solid var(--color-border-control);border-radius:var(--radius-control) var(--radius-control) 0 0;',
    underlined: 'background:transparent;border:0;border-bottom:var(--border-thin) solid var(--color-border-control);border-radius:0;padding-left:0;padding-right:0;',
  }[c.field] ?? '';
  const secondary = c.button.secondary === 'tinted'
    ? 'background-color:var(--color-action-surface);color:var(--color-action-text,var(--color-action));border-color:transparent;'
    : 'background-color:transparent;color:var(--color-action-text,var(--color-action));border-color:var(--color-action-text,var(--color-action));';
  const tabs = {
    underline: '.tabs{display:flex;gap:var(--space-md);border-bottom:var(--border-thin) solid var(--color-border-subtle)}.tab{padding:0 2px;border-bottom:var(--border-thick) solid transparent;margin-bottom:calc(-1*var(--border-thin))}.tab[aria-selected=true]{border-bottom-color:var(--color-selected);color:var(--color-text);font-weight:' + bold + '}',
    pills: '.tabs{display:flex;gap:' + gap + '}.tab{padding:0 var(--space-sm);border-radius:var(--radius-control)}.tab[aria-selected=true]{background:var(--color-selected-surface);color:var(--color-text);font-weight:' + bold + '}',
    segmented: '.tabs{display:inline-flex;gap:2px;padding:3px;background:var(--color-surface);border:var(--border-thin) solid var(--color-border-subtle);border-radius:var(--radius-control)}.tab{padding:0 var(--space-sm);border-radius:calc(var(--radius-control) - 3px)}.tab[aria-selected=true]{background:var(--color-background);color:var(--color-text);font-weight:' + bold + ';box-shadow:var(--shadow-sm)}',
  }[c.tabs] ?? '';
  const selectedRow = {
    fill: 'background:var(--color-selected-surface);',
    border: 'box-shadow:inset var(--border-thick) 0 0 var(--color-selected);',
    mark: 'box-shadow:inset 4px 0 0 var(--color-selected);',
  }[c.selected] ?? '';
  const table = {
    lines: 'tbody tr{border-bottom:var(--border-thin) solid var(--color-border-subtle)}',
    zebra: 'tbody tr:nth-child(even){background:var(--color-surface)}',
    none: '',
  }[c.table] ?? '';
  const badge = {
    soft: (s) => `.badge.${s}{background:var(--color-${s}-surface);color:var(--color-${s})}`,
    solid: (s) => `.badge.${s}{background:var(--color-${s});color:var(--color-background)}`,
    dot: (s) => `.badge.${s}{background:transparent;color:var(--color-text);padding-left:0}.badge.${s}::before{content:"";width:8px;height:8px;border-radius:50%;background:var(--color-${s})}`,
  }[c.badge] ?? (() => '');
  const neutralBadge = { soft: 'background:var(--color-surface);color:var(--color-text);', solid: 'background:var(--color-text);color:var(--color-background);', dot: 'background:transparent;color:var(--color-text);padding-left:0;' }[c.badge];
  const secBadge = t.color.light.secondary
    ? (c.badge === 'solid' ? '.badge.accent{background:var(--color-secondary);color:var(--color-on-secondary)}' : c.badge === 'dot' ? '.badge.accent{background:transparent;color:var(--color-text);padding-left:0}.badge.accent::before{content:"";width:8px;height:8px;border-radius:50%;background:var(--color-secondary)}' : '.badge.accent{background:var(--color-secondary-surface);color:var(--color-text)}')
    : '';
  const reduced = t.motion.reduced === 'fade' ? '*{transition-property:opacity!important}.spin{animation:none!important}' : '*{transition:none!important}.spin{animation:none!important}';
  const faces = (t.font.files ?? []).map((f) => `@font-face{font-family:"${f.family}";src:url("${f.src}");font-weight:${f.weight ?? 400};font-style:${f.style ?? 'normal'};${f.unicodeRange ? `unicode-range:${f.unicodeRange};` : ''}font-display:swap}`).join('');
  return `${faces}
:root{${shared}${colours(t.color.light)}${shadows(t.shadow.light)}color-scheme:light}
${t.color.dark ? `[data-theme=dark]{${colours(t.color.dark)}${shadows(t.shadow.dark)}color-scheme:dark}` : ''}
*{box-sizing:border-box}
html,body{margin:0;background:var(--color-background);color:var(--color-text)}
body{font-family:var(--font-text);font-size:var(--font-size-md);line-height:var(--line-height-md);font-weight:var(--font-weight-regular)}
main{max-width:var(--size-content-max);margin:0 auto;padding:var(--space-lg) var(--space-md) var(--space-xxl)}
h1,h2,h3{font-family:var(--font-heading);font-weight:${bold};margin:0}
h1{font-size:var(--font-size-xxl);line-height:var(--line-height-xxl);letter-spacing:-0.01em}
h2{font-size:var(--font-size-xl);line-height:var(--line-height-xl);margin:var(--space-xxl) 0 var(--space-sm)}
h3{font-size:var(--font-size-md);line-height:var(--line-height-md);margin:0 0 ${gap}}
p{margin:0 0 ${gap}}
.muted{color:var(--color-text-muted)}
.small{font-size:var(--font-size-sm);line-height:var(--line-height-sm)}
.num{font-variant-numeric:var(--font-numeric)}
.mono{font-family:var(--font-mono,var(--font-text))}
.num .unit{font-family:var(--font-text)}
.btn.danger{background-color:${c.danger === 'outline' ? 'transparent;color:var(--color-error);border-color:var(--color-error)' : 'var(--color-error);color:var(--color-on-error)'}}
.input.compact,.btn.compact{min-height:var(--size-control-compact,var(--size-control))}
.seg.compact button{min-height:calc(var(--size-control-compact,var(--size-control)) - 8px)}
.chip-f{display:inline-flex;align-items:center;gap:4px;padding:0 0 0 10px;min-height:32px;border:var(--border-thin) solid var(--color-border-control);border-radius:var(--radius-badge);background:var(--color-background);font-size:var(--font-size-sm)}
.chip-f button{width:var(--size-target-inline,24px);height:var(--size-target-inline,24px);display:inline-grid;place-items:center;border:0;background:none;color:inherit;border-radius:50%;cursor:pointer;margin-right:4px}.chip-f .ico{width:16px;height:16px}
.pop{background:var(--color-raised);border:var(--border-thin) solid var(--color-border-subtle);border-radius:var(--radius-card);box-shadow:var(--shadow-md);padding:var(--padding-popover,var(--space-md));width:320px;max-width:100%}
.facts{display:grid;grid-template-columns:minmax(120px,max-content) 1fr;gap:var(--space-sm) var(--space-md);margin:0}.facts dt{color:var(--color-text-muted)}.facts dd{margin:0}
.msg{background:var(--color-surface);border-radius:var(--radius-control);padding:${gap} ${padX};max-width:520px}.msg.ours{background:var(--color-info-surface)}
.cal{display:grid;grid-template-columns:repeat(7,36px);gap:2px;text-align:center;font-size:var(--font-size-sm)}.cal span{height:36px;display:grid;place-items:center;border-radius:var(--radius-control)}.cal .sel{background:var(--color-action);color:var(--color-on-action);box-shadow:inset 0 0 0 var(--border-thick) var(--color-checked-border);font-weight:${bold}}.cal .hd{color:var(--color-text-muted)}
.opt{display:block;padding:${gap} ${padX};border-radius:var(--radius-control)}.opt.on{background:var(--color-selected-surface);font-weight:${bold}}
.seg{display:inline-flex;gap:2px;padding:3px;background:var(--color-surface);border:var(--border-thin) solid var(--color-border-control);border-radius:var(--radius-control)}
.seg button{min-height:calc(var(--size-control) - 8px);padding:0 var(--space-sm);border:0;background:none;font:inherit;color:var(--color-text-muted);border-radius:calc(var(--radius-control) - 3px);cursor:pointer}
.seg button[aria-pressed=true]{background:var(--color-background);color:var(--color-text);font-weight:${bold};box-shadow:inset 0 0 0 var(--border-thin) var(--color-checked-border)}
.note{display:flex;gap:${gap};align-items:flex-start;padding:${gap} ${padX};border-radius:var(--radius-control);color:var(--color-text);max-width:520px}
.note>.ico{flex:none;margin-top:2px}
${['error', 'warning', 'success', 'info'].map((s) => `.note.${s}{background:var(--color-${s}-surface)}.note.${s}>.ico,.state.${s}{color:var(--color-${s})}`).join('')}
.state{display:inline-flex;gap:4px;align-items:center;font-weight:${bold}}
.state .ico{width:16px;height:16px}
.steps{list-style:none;margin:0;padding:0;max-width:420px}
.steps li{display:grid;grid-template-columns:24px 1fr;gap:${gap};position:relative;padding-bottom:var(--space-md)}
.steps li:not(:last-child)::before{content:"";position:absolute;left:11px;top:26px;bottom:2px;border-left:var(--border-thick) solid var(--color-border-control)}
.steps .state{align-self:start;width:24px;height:24px;justify-content:center}.steps .state .ico{width:20px;height:20px}
.meter{height:8px;border-radius:4px;background:var(--color-border-control);overflow:hidden;max-width:240px}
.meter>span{display:block;height:100%;background:var(--color-text)}
.meter.full>span{background:var(--color-warning)}
.strip{display:flex;height:12px;max-width:360px;background:var(--color-success-surface);border-radius:2px;overflow:hidden}
.strip>span{background:var(--color-error)}
.skel{height:12px;border-radius:4px;background:var(--color-neutral200,var(--color-surface));margin:6px 0}
.count{margin-left:6px;display:inline-flex;align-items:center;gap:2px;padding:0 6px;border-radius:999px;font-size:var(--font-size-sm);${c.count === 'number' ? 'color:var(--color-text-muted);font-weight:normal' : 'background:var(--color-warning-surface);color:var(--color-warning);font-weight:' + bold}}
a{color:var(--color-link);text-decoration:underline;text-underline-offset:2px}
header.top{display:flex;justify-content:space-between;align-items:flex-start;gap:var(--space-md);flex-wrap:wrap;padding-bottom:var(--space-md);border-bottom:var(--border-thin) solid var(--color-border-subtle)}
.row{display:flex;flex-wrap:wrap;gap:${gap} var(--space-sm);align-items:center}
.stack>*+*{margin-top:var(--space-sm)}
.grid{display:grid;gap:var(--space-md);grid-template-columns:repeat(auto-fill,minmax(min(100%,260px),1fr))}
.ico{width:var(--icon-size);height:var(--icon-size);flex:none;fill:none;stroke:currentColor;stroke-width:var(--icon-stroke);stroke-linecap:round;stroke-linejoin:round}
:focus-visible,.is-focus{outline:var(--focus-width) solid var(--color-focus);outline-offset:var(--focus-offset)}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:${gap};min-height:var(--size-control);padding:0 ${padX};font:inherit;font-weight:${bold};border:var(--border-thin) solid transparent;border-radius:var(--radius-control);cursor:pointer;transition:background-image var(--motion-fast) var(--motion-easing);text-decoration:none;white-space:nowrap}
.btn.primary{background-color:var(--color-action);color:var(--color-on-action)}
.btn.secondary{${secondary}}
.btn.tertiary{background-color:transparent;color:var(--color-action-text,var(--color-action));text-decoration:underline;text-underline-offset:3px;padding-left:${gap};padding-right:${gap}}
.btn:hover,.btn.is-hover{background-image:${overlay(8)}}
.btn:active,.btn.is-active{background-image:${overlay(16)}}
.btn.is-disabled,.btn:disabled{background-color:var(--color-surface);background-image:none;color:var(--color-text-muted);border-color:var(--color-border-subtle);cursor:not-allowed;text-decoration:none}
.spin{width:1em;height:1em;border-radius:50%;border:2px solid currentColor;border-right-color:transparent;animation:spin .8s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}
.field{display:flex;flex-direction:column;gap:4px;max-width:360px}
.field label{font-weight:${bold}}
.input{display:flex;align-items:center;gap:${gap};min-height:var(--size-control);padding:0 ${padX};font:inherit;color:var(--color-text);width:100%;${field}}
.input .ph{color:var(--color-text-muted)}
.input.is-error{border-color:var(--color-error);border-width:var(--border-thick)}
.input.is-disabled{background:var(--color-surface);color:var(--color-text-muted);border-color:var(--color-border-subtle)}
.error-msg{display:flex;gap:6px;align-items:flex-start;color:var(--color-error);font-size:var(--font-size-sm);line-height:var(--line-height-sm)}
.input .end{margin-left:auto;color:var(--color-text-muted)}
.check{display:inline-flex;align-items:center;gap:${gap};cursor:pointer}
.box{width:22px;height:22px;border:var(--border-thick) solid var(--color-border-control);border-radius:min(6px,var(--radius-control));display:inline-grid;place-items:center;color:var(--color-on-action);background:var(--color-background)}
.box .ico{width:16px;height:16px}
.box.round{border-radius:50%}
.box.on{background:var(--color-action);border-color:var(--color-checked-border)}
.box.round.on{background:var(--color-action);box-shadow:inset 0 0 0 5px var(--color-action),inset 0 0 0 12px var(--color-on-action)}
.box.is-disabled{background:var(--color-surface);border-color:var(--color-border-subtle)}
.switch{width:44px;height:26px;border-radius:13px;background:var(--color-border-control);position:relative;display:inline-block;transition:background var(--motion-fast) var(--motion-easing)}
.switch::after{content:"";position:absolute;top:3px;left:3px;width:20px;height:20px;border-radius:50%;background:var(--color-background);transition:left var(--motion-fast) var(--motion-easing)}
.switch.on{background:var(--color-action);box-shadow:inset 0 0 0 var(--border-thick) var(--color-checked-border)}.switch.on::after{left:21px;background:var(--color-on-action)}
.tab{min-height:var(--size-control);display:inline-flex;align-items:center;color:var(--color-text-muted);cursor:pointer;background:none;border:0;font:inherit}
.tab:hover,.tab.is-hover{color:var(--color-text)}
${tabs}
.badge{display:inline-flex;align-items:center;gap:6px;padding:2px 10px;border-radius:var(--radius-badge);font-size:var(--font-size-sm);line-height:var(--line-height-sm);font-weight:${bold}}
.badge.neutral{${neutralBadge}}
${['error', 'warning', 'success', 'info'].map(badge).join('')}
${secBadge}
.table-wrap{overflow-x:auto;border:var(--border-thin) solid var(--color-border-subtle);border-radius:var(--radius-card)}
table{border-collapse:collapse;width:100%;min-width:560px}
th{text-align:left;font-weight:${bold};background:var(--color-surface);color:var(--color-text-muted);font-size:var(--font-size-sm);height:var(--size-row);padding:0 ${padX}}
td{height:var(--size-row);padding:0 ${padX};vertical-align:middle}
td.n,th.n{text-align:right}
td.name{max-width:280px}
td.name span{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
${table}
tbody tr:hover,tbody tr.is-hover{background-image:${overlay(4)}}
tbody tr.is-selected{${selectedRow}}
.card{background:var(--color-background);border-radius:var(--radius-card);padding:var(--padding-card,var(--space-md));${c.card.border ? 'border:var(--border-thin) solid var(--color-border-subtle);' : ''}${c.card.shadow && c.card.shadow !== 'none' ? 'box-shadow:var(--shadow-sm);' : ''}}
.scrim{background:var(--color-scrim);border-radius:var(--radius-card);padding:var(--space-lg) var(--space-md);display:grid;place-items:center}
.dialog{--pad:var(--padding-dialog,var(--space-md));background:var(--color-raised);border:var(--border-thin) solid var(--color-border-subtle);border-radius:var(--radius-dialog);box-shadow:var(--shadow-lg);padding:var(--pad);max-width:440px;width:100%}
.toast{display:flex;gap:${gap};align-items:center;background:var(--color-toast);color:var(--color-on-toast);border-radius:var(--radius-control);padding:${gap} ${padX};box-shadow:var(--shadow-md);max-width:440px}
.toast a{color:inherit}
.empty{text-align:center;padding:var(--space-xl) var(--space-md);border:var(--border-thin) dashed var(--color-border-subtle);border-radius:var(--radius-card)}
.empty>.ico{width:40px;height:40px;color:var(--color-text-muted)}
.swatches{display:grid;gap:${gap};grid-template-columns:repeat(auto-fill,minmax(min(100%,200px),1fr))}
.swatch{display:flex;gap:${gap};align-items:center;font-size:var(--font-size-sm);line-height:var(--line-height-sm)}
.chip{width:44px;height:44px;border-radius:var(--radius-control);border:var(--border-thin) solid var(--color-border-subtle);flex:none}
[data-theme=light] .only-dark,[data-theme=dark] .only-light{display:none!important}
.kit{border-collapse:collapse;min-width:900px}
.kit th,.kit td{border-bottom:var(--border-thin) solid var(--color-border-subtle);padding:var(--space-sm) ${padX};vertical-align:top;height:auto;background:none}
.kit thead th{position:sticky;top:0;background:var(--color-background)}
.kit td .why{display:block;margin-top:4px;max-width:180px}
.type-row{display:grid;grid-template-columns:120px 1fr;gap:var(--space-sm);align-items:baseline;padding:${gap} 0;border-bottom:var(--border-thin) solid var(--color-border-subtle)}
@media (prefers-reduced-motion:reduce){${reduced}}
`;
}

// ---------- icons: plain stand-in shapes, the chosen set replaces them in the product ----------
const ICONS = {
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  chevron: '<path d="M6 9l6 6 6-6"/>',
  alert: '<circle cx="12" cy="12" r="9"/><path d="M12 7.5v5.5M12 16.5v.01"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.5v.01"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4 4"/>',
  inbox: '<path d="M3.5 13.5l2.5-8h12l2.5 8v5h-17z"/><path d="M3.5 13.5h5l1 2.5h5l1-2.5h5"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
};
const icon = (name, label) => `<svg class="ico" viewBox="0 0 24 24" ${label ? `role="img" aria-label="${esc(label)}"` : 'aria-hidden="true"'}>${ICONS[name]}</svg>`;

// ---------- sample content, original and product-neutral ----------
const SCRIPT_SAMPLES = {
  latin: 'Sphinx of black quartz, judge my vow — 0123456789',
  cyrillic: 'Съешь ещё этих мягких булок — Ёё Йй Щщ Ъъ',
  greek: 'Ξεσκεπάζω την ψυχοφθόρα βδελυγμία',
  arabic: 'مرحبا ١٢٣',
  hebrew: 'שלום 123',
  devanagari: 'नमस्ते १२३',
  cjk: '你好 こんにちは 안녕하세요',
};

function formatters(f) {
  const safe = (fn, fallback) => { try { return fn(); } catch { return fallback; } };
  const d = f.moneyDecimals ?? 'auto';
  const digits = d === 'auto' ? { minimumFractionDigits: 0, maximumFractionDigits: 2 } : { minimumFractionDigits: Number(d), maximumFractionDigits: Number(d) };
  const money = (n) => safe(() => new Intl.NumberFormat(f.locale, { style: 'currency', currency: f.currency, ...digits }).format(n), String(n));
  // Digits in the numeric face, the currency word in the text face: a mono face spaces letters such as ʻ like digits
  const moneyHtml = (n) => safe(() => new Intl.NumberFormat(f.locale, { style: 'currency', currency: f.currency, ...digits }).formatToParts(n)
    .map((x) => (x.type === 'currency' ? `<span class="unit">${esc(x.value)}</span>` : esc(x.value))).join(''), esc(String(n)));
  const num = (n) => safe(() => new Intl.NumberFormat(f.locale).format(n), String(n));
  const numeric = (v) => {
    const parts = new Intl.DateTimeFormat(f.locale, { day: '2-digit', month: '2-digit', year: 'numeric', timeZone: 'UTC' }).formatToParts(v);
    return parts.map((p) => (p.type === 'literal' && f.dateSeparator ? f.dateSeparator : p.value)).join('');
  };
  const date = (v) => safe(() => (f.dateStyle === 'numeric' ? numeric(v) : new Intl.DateTimeFormat(f.locale, { dateStyle: f.dateStyle, timeZone: 'UTC' }).format(v)), v.toISOString().slice(0, 10));
  return { money, moneyHtml, num, date };
}
const caseOf = (mode, s) => (mode === 'upper' ? s.toUpperCase() : mode === 'title' ? s.replace(/\b\w/g, (c) => c.toUpperCase()) : s);

function page(t, title, body) {
  const dark = !!t.color.dark;
  return `<!doctype html>
<html lang="en" data-theme="light">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<style>${css(t)}</style>
<script>
(function(){var q=new URLSearchParams(location.search).get('theme');var d=${dark}&&(q?q==='dark':matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.setAttribute('data-theme',d?'dark':'light');})();
</script>
</head>
<body>
<main>
${body}
</main>
<script>
var b=document.getElementById('theme');if(b){b.addEventListener('click',function(){var h=document.documentElement;var d=h.getAttribute('data-theme')==='dark';h.setAttribute('data-theme',d?'light':'dark');b.setAttribute('aria-pressed',String(!d));});}
</script>
</body>
</html>
`;
}

function header(t, title, other) {
  const fam = t.font.family;
  return `<header class="top">
  <div>
    <h1>${esc(title)}</h1>
    <p class="muted small">Primary ${esc(t.meta?.input?.brand ?? t.color.light.brand ?? '')} · text ${esc(fam.text)} · headings ${esc(fam.heading)}${fam.mono ? ` · numbers ${esc(fam.mono)}` : ''} · icons ${esc(t.icons.set)} (stand-in shapes here).<br>${t.font.files?.length ? `Font files: ${esc([...new Set(t.font.files.map((f) => f.family))].join(', '))} from type.files.` : 'Typefaces show only if installed on this computer: the page loads nothing from the network.'} ${other}</p>
  </div>
  ${t.color.dark ? '<button id="theme" class="btn secondary" type="button" aria-pressed="false">Switch light / dark</button>' : '<span class="muted small">No dark theme</span>'}
</header>`;
}

function swatches(t) {
  const roles = ['background', 'surface', 'text', 'textMuted', 'action', 'onAction', 'actionText', 'actionSurface', 'link', 'selected', 'selectedSurface', 'secondary', 'onSecondary', 'secondarySurface', 'checkedBorder', 'borderControl', 'borderSubtle', 'focus', 'error', 'onError', 'warning', 'success', 'info', 'errorSurface', 'warningSurface', 'successSurface', 'infoSurface', 'raised', 'toast', 'onToast', 'brand'];
  const grid = (p, cls) => `<div class="swatches ${cls}">${roles.filter((r) => p[r]).map((r) => {
    const pair = { onAction: 'action', onSecondary: 'secondary', onError: 'error', onToast: 'toast' }[r];
    const against = pair ? p[pair] : p.background;
    const label = pair ? `on ${pair}` : 'on background';
    return `<div class="swatch"><span class="chip" style="background:var(--color-${kebab(r)})"></span><span><b>${r}</b><br><span class="num mono">${p[r]}</span><br><span class="muted">${ratio(p[r], against).toFixed(2)}:1 ${label}</span></span></div>`;
  }).join('')}</div>`;
  const neutrals = (p, cls) => p.neutral50 ? `<div class="row ${cls}" style="margin-top:var(--space-sm)">${[50, 100, 200, 300, 400, 500, 600, 700, 800, 900].map((n) => `<span title="neutral${n} ${p[`neutral${n}`]}" class="chip" style="background:var(--color-neutral${n})"></span>`).join('')}<span class="muted small">neutral 50–900</span></div>` : '';
  return `${grid(t.color.light, 'only-light')}${t.color.dark ? grid(t.color.dark, 'only-dark') : ''}${neutrals(t.color.light, 'only-light')}${t.color.dark ? neutrals(t.color.dark, 'only-dark') : ''}`;
}

function typeScale(t) {
  const rows = Object.keys(t.font.size).reverse().map((k) => {
    const heading = ['lg', 'xl', 'xxl', 'xxxl'].includes(k);
    const style = `font-size:var(--font-size-${k});line-height:var(--line-height-${k});${heading ? `font-family:var(--font-heading);font-weight:var(--font-weight-bold);${['xxl', 'xxxl'].includes(k) ? 'letter-spacing:-0.01em;' : ''}` : ''}`;
    return `<div class="type-row"><span class="muted small">${k} · ${t.font.size[k]}/${t.font.lineHeight[k]}</span><span style="${style}">${heading ? 'Orders ship the same day' : 'Your order is packed and leaves the store within the hour. You can change the address until then.'}</span></div>`;
  }).join('');
  const scripts = (t.font.scripts ?? ['latin']).map((s) => `<div class="type-row"><span class="muted small">${esc(s)}</span><span>${esc(SCRIPT_SAMPLES[s] ?? s)}</span></div>`).join('');
  const special = t.font.specialLetters ? `<div class="type-row"><span class="muted small">letters</span><span>${esc(t.font.specialLetters)} — <b>${esc(t.font.specialLetters)}</b></span></div>` : '';
  const weights = Object.entries(t.font.weight).map(([k, w]) => `<span style="font-weight:${w}">${k} ${w}</span>`).join(' · ');
  const f = t.format.examples ?? {};
  return `${rows}${scripts}${special}
<div class="type-row"><span class="muted small">weights</span><span>${weights}</span></div>
<div class="type-row"><span class="muted small">formats</span><span class="num">${esc(f.number ?? '')} · ${esc(f.money ?? '')} · ${esc(f.date ?? '')} · ${esc(f.time ?? '')}</span></div>`;
}

function buttons(t) {
  const label = (s) => esc(caseOf(t.format.buttonCase, s));
  const row = (kind, text) => `<div class="row">
  <button class="btn ${kind}" type="button">${label(text)}</button>
  <button class="btn ${kind} is-hover" type="button">${label('Hover')}</button>
  <button class="btn ${kind} is-focus" type="button">${label('Focus')}</button>
  <button class="btn ${kind} is-active" type="button">${label('Pressed')}</button>
  <button class="btn ${kind}" type="button" aria-busy="true"><span class="spin" aria-hidden="true"></span>${label('Saving')}</button>
  <button class="btn ${kind} is-disabled" type="button" aria-disabled="true">${label('Unavailable')}</button>
</div>`;
  return `<div class="stack">${row('primary', 'Place order')}${row('secondary', 'Save draft')}${row('tertiary', 'Remove item')}</div>
<p class="muted small" style="margin-top:var(--space-sm)">Primary: one per screen. Secondary: other actions. Tertiary: repeated and destructive actions. A disabled button always says why next to it.</p>`;
}

function fields(t) {
  return `<div class="grid">
  <div class="field"><label for="f1">Delivery address</label><span class="small muted">Street, house, flat</span><div class="input" id="f1"><span class="ph">12 Garden Lane, flat 4</span></div></div>
  <div class="field"><label for="f2">Phone</label><span class="small muted">For the courier only</span><div class="input is-focus" id="f2">+00 123 456 789</div></div>
  <div class="field"><label for="f3">Promo code</label><span class="small muted">Optional</span><div class="input is-error" id="f3">SPRING</div><span class="error-msg">${icon('alert')}<span>This code ended on 1 March. Remove it or enter another.</span></span></div>
  <div class="field"><label for="f4">Delivery window</label><span class="small muted">Today</span><div class="input" id="f4">14:00–16:00<span class="end">${icon('chevron')}</span></div></div>
  <div class="field"><label for="f5">Search</label><span class="small muted">&nbsp;</span><div class="input" id="f5">${icon('search')}<span class="ph">Name or code</span></div></div>
  <div class="field"><label for="f6">Account number</label><span class="small muted">Set by support</span><div class="input is-disabled num mono" id="f6">1234 5678 9012</div></div>
</div>
<div class="row" style="margin-top:var(--space-md);gap:var(--space-md)">
  <span class="check"><span class="box on">${icon('check')}</span>Leave at the door</span>
  <span class="check"><span class="box"></span>Call on arrival</span>
  <span class="check"><span class="box round on"></span>Card</span>
  <span class="check"><span class="box round"></span>Cash</span>
  <span class="check"><span class="switch on"></span>Order updates</span>
  <span class="check"><span class="switch"></span>News</span>
</div>`;
}

function tabsAndBadges(t) {
  const accent = t.color.light.secondary ? '<span class="badge accent">New</span>' : '';
  return `<div class="tabs" role="tablist"><button class="tab" role="tab" aria-selected="true">Active</button><button class="tab" role="tab" aria-selected="false">Scheduled</button><button class="tab is-hover" role="tab" aria-selected="false">Past</button></div>
<div class="row" style="margin-top:var(--space-md)"><span class="badge success">${t.components.badge !== 'dot' ? icon('check') : ''}Delivered</span><span class="badge warning">Delayed</span><span class="badge error">Failed</span><span class="badge info">On the way</span><span class="badge neutral">Draft</span>${accent}</div>`;
}

function tableHtml(t, f) {
  const rows = [
    ['Weekly basket', 'success', 'Delivered', new Date(Date.UTC(2026, 2, 14)), 42.5],
    ['A product with a very long name that does not fit in the column and has to be cut without hiding which row it is', 'info', 'On the way', new Date(Date.UTC(2026, 2, 15)), 7.9],
    ['Bulk order for the office', 'warning', 'Delayed', new Date(Date.UTC(2026, 2, 16)), 1234567.89],
    ['Single item', 'error', 'Failed', new Date(Date.UTC(2026, 2, 17)), 0.5],
  ];
  return `<div class="table-wrap"><table>
<thead><tr><th>Name</th><th>Status</th><th>Date</th><th class="n">Amount</th></tr></thead>
<tbody>${rows.map(([n, s, label, d, a], i) => `<tr class="${i === 1 ? 'is-selected' : ''}"><td class="name"><span title="${esc(n)}">${esc(n)}</span></td><td><span class="badge ${s}">${label}</span></td><td class="num">${esc(f.date(d))}</td><td class="n num mono">${f.moneyHtml(a)}</td></tr>`).join('')}</tbody>
</table></div>
<p class="muted small" style="margin-top:${'var(--space-xs)'}">Row 2 is selected; long names are cut with the full name on hover; amounts align by the right edge.</p>`;
}

function surfaces(t, f) {
  const label = (s) => esc(caseOf(t.format.buttonCase, s));
  return `<div class="grid">
  <div class="card"><h3>Order summary</h3><p class="muted small">3 items · arrives today</p><p class="num" style="font-size:var(--font-size-xl);font-weight:var(--font-weight-bold);margin:var(--space-sm) 0">${f.moneyHtml(64.9)}</p><button class="btn primary" type="button">${label('Pay now')}</button></div>
  <div class="scrim"><div class="dialog" role="dialog" aria-labelledby="dlg"><h3 id="dlg">Cancel this order?</h3><p class="muted small">The courier has not left yet, so you will get the full amount back.</p><div class="row" style="margin-top:var(--space-sm)"><button class="btn primary" type="button">${label('Cancel order')}</button><button class="btn secondary" type="button">${label('Keep order')}</button></div></div></div>
  <div class="stack"><div class="toast" role="status">${icon('check')}<span>Address saved. <a href="#">Undo</a></span></div>
  <div class="empty"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${ICONS.inbox}</svg><h3 style="margin-top:var(--space-sm)">No orders yet</h3><p class="muted small">Orders you place appear here with their status.</p><button class="btn primary" type="button">${icon('plus')}${label('Start an order')}</button></div></div>
</div>`;
}

export function specimenHtml(tokens) {
  const t = normalise(tokens);
  const f = formatters(t.format);
  const body = `${header(t, 'Design system specimen', 'Every component state: <a href="kit.html">kit.html</a>.')}
<h2>Colour</h2>${swatches(t)}
<h2>Type</h2>${typeScale(t)}
<h2>Buttons</h2>${buttons(t)}
<h2>Fields and choices</h2>${fields(t)}
<h2>Tabs and badges</h2>${tabsAndBadges(t)}
<h2>Table</h2>${tableHtml(t, f)}
<h2>Card, dialog, toast, empty state</h2>${surfaces(t, f)}`;
  return page(t, 'Design system specimen', body);
}

export function kitHtml(tokens) {
  const t = normalise(tokens);
  const label = (s) => esc(caseOf(t.format.buttonCase, s));
  const states = ['Default', 'Hover', 'Focus', 'Pressed', 'Disabled', 'Error', 'Loading'];
  const na = '<span class="muted small">—</span>';
  const why = (s) => `<span class="why small muted">${s}</span>`;
  const btn = (kind, text) => [
    `<button class="btn ${kind}">${label(text)}</button>`,
    `<button class="btn ${kind} is-hover">${label(text)}</button>`,
    `<button class="btn ${kind} is-focus">${label(text)}</button>`,
    `<button class="btn ${kind} is-active">${label(text)}</button>`,
    `<button class="btn ${kind} is-disabled" aria-disabled="true">${label(text)}</button>${why('Pick a delivery time first')}`,
    na,
    `<button class="btn ${kind}" aria-busy="true"><span class="spin" aria-hidden="true"></span>${label(text)}</button>`,
  ];
  const input = (inner, extra = '') => `<div class="input ${extra}" style="min-width:160px">${inner}</div>`;
  const rows = [
    ['Primary button', btn('primary', 'Place order')],
    ['Secondary button', btn('secondary', 'Save draft')],
    ['Tertiary button', btn('tertiary', 'Remove')],
    ['Text field', [input('<span class="ph">Address</span>'), input('Address', 'is-hover'), input('Address', 'is-focus'), na, input('Address', 'is-disabled') + why('Set by support'), input('SPRING', 'is-error') + `<span class="error-msg">${icon('alert')}<span>Code ended</span></span>`, na]],
    ['Select', [input(`Today<span class="end">${icon('chevron')}</span>`), input(`Today<span class="end">${icon('chevron')}</span>`, 'is-hover'), input(`Today<span class="end">${icon('chevron')}</span>`, 'is-focus'), na, input(`Today<span class="end">${icon('chevron')}</span>`, 'is-disabled') + why('No slots left'), input(`Choose<span class="end">${icon('chevron')}</span>`, 'is-error') + `<span class="error-msg">${icon('alert')}<span>Choose a time</span></span>`, na]],
    ['Checkbox', [`<span class="box"></span> <span class="box on">${icon('check')}</span>`, na, `<span class="box is-focus"></span>`, na, `<span class="box is-disabled"></span>${why('Not for this address')}`, `<span class="box" style="border-color:var(--color-error)"></span><span class="error-msg">${icon('alert')}<span>Accept to continue</span></span>`, na]],
    ['Radio', ['<span class="box round"></span> <span class="box round on"></span>', na, '<span class="box round is-focus"></span>', na, `<span class="box round is-disabled"></span>${why('Cash is off tonight')}`, na, na]],
    ['Switch', ['<span class="switch"></span> <span class="switch on"></span>', na, '<span class="switch on is-focus"></span>', na, `<span class="switch" style="background:var(--color-border-subtle)"></span>${why('Needs a phone number')}`, na, na]],
    ['Tab', [`<span class="tabs"><button class="tab" aria-selected="true">Active</button><button class="tab" aria-selected="false">Past</button></span>`, `<span class="tabs"><button class="tab" aria-selected="false">Active</button><button class="tab is-hover" aria-selected="false">Past</button></span>`, `<span class="tabs"><button class="tab is-focus" aria-selected="true">Active</button></span>`, na, na, na, na]],
    ['Link', ['<a href="#">Delivery terms</a>', '<a href="#" style="text-decoration-thickness:2px">Delivery terms</a>', '<a href="#" class="is-focus">Delivery terms</a>', na, na, na, na]],
    ['Badge', [`<span class="badge success">Delivered</span> <span class="badge error">Failed</span>`, why('Not pressable'), na, na, na, na, na]],
  ];
  const head = `<tr><th>Component</th>${states.map((s) => `<th>${s}</th>`).join('')}</tr>`;
  const body = `${header(t, 'Component kit', 'Overview: <a href="specimen.html">specimen.html</a>. Hover, focus and pressed are drawn as fixed states so they can be compared side by side.')}
<h2>Every component in every state</h2>
<div class="table-wrap"><table class="kit"><thead>${head}</thead><tbody>${rows.map(([name, cells]) => `<tr><th scope="row">${name}</th>${cells.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
<h2>Table rows</h2>
<div class="table-wrap"><table><thead><tr><th>State</th><th>Name</th><th class="n">Amount</th></tr></thead><tbody>
<tr><td>Default</td><td>Weekly basket</td><td class="n num mono">${formatters(t.format).moneyHtml(42.5)}</td></tr>
<tr class="is-hover"><td>Hover</td><td>Weekly basket</td><td class="n num mono">${formatters(t.format).moneyHtml(42.5)}</td></tr>
<tr class="is-selected"><td>Selected (${esc(t.components.selected)})</td><td>Weekly basket</td><td class="n num mono">${formatters(t.format).moneyHtml(42.5)}</td></tr>
</tbody></table></div>
<h2>Patterns</h2>${patterns(t, label)}`;
  return page(t, 'Component kit', body);
}

// Composite parts every product screen needs, drawn from the same tokens; DESIGN-SYSTEM.md has their rules
function patterns(t, label) {
  const f = formatters(t.format);
  const c = t.components;
  const choice = c.choice === 'radio'
    ? `<span class="row"><span class="check"><span class="box round on"></span>Today</span><span class="check"><span class="box round"></span>7 days</span><span class="check"><span class="box round"></span>30 days</span></span>`
    : '<span class="seg" role="group" aria-label="Period"><button aria-pressed="true">Today</button><button aria-pressed="false">7 days</button><button aria-pressed="false">30 days</button></span>';
  const notes = [['error', 'alert', 'The card was charged, but the receipt did not reach the shop. Send it again.'], ['warning', 'alert', 'Two deliveries are late by more than an hour.'], ['success', 'check', 'All orders of today are delivered.'], ['info', 'info', 'Prices change on 1 April.']]
    .map(([s, i, text]) => `<div class="note ${s}" role="${s === 'error' ? 'alert' : 'status'}">${icon(i)}<span>${text}</span></div>`).join('');
  const step = (state, ico, title, extra = '') => `<li><span class="state ${state}">${icon(ico)}</span><span><b>${title}</b>${extra}</span></li>`;
  const panel = t.layout ? `<p class="muted small">Navigation ${esc(t.layout.nav)}${t.layout.nav === 'side' ? ` ${t.layout.navWidth} px` : ''} · details in a ${esc(t.layout.detail)}${t.layout.detail === 'panel' ? ` ${t.layout.panelWidth} px` : ''} · phone navigation ${esc(t.layout.phoneNav)} · breakpoints ${Object.entries(t.layout.breakpoints).map(([k, v]) => `${esc(k)} ${v}`).join(', ')} · fields ${Object.values(t.layout.fields).join(' / ')}</p>
<div class="row" style="align-items:flex-end">${Object.entries(t.layout.fields).map(([k, w]) => `<div class="field" style="width:${w}px;max-width:100%"><label>${esc(k)}</label><div class="input"><span class="ph">${w} px</span></div></div>`).join('')}</div>` : '';
  const filterBar = `<div class="row" style="gap:var(--space-sm);align-items:flex-end">
<div class="field" style="width:var(--field-medium,240px)"><label for="fb1">Search</label><div class="input compact" id="fb1">${icon('search')}<span class="ph">Plate or reference</span></div></div>
<div class="field" style="max-width:none"><label>Status</label><span class="seg compact"><button aria-pressed="true">All</button><button aria-pressed="false">Paid</button><button aria-pressed="false">Failed</button></span></div>
<button class="btn secondary compact" type="button">${label('Filters')}<span class="count">2</span></button></div>
<div class="row" style="margin-top:var(--space-sm)"><span class="chip-f">Provider: Card<button type="button" aria-label="Remove filter Provider: Card">${icon('close')}</button></span><span class="chip-f">Shop: North street<button type="button" aria-label="Remove filter Shop">${icon('close')}</button></span><button class="btn tertiary" type="button">${label('Clear all')}</button></div>
<p class="muted small" style="margin-top:var(--space-lg)">128 orders · as of 14:30 <button class="btn tertiary" type="button" style="min-height:0">${label('Pause')}</button></p>`;
  const more = `<div class="row" style="align-items:flex-start;gap:var(--space-lg)">
<div class="pop" role="dialog" aria-label="More filters"><div class="stack"><div class="field"><label>Shop</label><div class="input compact">${icon('search')}<span class="ph">Search a shop</span></div></div>
<div><span class="opt on">North street</span><span class="opt">River mall</span><span class="opt">Old town market</span></div>
<div class="field"><label>Period</label><div class="input compact" style="width:var(--field-short,120px)">01.12.2026<span class="end">${icon('chevron')}</span></div></div>
<div class="row"><button class="btn primary compact" type="button">${label('Apply')}</button><button class="btn tertiary" type="button">${label('Clear')}</button></div></div></div>
<div class="pop"><b>December 2026</b><div class="cal" style="margin-top:var(--space-sm)">${['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].map((d) => `<span class="hd">${d}</span>`).join('')}${'<span></span>'.repeat((new Date(Date.UTC(2026, 11, 1)).getUTCDay() + 6) % 7)}${Array.from({ length: 31 }, (_, i) => `<span class="${i === 0 ? 'sel' : ''}">${i + 1}</span>`).join('')}</div></div></div>`;
  const selection = `<div class="table-wrap"><div class="row" style="padding:var(--space-xs) var(--space-md);background:var(--color-selected-surface)"><b>2 selected</b><button class="btn primary compact" type="button">${label('Send again')}</button><button class="btn tertiary" type="button">${label('Clear selection')}</button></div>
<table><tbody><tr><th colspan="3" style="text-align:left">Needs attention · 2</th></tr>
<tr class="is-selected"><td style="width:40px"><span class="box on">${icon('check')}</span></td><td><a href="#">Order 4821</a></td><td><span class="state warning">${icon('alert')}Waiting</span></td></tr>
<tr class="is-selected"><td><span class="box on">${icon('check')}</span></td><td><a href="#">Order 4822</a></td><td><span class="state" style="color:var(--color-text)"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="7"/></svg>Unknown</span></td></tr></tbody></table></div>`;
  const facts = `<dl class="facts"><dt>Reference</dt><dd class="mono">ORD-2026…512131</dd><dt>Paid</dt><dd class="num">02.12.2026 11:47</dd><dt>Amount</dt><dd class="num">${f.moneyHtml(1250000)}</dd></dl>`;
  const thread = `<div class="stack"><div class="msg"><b>Shop operator</b> <span class="muted small">11:02</span><p style="margin:4px 0 0">The barrier does not open after payment.</p></div><div class="msg ours"><b>Support</b> <span class="muted small">11:10</span><p style="margin:4px 0 0">We sent the confirmation again; please try now.</p></div></div>`;
  const radioGroup = `<fieldset style="border:0;padding:0;margin:0"><legend style="font-weight:var(--font-weight-bold);margin-bottom:var(--space-xs)">Refund reason (required)</legend><div style="display:flex;flex-direction:column;gap:var(--space-sm)"><span class="check"><span class="box round"></span>Paid twice</span><span class="check"><span class="box round"></span>Barrier did not open</span><span class="check"><span class="box round"></span>Other</span></div><span class="error-msg" style="margin-top:var(--space-xs)">${icon('alert')}<span>Choose a reason</span></span></fieldset>`;
  return `<div class="stack">
<h3>Filter bar</h3>${filterBar}
<h3>More filters (popover) and the date picker</h3>${more}
<h3>Selection bar, group row, unknown state</h3>${selection}
<h3>Facts list</h3>${facts}
<h3>Message thread</h3>${thread}
<h3>Radio group in a form</h3>${radioGroup}
<h3>Choice of a few options (${esc(c.choice)})</h3>${choice}
<h3>Danger button, in a confirmation only</h3><div class="row"><button class="btn danger" type="button">${label('Refund')} <span class="num">${f.moneyHtml(42.5)}</span></button><button class="btn secondary" type="button">${label('Keep the payment')}</button></div>
<h3>Notes</h3>${notes}
<h3>Tab with a count (${esc(c.count)}) and states in a secondary column (${esc(c.inlineState)})</h3>
<div class="tabs" role="tablist"><button class="tab" role="tab" aria-selected="true">Deliveries<span class="count">${c.count === 'badge' ? icon('alert') : ''}6<span style="position:absolute;left:-9999px"> waiting</span></span></button><button class="tab" role="tab" aria-selected="false">Refunds</button></div>
<div class="row"><span class="state success">${icon('check')}Sent</span><span class="state warning">${icon('alert')}Waiting</span><span class="state error">${icon('alert')}Not delivered</span></div>
<h3>Timeline of steps</h3><ol class="steps">${step('success', 'check', 'Paid')}${step('success', 'check', 'Order confirmed')}${step('error', 'alert', 'Receipt not delivered', `<br><span class="muted small">3 tries, last at 14:05</span><br><button class="btn secondary" type="button" style="margin-top:var(--space-xs)">${label('Send again')}</button>`)}<li><span class="state" style="color:var(--color-text-muted)"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="7"/></svg></span><span class="muted">Picked up</span></li></ol>
<h3>Meter and time strip</h3><div class="row"><span>Seats 18 of 20</span><span class="meter" style="width:200px"><span style="width:90%"></span></span></div><div class="row"><span>Seats 20 of 20</span><span class="meter full" style="width:200px"><span style="width:100%"></span></span><span class="state warning">${icon('alert')}Full</span></div><div class="strip" aria-label="Outages in 24 hours: 2"><span style="width:6%;margin-left:30%"></span><span style="width:3%;margin-left:40%"></span></div>
<h3>Skeleton</h3><div style="max-width:420px"><div class="skel" style="width:70%"></div><div class="skel" style="width:90%"></div><div class="skel" style="width:55%"></div></div>
${panel ? `<h3>Layout and field widths</h3>${panel}` : ''}
</div>`;
}

export function writeSpecimens(tokens, dir) {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'specimen.html'), specimenHtml(tokens));
  writeFileSync(join(dir, 'kit.html'), kitHtml(tokens));
  return ['specimen.html', 'kit.html'];
}

function main() {
  const args = process.argv.slice(2);
  const file = args.find((x) => !x.startsWith('--'));
  if (!file) { console.log('Usage: node specimen.mjs <tokens.json> [--out dir]'); process.exit(1); }
  const i = args.indexOf('--out');
  const dir = resolve(i >= 0 ? args[i + 1] : dirname(resolve(file)));
  const files = writeSpecimens(JSON.parse(readFileSync(resolve(file), 'utf8')), dir);
  console.log(`Written to ${dir}: ${files.join(', ')}`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main();
