---
name: design-system
description: "Interviews the person in detail and builds a complete design system for a product: colour (primary, secondary, neutrals, states, where the primary goes, dark theme), type (text, heading and mono typefaces, scripts, scale, weights, figures), shape (radius per element, borders, depth), density, space and layout (navigation, side panel, breakpoints, field widths), component styles (buttons, fields, tables, tabs, badges, focus, selection, choice, danger, date, counts) and the patterns screens are built from (shell, notes, timeline, meter, skeleton), icons, motion, text formats, and the theme file for a React UI library (shadcn/ui, MUI, Mantine, Ant Design). After each block it shows a live specimen page so taste is chosen by looking, not by numbers; a script generates and checks the values. The practical-ui skill then designs screens from this system. Use when a project has no design system, when someone asks for a palette, theme, tokens, a design system or a UI library, or when practical-ui finds no DESIGN-SYSTEM.md."
---
# design-system

One job: give the product a complete set of values and component styles, chosen by the person, so that nobody picks a colour, a gap, a radius or a button style by eye later. You interview; a script turns the answers into values, checks them and draws a specimen; the person looks and reacts; you wire the result in. Screens are then designed by `practical-ui` from this system.

What comes out, in one folder (`design-system/` by default):

| File | What it is |
| --- | --- |
| `answers.json` | Every answer of the interview; the run can resume and be generated again from it |
| `tokens.json` | Every value: colour roles for light and dark, neutral scale, type, radius per element, borders, shadows, spacing, sizes, component styles, icons, motion, formats |
| `tokens.css` | The same values as CSS custom properties, with the reduced-motion rule; works with any library or none |
| `theme.<library>.*` | The theme in the chosen library's own format |
| `DESIGN-SYSTEM.md` | Every answer with its reason, the roles, the scales, the component rules, the check |
| `specimen.html` | One page with the palette and contrast figures, type, buttons, fields, choices, tabs, badges, a table, a card, a dialog, a toast and an empty state, light and dark |
| `kit.html` | Every component in every state: default, hover, focus, pressed, disabled with its reason, error, loading |

The numbers follow `practical-ui` (roles, 4.5:1 and 3:1 contrast, a spacing scale, a type scale from a ratio, two weights, up to three shadows, a 48 press area). Contrast is the WCAG 2 formula.

## Steps

0. **Look at the project first, and change nothing.** Find the framework, the UI library installed (`package.json`), existing tokens (Tailwind theme, `:root` custom properties, theme files, `tokens.json`, an earlier `design-system/answers.json`), fonts, icons and a dark theme. If a system exists, read its values and write them into `answers.json` as the current answers; show them and ask only what to change. Never replace an existing system unasked.
1. **Interview in blocks.** The questions are in `references/interview.md`, blocks 0–8 in order: context, colour, type, shape, density, space and layout, components, icons and motion, text and formats, library. Ask at most 4 questions in one message. Each question shows its options, the default and one line on what it changes. The person may answer "defaults" for a question, a block or the rest. Skip a question the project already answers, and say what you took from where.
2. **After each block, show the specimen.** Write the answers so far to `design-system/answers.json`, run `make`, open `specimen.html` (light and dark) and ask for reactions in plain words: "darker", "rounder", "less blue", "denser". Turn each reaction into a changed answer, generate again and show again. Move to the next block only when the person is content with this one. The person chooses by looking; do not argue taste with numbers.
3. **Get the font files.** A typeface that is not on every computer ships as files, or every screen and screenshot shows a fallback. With the person's yes, take open-licensed `woff2` files (the foundry, Google Fonts, or `npm pack @fontsource/<name>`), put them and the licence in `design-system/fonts/`, and list them under `type.files`. `make` writes the `@font-face` rules into `tokens.css` and the specimen; the check warns while a family has no file.
4. **Generate the final files** from the complete `answers.json`:

   ```bash
   node tools/tokens.mjs make --answers design-system/answers.json --out design-system
   ```

   `make` also writes `specimen.html` and `kit.html`. To redraw them from a `tokens.json` alone: `node tools/specimen.mjs design-system/tokens.json`.
