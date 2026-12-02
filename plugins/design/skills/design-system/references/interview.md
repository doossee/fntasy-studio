# Interview

The questions of the design-system interview, in nine blocks. Ask them in this order, at most 4 in one message. For each question show the options, the default and the line under "What it changes". The person may answer "defaults" for one question, a block or the rest of the interview. After each block, write `answers.json`, run `make` and show `specimen.html` (SKILL.md, step 2).

The id of a question is its path in `answers.json`. A question the project already answers (an installed library, a loaded font, an existing dark theme) is not asked: write the found value and say where it came from. The person's own reason for an answer, when they give one, goes into `reasons` under the question's id and is quoted in `DESIGN-SYSTEM.md`.

## How to ask

- Offer named options, not a blank: "Corners of buttons and fields: square 0, slight 4, soft 8 (default), round 12, pill."
- Say what each option changes on the screen, in one line, not the theory behind it.
- Translate reactions into answers: "too cold" → `colour.neutral: warm`; "looks cheap" → usually fewer colours, lower saturation, one weight less, tighter radius; "too crowded" → `space.step: 8`, taller rows. Show the result; do not argue.
- When the person names products they like, ask what exactly they like in them (the calm greys, the round buttons, the dense tables) and turn that into answers. Never copy another product's values or assets.

## Block 0. Context

Recorded only; it decides which defaults you propose in the later blocks.

| Id | Question | Options | Default | What it changes |
| --- | --- | --- | --- | --- |
| `context.product` | A new product or an existing one? | new; existing | new | Existing: its values are kept and only the gaps are asked about |
| `context.users` | Who uses it, and for what? | free text | — | Older or occasional users: larger text, more space, fewer colours (PU-BASE-1, PU-BASE-6) |
| `context.devices` | On which devices? | phone, tablet, desktop, several | phone and desktop | The narrowest one is designed first (PU-LESS-7); desktop-only work tools may be denser |
| `context.likes` | Two or three products you like, and what in them? | free text | — | Gives the taste in words you can test on the specimen |
| `context.mood` | Calm or expressive; strict or friendly; dense or spacious? | `tone` calm, expressive; `manner` strict, friendly; `density` dense, balanced, spacious | calm, friendly, balanced | Expressive: more saturation and a louder secondary; strict: smaller radii; dense: step 4 and lower rows |

## Block 1. Colour

| Id | Question | Options | Default | What it changes |
| --- | --- | --- | --- | --- |
| `colour.primary` | The primary colour? | a hex value | must be answered | The colour of things that can be pressed (PU-COL-7); darkened if it cannot reach 4.5:1 |
| `colour.secondary` | A secondary or accent colour? | a hex value; none | none | A second colour for accents; one colour is calmer and easier to keep consistent (PU-COL-5) |
| `colour.secondaryUse` | Where may the secondary colour go? | any of: `decoration` (illustrations, charts, highlights), `badges`, `text`, `action` | decoration | `text` or `action` holds it to 4.5:1 and makes it compete with the primary for attention |
| `colour.neutral` | The character of the greys? | `tinted` by the primary; `warm`; `cool`; `pure` grey | tinted | Greys cover most of the screen; their tint sets its temperature (PU-COL-6, PU-COL-8) |
| `colour.states` | State colours? | `standard`; or custom hexes `{ "error", "warning", "success", "info" }` | standard | Red, yellow, green and blue mean states only (PU-COL-4); a custom hex is moved only as far as 4.5:1 needs |
| `colour.primaryOn.fill` | Primary colour on filled buttons? | yes; no (the darkest neutral instead); auto | auto: yes, unless the primary looks like a state colour | A primary that looks like an error makes buttons compete with errors (PU-COL-9) |
| `colour.primaryOn.text` | Primary colour as text (secondary and tertiary buttons)? | yes (darkened as far as 4.5:1 needs); no (the text colour) | yes | A light primary darkened for text can look muddy; no keeps it a fill only |
| `colour.primaryOn.links` | Primary colour on links? | yes; no (text colour, underlined); auto (as the fill) | auto | Links stay underlined either way (PU-LESS-4) |
| `colour.primaryOn.selected` | Primary colour on selected items (rows, tabs, options)? | yes; no (neutral) | yes | Yes: selection is easy to see but adds colour to the screen (PU-COL-5) |
| `colour.dark` | A dark theme? | `none`; `dim` (dark grey); `black` (true black, for OLED phones) | dim | The same roles reversed, not a filter (PU-COL-10); light stays the default (PU-COL-11) |

