<!-- Logo: the owner's fntasy studio logo goes here (file pending). -->

# fntasy studio

A catalog of three independent Claude Code plugins. Each one installs and works alone; they share
no code.

| Plugin | For | Adds |
|---|---|---|
| [`growth`](plugins/growth/README.md) | research a market and run marketing | skill `growth`: step-by-step research of competitors and markets from open data, Telegram and Central Asia first; content tools in a clone: posts, carousels, stories, reels with sound, content plan, UTM links, weekly report |
| [`design`](plugins/design/README.md) | a design system, UI rules and UX rules for interfaces | skill `design-system`: interviews the person and builds a complete design system (colour, type, shape, density, components, icons, motion, formats, library theme) with a live specimen; skill `practical-ui`: designs screens from that system with 102 rules for how a screen looks and reads, restated in our own words from the book Practical UI; skill `ux-rules`: 30 rules on the principles of Laws of UX and the WCAG 2.2 criteria a screen can be checked against |
| [`review`](plugins/review/README.md) | changes that can be merged without trusting the author's word | agent `code-reviewer`: acceptance criteria to `file:line` and tests, access, tenant isolation, money, migrations, secrets; runs lint, types and tests |

Русская версия: [README.ru.md](README.ru.md).

![Carousel made with the growth plugin](plugins/growth/examples/preview/carousel-first-lesson.ru.jpg)

The products in all examples are fictional.

## Install

```
/plugin marketplace add doossee/fntasy-studio
/plugin install growth@fntasy-studio
/plugin install design@fntasy-studio
/plugin install review@fntasy-studio
```

Install any of them. From a shell:
`claude plugin marketplace add doossee/fntasy-studio && claude plugin install review@fntasy-studio`.

| Plugin | Called as |
|---|---|
| `growth` | `/growth:growth`, or Claude loads the skill when you ask for research |
| `design` | skills `/design:design-system`, `/design:practical-ui` and `/design:ux-rules` |
| `review` | `@agent-review:code-reviewer` |

To try a local checkout: `claude plugin marketplace add /path/to/fntasy-studio`, then install as above.

## design 0.12.0

`design-system` now interviews the person in nine blocks and builds a complete design system — colour, type, shape, density, components, icons, motion, formats, library theme — showing a live specimen after each block so taste is chosen by looking. `practical-ui` designs screens strictly from that system (see `plugins/design/README.md`).

## design 0.11.0

New skill `design-system`: it offers a base React UI library (shadcn/ui, MUI, Mantine, Ant Design), generates design tokens from one brand colour, checks their contrast and scales, and writes the theme file. `design` is now three skills: values, making a screen, checking it (see `plugins/design/README.md`).

## design 0.10.0

`design` is two skills: the new `practical-ui` (102 rules for how a screen looks and reads, from the book Practical UI in our own words) for making a screen, and `ux-rules` for checking it (see `plugins/design/README.md`).

## design 0.9.0

`design` is now one skill, `ux-rules`: the 30 rules on Laws of UX and the WCAG 2.2 criteria. The skills `ui-rules`, `ui-create`, `design-profile` and the agents of 0.4.0–0.8.0 were removed (see `plugins/design/README.md`).

## What changed in design 0.3.0

- `design` is now review only: designs are drawn any way you like, the plugin checks them. Skills `ui-craft` and `ux-clarity` became one skill, `design-review`, with two lenses; agents `ux-reviewer`, `ui-reviewer` and `design-judge` became one agent, `design-reviewer`; commands `ui-audit`, `ux-audit` and `design-variants` became one command, `audit`. Freedom mode and the "level of the best" rubric were removed.
- New: an optional Stop hook, `design-review-gate`, that asks for the review before work with a changed UI is handed over.

## What changed in design 0.2.1

- New agent `ui-reviewer` in `design`: an independent review of how a change looks, next to `ux-reviewer`.

## What changed since 0.1

- The repository and catalog are called `fntasy-studio` (were `growth-studio`). The old address redirects.
- Three plugins instead of two, each in its own folder: `growth` (was `growth-studio`), `design` (was `design-skills`), `review` (new).
- New agents: `ux-reviewer` in `design`, `code-reviewer` in `review`.
- The growth tools moved to `plugins/growth/`: run `npm install` and `npm run …` there.
- All plugins are version 0.2.0.

## Layout

```
.claude-plugin/marketplace.json   the catalog: three plugins, each with its own source
plugins/growth/    skill growth, tools/, profiles/example, examples/, docs/, scripts/, package.json
plugins/design/    skills design-system (with tools/tokens.mjs), practical-ui, ux-rules
plugins/review/    agent code-reviewer; references/review-guide.md
docs/tasks/        task files of this repository
```

## Licence

Apache License 2.0 — see [LICENSE](LICENSE) and [NOTICE](NOTICE). The Inter font in
`plugins/growth/profiles/example/fonts/` keeps its own licence, SIL Open Font License 1.1.
