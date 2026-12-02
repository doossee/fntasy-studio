# design — a plugin of the fntasy studio catalog

A design system, UI rules and UX rules for interface screens and flows: three skills, `design-system` to build the system with the person, `practical-ui` to design screens from it and `ux-rules` to check them.

| Adds | Called as |
|---|---|
| skill `design-system` | `/design:design-system`, or loads by itself when a project needs a design system, a palette, a theme, tokens or a UI library |
| skill `practical-ui` | `/design:practical-ui`, or loads by itself when you design or build a screen from the design system |
| skill `ux-rules` | `/design:ux-rules`, or loads by itself when you design or review a screen |

Русская версия: [README.ru.md](README.ru.md). Catalog: [fntasy studio](../../README.md).

## Install

```
/plugin marketplace add doossee/fntasy-studio
/plugin install design@fntasy-studio
```

Update: `claude plugin marketplace update fntasy-studio`, then `claude plugin update design@fntasy-studio`.

Without the plugin system: copy `plugins/design/skills/design-system`, `plugins/design/skills/practical-ui` and `plugins/design/skills/ux-rules` into `.claude/skills/` of a project or `~/.claude/skills/`. Each skill works alone.

## design-system

Two steps for design work: `design-system` builds the system with the person, `practical-ui` draws screens strictly from it.

- **Interviews the person** in nine blocks (`references/interview.md`): context; colour (primary, secondary and where it may go, the character of the greys, state colours, where the primary goes, dark theme none, dim or black); type (text, heading and mono typefaces, scripts and special letters, base size, scale, weights, tabular figures); shape (radius for controls, cards, dialogs and badges, border width, depth by borders or shadows); density (step 4 or 8, control and row height, content width); components (button, field, table, tabs, badge, focus, selection styles); icons and motion; text formats per locale; the library last. At most 4 questions at a time, each with options, a default and what it changes; "defaults" is a valid answer. Every answer goes to `answers.json`, so a run can resume.
- **Shows a live specimen after each block.** `specimen.html` (palette with contrast figures, type, buttons, fields, choices, tabs, badges, a table, card, dialog, toast, empty state) and `kit.html` (every component in every state), light and dark, self-contained, built only from the tokens. The person reacts ("darker", "rounder"), the answer changes, the page is drawn again. Taste is chosen by looking, not by numbers.
- **Generates and checks** with `tools/tokens.mjs make --answers answers.json` (Node 18 or later, no dependencies): contrast of every text, action, link, border, focus, secondary and state colour on every background, the scales, radius order, weights, row height, motion durations, formats. A failed check names the answer to change and the nearest passing value.
- **Writes** `tokens.json`, `tokens.css`, the theme file for shadcn/ui, MUI, Mantine or Ant Design (per-element radius, secondary colour, mono typeface, control height, focus and motion where the library has a key), and `DESIGN-SYSTEM.md` with every answer and its reason, the roles, the scales and the component rules.

Example:

```
/design:design-system build a design system for this app with me
```

Checked in 0.11 on one made-up screen, a booking form, built twice with `practical-ui` alone and twice with generated tokens. The builds were equal on what can be measured in one screen and cost the same. What changed is agreement between two independent builds: shared colours went from 1 of 24 to 12 of 13, shared font sizes from 0 of 8 to 5 of 5. The skill keeps screens made at different times looking like one product; it does not make a single screen better.

## practical-ui

- **102 PU-* rules** for how a screen looks and reads, in eight groups: fundamentals (10), less is more (8), colour (11), layout and spacing (17), typography (12), copywriting (14), forms (19), buttons (11). Each rule: what to do, why, how to check it, and the page of the book it rests on.
- **`checklist.md`** — 36 yes/no questions to answer before handing a screen over, each tied to its rules.
- **Making a screen:** read the project's `DESIGN-SYSTEM.md`, tokens and kit (none: run `design-system` first), write the screen's question and what leads, lay it out, build only from the system's components and values, apply the rules, answer the checklist, check with `ux-rules`.
- **The product's own decisions come first.** Where a product has decided otherwise (button side, spacing scale, target size), the skill follows the product and records the difference in one line.

Example:

```
/design:practical-ui design the "book a visit" form for a phone: one column, required fields marked, one primary button; then answer the checklist
```

## ux-rules

