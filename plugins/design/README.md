# design — a plugin of the fntasy studio catalog

A design system, UI rules and UX rules for interface screens and flows: three skills, `design-system` for the values, `practical-ui` for making a screen and `ux-rules` for checking it.

| Adds | Called as |
|---|---|
| skill `design-system` | `/design:design-system`, or loads by itself when a project needs a UI library, a palette, a theme or tokens |
| skill `practical-ui` | `/design:practical-ui`, or loads by itself when you design or build a screen |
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

- **Offers a base library** for a React web product: shadcn/ui, MUI, Mantine or Ant Design, each with what it gives and what it costs (`references/libraries.md`, facts read in each library's documentation on 1 December 2026).
- **Asks up to five questions:** brand colour, themes, density, corners, typeface. Each has a default.
- **Generates tokens** with `tools/tokens.mjs` (Node 18 or later, no dependencies): colour roles for light and dark from one brand colour, spacing, type scale, radius, border widths, shadows, sizes. The numbers follow `practical-ui`.
- **Checks them:** contrast of every text, action, border and state colour on every background, and the scales. A failed check stops the run.
- **Writes** `tokens.json`, `tokens.css`, the theme file in the chosen library's format, and `DESIGN-SYSTEM.md` with the roles.

Example:

```
/design:design-system set up a design system for this app: the brand colour is #14b8a6, light and dark themes
```

Checked on one made-up screen, a booking form, built twice with `practical-ui` alone and twice with generated tokens. The builds were equal on what can be measured in one screen (no failed text contrast pair in any of the four, the same spacing scale) and cost the same. What changed is agreement between two independent builds: shared colours went from 1 of 24 to 12 of 13, shared font sizes from 0 of 8 to 5 of 5. The skill keeps screens made at different times looking like one product; it does not make a single screen better.

## practical-ui

- **102 PU-* rules** for how a screen looks and reads, in eight groups: fundamentals (10), less is more (8), colour (11), layout and spacing (17), typography (12), copywriting (14), forms (19), buttons (11). Each rule: what to do, why, how to check it, and the page of the book it rests on.
- **`checklist.md`** — 36 yes/no questions to answer before handing a screen over, each tied to its rules.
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

**0.11.0**
- New skill `design-system`: offers a base React UI library, generates design tokens from one brand colour, checks their contrast and scales, and writes the theme file for shadcn/ui, MUI, Mantine or Ant Design. Checked on one made-up screen, a booking form, built twice with `practical-ui` alone and twice with generated tokens. The builds were equal on what can be measured in one screen (no failed text contrast pair in any of the four, the same spacing scale) and cost the same. What changed is agreement between two independent builds: shared colours went from 1 of 24 to 12 of 13, shared font sizes from 0 of 8 to 5 of 5. The skill keeps screens made at different times looking like one product; it does not make a single screen better.

**0.10.0**
- New skill `practical-ui`: 102 rules for how a screen looks and reads, restated in our own words from the book Practical UI, with a 36-question self-check. The plugin is now two skills: `practical-ui` for making a screen, `ux-rules` for checking it.

**0.9.0**
- The plugin was cut back to one skill, `ux-rules`: the 30 rules on Laws of UX (the former `ux-laws`) and the WCAG 2.2 criteria. Removed: skills `ui-rules`, `ui-create`, `design-profile`, agents `design-reviewer`, `designer`, `design-judge`, and the evaluation sets. A blind comparison showed the designer did not make better-looking screens than the same model without the plugin, at five to seven times the cost.

**0.4.0 – 0.8.0** — skills `ui-rules`, `ui-create`, `design-profile` and three agents; replaced by 0.9.0 (see the git history).

Licence: Apache-2.0, see [LICENSE](../../LICENSE).