## Block 2. Type

| Id | Question | Options | Default | What it changes |
| --- | --- | --- | --- | --- |
| `type.text` | Typeface for text? | a font stack; the one the project loads | the project's font, else `system-ui, sans-serif` | One sans serif for text (PU-TYPE-1); it must be open-licensed if it ships with the product |
| `type.heading` | Typeface for headings? | `same`; another font stack | same | A second typeface only for headings, if at all (PU-TYPE-2) |
| `type.mono` | Typeface for numbers and codes? | a monospace stack; none | none | Order numbers, codes and IDs line up and are easier to read aloud |
| `type.scripts` | Scripts that must work? | any of `latin`, `cyrillic`, `greek`, `arabic`, `hebrew`, `devanagari`, `cjk` | latin | A missing script falls back to another font in the middle of a word; the specimen shows a line in each |
| `type.specialLetters` | Special letters? | free text, e.g. `ʻ ʼ` | none | Letters such as the modifier letter turned comma (ʻ) must exist in the typeface and not be replaced by a quote |
| `type.base` | Base text size? | 14, 16, 18 | 16 | Long reading text starts at 18 (PU-TYPE-5); 14 only for dense work tools on desktop |
| `type.ratio` | Scale ratio? | 1.125 (tight), 1.2, 1.25, 1.333 (contrasting) | 1.2 | The jump between heading sizes; sizes come from one scale (PU-TYPE-4) |
| `type.weights` | Weights? | `[400, 600]`, `[400, 700]`; three only with `type.weightsReason` | [400, 600] | Two weights: regular and bold (PU-TYPE-3); a third needs a reason in words |
| `type.tabular` | Figures of equal width in numbers? | yes; no | yes | Columns of amounts align and numbers do not jump as they change |
| `type.files` | Font files to ship? | for each family, weight and subset: `{ "family", "weight", "style", "src", "unicodeRange" }`, files in `design-system/fonts/` | none | Without files every screen, specimen and screenshot shows a fallback face. Take open-licensed files (the foundry, Google Fonts, Fontsource) with the person's yes, and keep the licence file next to them |

## Block 3. Shape

| Id | Question | Options | Default | What it changes |
| --- | --- | --- | --- | --- |
| `shape.control` | Radius of buttons and fields? | 0, 4, 8, 12, `pill` | 8 | The first impression of the whole product: square reads strict, round reads friendly |
| `shape.card` | Radius of cards? | a number ≥ the control radius | 12 | A container is at least as round as what it holds, or corners look misfit |
| `shape.dialog` | Radius of dialogs and panels? | a number ≥ the card radius | 16 | The largest container is the roundest |
| `shape.badge` | Radius of badges and tags? | 2, 4, `pill` | 4 | A pill reads as a label; a badge must not look like a button (PU-LAY-3) |
| `shape.border` | Border width? | 1, 2 | 1 | Field borders carry 3:1 contrast (PU-FORM-16); 2 reads heavier and friendlier |
| `shape.depth` | Depth by? | `borders`; `floating` (cards with borders, shadows only on menus, panels and dialogs); `shadows`; `both` | both | Use a container only where spacing is not enough (PU-LAY-2); borders read flat and strict |
| `shape.shadowLevels` | How many shadow levels? | 0–3 | 3 | Higher means more important: raised card, menu, dialog (PU-LAY-6) |

## Block 4. Density, space and layout