- **30 LAW-* rules**, one for each principle on Laws of UX, written for screens: perception and grouping (5), attention and memory (9), action and decision (8), expectations (8). Each rule: what to do, why, how to check it (a number or a yes/no on a screenshot or a step in the task), bad → good, limits, evidence strength and sources. Claims were checked against the research (Zeigarnik → resumption, choice overload meta-analysis, Hick in unordered menus, Postel and RFC 9413, aesthetic-usability).
- **46 WCAG 2.2 criteria** of levels A and AA that a screen can be checked against, plus target size 44 × 44 (AAA), each restated with how to check it. WCAG stands above the laws.
- **Added rules** — `references/added.md`, for rules the product owner adds, in the same format.

Example:

```
/design:ux-rules review the checkout at http://localhost:3000/cart: walk "pay for the cart" on a phone, then check every LAW rule and the WCAG criteria
```

## Sources

The documentation of shadcn/ui, Tailwind CSS, MUI, Mantine and Ant Design, for the names and structure of their theme files (`skills/design-system/references/libraries.md`); the names are facts, the wording is ours.

Practical UI (Adham Dannaway) — the book's guidelines restated in our own words, one rule each; no sentence, illustration or example is copied or translated; the book is paid, and every rule names its page (`skills/practical-ui/references/sources.md`). The skill does not replace the book and is not affiliated with its author.

Laws of UX (Jon Yablonski) — principles applied in our own words, no text copied or translated (CC BY-NC-ND 4.0); the research each law rests on, named in `references/sources.md`; WCAG 2.2 (W3C Recommendation). Sources are named, not linked: an agent does not follow links, and everything a rule needs is in the skill.

## What changed

**0.12.0**
- `design-system` interviews the person in nine blocks and builds a complete system: primary and secondary colour, neutrals, states, where the primary goes, dark theme dim or black; text, heading and mono typefaces, scripts, weights, tabular figures; radius per element, border, depth; density; component styles; icons; motion; text formats. Answers live in `answers.json` (`tokens.mjs make --answers`); the flags of 0.11 still work.
- New `tools/specimen.mjs`: `specimen.html` and `kit.html`, drawn again after every answer block so the person chooses by looking.
- The check covers the secondary colour, custom state colours, the focus ring per its chosen colour, radius order, three weights only with a reason, row height, motion durations and formats; a failure names the answer to change and the nearest passing value.
- Theme files carry the new values where the library has a key (checked on 2 December 2026); the rest is listed in `DESIGN-SYSTEM.md`.
- The system also covers layout (navigation, side panel, breakpoints, field widths), the parts screens are built from (choice, danger button, date field, counts, notes, timeline, meter, skeleton, table rows), floating layers (`raised`, `scrim`, toast) and font files (`type.files`, written as `@font-face`). Checked controls keep a light action fill inside a 3:1 edge (`checkedBorder`); state colours read on the selected fill. Compact controls for filter bars (`space.controlCompact`), a 24 press area inside rows, container paddings, and the patterns a list page needs: filter bar with chips and a popover, tabs, dialogs, facts list, selection bar, group row, thread, date picker, live data. Found by designers who built four screens three times from a generated system with nothing else to go on.
- `practical-ui` starts with "Making a screen": read the system first, build only from it.

**0.11.0**
- New skill `design-system`: offers a base React UI library, generates design tokens from one brand colour, checks their contrast and scales, and writes the theme file for shadcn/ui, MUI, Mantine or Ant Design. Checked on one made-up screen, a booking form, built twice with `practical-ui` alone and twice with generated tokens. The builds were equal on what can be measured in one screen (no failed text contrast pair in any of the four, the same spacing scale) and cost the same. What changed is agreement between two independent builds: shared colours went from 1 of 24 to 12 of 13, shared font sizes from 0 of 8 to 5 of 5. The skill keeps screens made at different times looking like one product; it does not make a single screen better.

**0.10.0**
- New skill `practical-ui`: 102 rules for how a screen looks and reads, restated in our own words from the book Practical UI, with a 36-question self-check. The plugin is now two skills: `practical-ui` for making a screen, `ux-rules` for checking it.

**0.9.0**
- The plugin was cut back to one skill, `ux-rules`: the 30 rules on Laws of UX (the former `ux-laws`) and the WCAG 2.2 criteria. Removed: skills `ui-rules`, `ui-create`, `design-profile`, agents `design-reviewer`, `designer`, `design-judge`, and the evaluation sets. A blind comparison showed the designer did not make better-looking screens than the same model without the plugin, at five to seven times the cost.

**0.4.0 – 0.8.0** — skills `ui-rules`, `ui-create`, `design-profile` and three agents; replaced by 0.9.0 (see the git history).

Licence: Apache-2.0, see [LICENSE](../../LICENSE).