5. **Read the check.** The script prints every check. A `FAIL` names the answer to change and the nearest passing value; fix it by changing the answer and generating again, never by editing a value in a file. Each `WARN` and `note:` goes to the person in plain words: for example, that the primary colour was darkened for buttons and why.
6. **Wire the theme in.** Follow the library's section in `references/libraries.md`. Show the change before making it; it needs the person's yes, and so does installing a package or an icon set. Values the library has no key for are listed in `DESIGN-SYSTEM.md` under "Not in the theme file": take them from `tokens.css`.
7. **Show `kit.html`.** The person sees every component in every state, and the patterns (choice, danger button, notes, counts, timeline, meter, skeleton, field widths), light and dark, before any screen is designed. The system is accepted when they say so.

To check a `tokens.json` again later: `node tools/tokens.mjs check design-system/tokens.json`. The flags of 0.11 still work (`make --brand "#1f6feb" --library shadcn --density compact --radius medium`); they answer only a few questions and leave the rest at the defaults.

## Roles

| Role | Use it for | Contrast the script guarantees |
| --- | --- | --- |
| `background`, `surface` | Main and second background | — |
| `text`, `textMuted` | Text; hints and captions | 4.5:1 on every background, the soft surfaces included |
| `action`, `onAction` | Fill of the primary button and of checked controls; text and marks on it | 4.5:1 on the fill |
| `checkedBorder` | Edge of a checked box, radio button or switch | 3:1 on both backgrounds; a light fill keeps its colour inside a dark edge |
| `actionText` | Text and border of secondary and tertiary buttons | 4.5:1 on every background |
| `actionSurface` | Soft fill of a tinted secondary button | the action colour and text read on it |
| `link` | Links, underlined | 4.5:1 on both backgrounds |
| `selected`, `selectedSurface` | Mark or border of a selected item; its fill | 3:1 for the mark; text reads on the fill |
| `secondary`, `onSecondary`, `secondarySurface` | The second colour, only where `colour.secondaryUse` allows | 4.5:1 when used as text or action; text on its fill 4.5:1 |
| `borderControl` | Borders of fields, checkboxes, radio buttons | 3:1 on both backgrounds |
| `borderSubtle` | Dividers and decorative borders | none: decoration |
| `focus` | Focus ring | 3:1 on both backgrounds |
| `raised`, `scrim` | Background of menus, dialogs and panels; the see-through dimmed page behind a dialog | text reads on `raised` |
| `toast`, `onToast` | A toast and its text | 4.5:1 |
| `onError` | Text on the danger button | 4.5:1 on `error` |
| `error`, `warning`, `success`, `info` and their `…Surface` | State text and icon, and the soft background behind a message | 4.5:1 on both backgrounds, the selected fill and its surface |
| `neutral50` … `neutral900` | The neutral scale, from the background towards the text in each theme | none: steps for the roles above |
| `brand` | The primary colour as given | none: decoration |

## Using the system afterwards

- Every colour, gap, size, radius, shadow, duration and component style on a screen comes from the system. A value that is missing is a question to the system: change `answers.json` and generate again; never write it inline.
- The primary colour goes only where `colour.primaryOn` says. State colours always come with an icon or a word.
- Designing a screen from the system is the job of `practical-ui` ("Making a screen"); whether people can use it is the job of `ux-rules`.

## What the script decides for you, and when to overrule it

- **A colour too light for its job** is darkened until it reaches 4.5:1 on a light background, and lightened for the dark theme; the note says from which value to which. The primary as given stays in `brand` for decoration. A custom state colour is moved the same way, only as far as needed.
- **A primary colour that already means a state** (red, yellow, orange, green): unless the person answered `colour.primaryOn.fill`, filled buttons take the darkest step, so that buttons do not compete with errors (PU-COL-9).
- **Hover and pressed** are overlays of 8% and 16% of the content colour, not new colours. These two numbers are ours.
- **A control lower than 48** keeps a 48 press area with padding around it (PU-BTN-9).
- **No shadows** (depth by borders): cards get a border, and dialogs and menus are separated by the dimmed page behind them.

## Limits

- Theme files cover React on the web and four libraries. For anything else, and for `library: none`, `tokens.json` and `tokens.css` are still usable.
- Palettes are built by changing saturation and brightness. They are a sound start, not a brand identity: a designer may replace any step, as long as `check` still passes.
- The specimen loads nothing from the network: a typeface shows only from `type.files` or when installed on the computer. Icons in it are plain stand-in shapes; the chosen set replaces them in the product.
- The script checks the values, not the screens made with them. A screen is checked with `practical-ui` (`checklist.md`) and `ux-rules`.
- Library facts in `references/libraries.md` carry the date they were checked. Libraries change; open the library's own documentation before wiring a theme.