| Id | Question | Options | Default | What it changes |
| --- | --- | --- | --- | --- |
| `space.step` | Base step of the spacing scale? | 8 (8, 16, 24, 32, 48, 80, 128); 4 (4, 8, 12, 16, 24, 32, 48) | 8 | Every gap comes from the scale (PU-LAY-7); 4 for dense work tools |
| `space.control` | Height of buttons and fields? | 36, 40, 44, 48, 56 | 48 | Below 48 the press area is kept at 48 with padding (PU-BTN-9) |
| `space.controlCompact` | Height of controls in filter bars and toolbars? | the control height; 32, 36, 40 | the control height | A lower filter bar leaves room for one more table row; the press area stays 48 (PU-BTN-9) |
| `space.row` | Table row height? | 32–64, at least the control height − 8 | 48 | The density people feel most in lists and tables |
| `space.contentMax` | Maximum content width? | e.g. 640, 720, 1120, 1440 | 1200 | Text lines stay 40–80 characters (PU-TYPE-8) |
| `layout.nav` | Main navigation on a wide screen? | `side`; `top`; `none` | side | Side holds many sections and shows where you are; top leaves the full width to content |
| `layout.navWidth` | Width of the side navigation? | 200–280 | 240 | The longest label fits without being cut |
| `layout.phoneNav` | Navigation on a phone? | `bottom` bar (up to 5 items); `top` bar with a menu | bottom | Bottom is in reach of the thumb (PU-LESS-7); top keeps more of the screen for content |
| `layout.detail` | Where do the details of a list row open? | `panel` beside the list; `page`; `dialog` | panel | Panel keeps the list in view for work through many rows; page suits long details |
| `layout.panelWidth` | Width of the side panel? | 360–560 | 440 | The list keeps at least 480 px beside the navigation and the panel |
| `layout.breakpoints` | Where does the layout change? | `{ "phone": 0, "tablet": 768, "desktop": 1200 }` | as shown | Below desktop the panel covers the list; on a phone the navigation moves and table rows stack |
| `layout.fields` | Field widths? | `{ "short", "medium", "long" }` | 120, 240, 480 | The width of a field matches its answer (PU-FORM-5): codes and dates short, names medium, addresses long |

## Block 5. Components

| Id | Question | Options | Default | What it changes |
| --- | --- | --- | --- | --- |
| `components.button` | Secondary and tertiary button styles? | `secondary` outline or tinted; `tertiary` text | outline, text | Three weights that differ without colour and none looks disabled (PU-BTN-1, PU-BTN-2) |
| `components.field` | Field style? | `outlined`; `filled`; `underlined` | outlined | Fields look the way people expect (PU-FORM-6); underlined is the easiest to miss |
| `components.table` | Table rows separated by? | `lines`; `zebra`; `none` | lines | Helps the eye follow a row across; none suits short tables only |
| `components.tabs` | Tab style? | `underline`; `pills`; `segmented` | underline | The selected tab is bold and marked, not shown by colour alone (PU-COL-3) |
| `components.badge` | Badge style? | `soft` (tinted fill); `solid`; `dot` and text | soft | Solid is loud; dot and text is the quietest; none looks pressable (PU-LAY-3) |
| `components.focus` | Focus ring? | `colour`: `primary`, `text`, `secondary` or a hex; `width` 2 or 3; `offset` 0–4 | primary, 2, 2 | Visible focus at 3:1 (WCAG 2.4.7, 1.4.11); 2 px or more |
| `components.selected` | Selected item shown by? | `fill`; `border`; `mark` (a bar or check) | fill | The selected item is visible (PU-LAY-15) and has a mark besides colour (PU-COL-3) |
| `components.choice` | One of 2–5 options in view (period, status)? | `segmented`; `radio` | segmented | Segmented takes one short row; radio buttons read as a form question (PU-FORM-9) |
| `components.danger` | The button that confirms a noticeable loss? | `filled` red; `outline` red | filled | Red only in the confirmation, never on the page before it (PU-BTN-11) |
| `components.date` | Date field? | `picker` in the system format; `native` | picker | A native field shows the browser's format, which may not be the one in block 7 |
| `components.count` | Count of work waiting behind a tab or a menu item? | `badge` (warning, with the number); `number` (quiet, after the label) | badge | A badge pulls the eye; use it only for work that waits for someone |
| `components.inlineState` | State in a secondary column? | `word` (icon and word in the state colour); `badge` | word | One pill per row at most, so the main state stays the loudest |

## Block 6. Icons and motion

