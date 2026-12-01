---
name: design-system
description: "Sets up a design system for a React web product: offers the UI libraries that fit the project (shadcn/ui, MUI, Mantine, Ant Design), asks up to five questions, then generates design tokens from one brand colour (colour roles for light and dark, spacing, type, radius, shadows, sizes), checks their contrast and scales, and writes the theme file for the chosen library. Use when a project has no tokens or theme yet, when someone asks to choose a UI library, set up a palette, a theme, tokens or a design system, or before designing the first screens of a new product."
---
# design-system

One job: give the product a set of values to design with, so that nobody picks a colour, a gap or a font size by eye. A script makes the values and checks them; you choose the library with the person and wire the result in.

What comes out, in one folder (`design-system/` by default):

| File | What it is |
| --- | --- |
| `tokens.json` | Every value: colour roles for light and dark, spacing, type, radius, border widths, shadows, sizes |
| `tokens.css` | The same values as CSS custom properties; works with any library or none |
| `theme.<library>.*` | The theme in the chosen library's own format |
| `DESIGN-SYSTEM.md` | The roles, what each is for, and the result of the check |

The numbers follow the `practical-ui` skill of this plugin (palette roles, 4.5:1 and 3:1 contrast, the spacing scale on a step of 8, a type scale from a ratio, two weights, three shadows, a 48 press area). Contrast is computed by the WCAG 2 formula.

## Steps

1. **Look at the project first, and change nothing.** Find the framework, the UI library already installed (`package.json`), existing tokens (Tailwind theme, `:root` custom properties, theme files, `tokens.json`), fonts and a dark theme. If a design system already exists, stop: say what exists, list which roles from "Roles" below it lacks, and ask whether to extend it. Never replace an existing system unasked.
2. **Offer libraries.** Read `references/libraries.md`. Offer the three or four that fit the project, each with what it gives and what it costs, and recommend one with a reason taken from the project ("Tailwind is already here, so …"). A project that already has a library keeps it.
3. **Ask up to five questions.** Skip any the project already answers. Each has a default, so the person can say "defaults".

   | Question | Options | Default |
   | --- | --- | --- |
   | Brand colour | a hex value | none — this one must be answered |
   | Themes | light only; light and dark | light and dark |
   | Density | comfortable (controls 48 high, gaps from 8); compact (controls 40, gaps from 4) | comfortable |
   | Corners | none, small, medium, large | medium |
   | Typeface | text and headings | the font the project already loads, else the system font |

4. **Generate.** Run the script from this skill's folder:

   ```bash
   node tools/tokens.mjs make --brand "#1f6feb" --library shadcn --density comfortable --radius medium --font "Inter, sans-serif" --out design-system
   ```

   Other options: `--no-dark`, `--neutral` (grey steps instead of tinted ones), `--base 18` and `--ratio 1.25` (type scale), `--heading-font`, `--action brand|darkest`.
5. **Read the check.** The script prints every check. A `FAIL` is fixed by changing an answer and generating again, never by editing a value in a file. A `WARN` and each `note:` line go to the person in plain words: for example, that the brand colour was darkened for buttons and why.
6. **Wire the theme in.** Follow the library's section in `references/libraries.md`. Show the change before making it. Installing a library or a package needs the person's yes.
7. **Show it on one real screen.** Build or restyle one screen of the product with the tokens and show it in light and dark. A design system nobody has seen on a screen is not accepted yet.

To check a `tokens.json` again later: `node tools/tokens.mjs check design-system/tokens.json`.

## Roles

| Role | Use it for | Contrast the script guarantees |
| --- | --- | --- |
| `background`, `surface` | Main and second background | — |
| `text` | Headings and body text | 4.5:1 on every background, the state surfaces included |
| `textMuted` | Hints, captions, metadata | 4.5:1 on every background, the state surfaces included |
| `action`, `onAction` | Things that can be pressed; text on a filled button | 4.5:1 on every background; 4.5:1 on the fill |
| `borderControl` | Borders of fields, checkboxes, radio buttons | 3:1 on both backgrounds |
| `borderSubtle` | Dividers and decorative borders | none: decoration |
| `focus` | Focus ring | 3:1 on both backgrounds |
| `error`, `warning`, `success`, `info` and their `…Surface` | State text and icon, and the soft background behind a message | 4.5:1 on both backgrounds and on its surface |
| `brand` | The brand colour as given | none: decoration |

## Using the system afterwards

- Every colour, gap, size, radius and shadow on a screen is a token. A value that is missing is added to the system by generating again, not written inline.
- The action colour goes only on things that can be pressed. State colours always come with an icon or a word.
- How to lay out a screen with these values is the job of `practical-ui`; whether people can use the screen is the job of `ux-rules`.

## What the script decides for you, and when to overrule it

- **A brand colour too light for buttons** is darkened until it reaches 4.5:1 on a light background, and lightened for the dark theme. The original stays in `brand` for decoration.
- **A brand colour that already means a state** (red, yellow, orange, green): actions take the darkest step instead, so that buttons do not compete with errors and success messages. Pass `--action brand` if the person wants the brand colour on buttons anyway.
- **Hover and pressed** are overlays of 8% and 16% on the same colour, not new colours. These two numbers are ours.
- **Compact density** makes controls 40 high. The press area must still be 48: add padding around small controls.

## Limits

- This version covers React on the web and four libraries. For anything else, `tokens.json` and `tokens.css` are still usable; the theme file is not written.
- The palette is built from one colour by changing saturation and brightness. It is a sound starting point, not a brand identity: a designer may replace any step, as long as `check` still passes.
- The script checks the tokens, not the screens made with them. A screen is checked with `practical-ui` (`checklist.md`) and `ux-rules`.
- Library facts in `references/libraries.md` carry the date they were checked. Libraries change; open the library's own documentation before wiring a theme.