| Id | Question | Options | Default | What it changes |
| --- | --- | --- | --- | --- |
| `icons.set` | Icon set? | Lucide (ISC), Phosphor (MIT), Material Symbols (Apache-2.0), Tabler (MIT), Heroicons (MIT) | Lucide | One set everywhere; only sets whose licence allows use; another set needs its licence checked |
| `icons.licence` | The licence of a set not in the list above? | its licence name, after reading it | — | Recorded in DESIGN-SYSTEM.md; without it the check warns |
| `icons.stroke` | Stroke weight? | 1.5, 1.75, 2 | 1.5 | An icon and its text have the same weight (PU-BTN-10) |
| `icons.size` | Icon size? | 16, 20, 24 | 20 | On the 4 px grid; 24 next to large text |
| `motion.fast` | Fast duration (hover, press, focus)? | 80–200 ms | 120 | Feedback that feels instant |
| `motion.medium` | Medium duration (inside a component)? | 150–400 ms | 200 | Accordions, menus, tabs |
| `motion.slow` | Slow duration (dialogs, drawers)? | 250–600 ms | 300 | Large movements; longer feels sluggish |
| `motion.easing` | Easing? | a CSS easing | `cubic-bezier(0.2, 0, 0, 1)` | One curve for everything |
| `motion.reduced` | With reduced motion asked for? | `remove`; `fade` | remove | People who ask the system for less motion get none or a fade only (WCAG 2.3.3) |

## Block 7. Text and formats

| Id | Question | Options | Default | What it changes |
| --- | --- | --- | --- | --- |
| `text.headingCase` | Case of headings? | `sentence`; `title`; `upper` | sentence | Sentence case reads fastest (PU-COPY-2) |
| `text.buttonCase` | Case of buttons? | `sentence`; `title`; `upper` | sentence | All capitals only for short labels (PU-COPY-7) |
| `text.locale` | Locale of numbers and dates? | a BCP 47 tag: `en-GB`, `ru-RU`, `uz-Latn-UZ`, … | en-GB | Decimal and group separators, date order (PU-COPY-11) |
| `text.currency` | Currency? | an ISO 4217 code | EUR | One money format everywhere (PU-BASE-9) |
| `text.moneyDecimals` | Decimals in amounts? | `auto` (only when not zero); 0; 2 | auto | Whole amounts read faster; 2 for accounting views |
| `text.dateStyle` | Date style? | `short`; `medium`; `long`; `numeric` (day, month, year in digits) | medium | One date format everywhere |
| `text.dateSeparator` | Separator of a numeric date? | `.`; `/`; `-`; the locale's own | the locale's own | Follows what the readers write by hand (23.10.2026) |
| `text.hour12` | 12-hour clock? | yes; no | no | As the readers use it |
| `text.relative` | "How long ago"? | `long` (3 hours ago); `short` (3 hr. ago) | long | Whole words read easier; short fits a table column |
| `text.longId` | A long identifier that does not fit? | `middle` (both ends kept); `end` | middle | People compare the start and the end of an id, so the middle is the safest to hide |
| `text.voice` | Voice in a few words? | free text | — | Plain words, the main point first (PU-COPY-3, PU-COPY-4) |

## Block 8. Library

Asked last, and only if the project has none. An installed library is kept and recorded without asking.

| Id | Question | Options | Default | What it changes |
| --- | --- | --- | --- | --- |
| `library` | Base UI library? | `shadcn`, `mui`, `mantine`, `antd`, `none` | the one `references/libraries.md` recommends from the project | Which theme file is written; offer three or four with what each gives and costs, from `references/libraries.md` |

## answers.json

Only `colour.primary` is required; every missing key takes its default. Example (fictional):

```json
{
  "colour": { "primary": "#2f6f4e", "secondary": "#c9a227", "secondaryUse": ["decoration", "badges"], "neutral": "warm", "dark": "dim" },
  "type": { "text": "system-ui, sans-serif", "base": 18, "weights": [400, 700] },
  "shape": { "control": 12, "card": 16, "dialog": 20, "badge": "pill", "depth": "borders" },
  "space": { "step": 8, "control": 56, "row": 56, "contentMax": 720 },
  "components": { "selected": "border", "focus": { "width": 3 } },
  "text": { "locale": "en-GB", "currency": "GBP", "dateStyle": "long" },
  "library": "mui",
  "reasons": { "shape.control": "large, friendly targets for older readers" }
}
```

The full schema is at the top of `tools/tokens.mjs`; working examples are in `tools/fixtures/`.
