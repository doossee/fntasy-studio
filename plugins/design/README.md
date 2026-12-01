# design — a plugin of the fntasy studio catalog

UX rules for designing and reviewing interface screens and flows: one skill, `ux-rules`.

| Adds | Called as |
|---|---|
| skill `ux-rules` | `/design:ux-rules`, or loads by itself when you design or review a screen |

Русская версия: [README.ru.md](README.ru.md). Catalog: [fntasy studio](../../README.md).

## Install

```
/plugin marketplace add doossee/fntasy-studio
/plugin install design@fntasy-studio
```

Update: `claude plugin marketplace update fntasy-studio`, then `claude plugin update design@fntasy-studio`.

Without the plugin system: copy `plugins/design/skills/ux-rules` into `.claude/skills/` of a project or `~/.claude/skills/`.

## ux-rules

- **30 LAW-* rules**, one for each principle on Laws of UX, written for screens: perception and grouping (5), attention and memory (9), action and decision (8), expectations (8). Each rule: what to do, why, how to check it (a number or a yes/no on a screenshot or a step in the task), bad → good, limits, evidence strength and sources. Claims were checked against the research (Zeigarnik → resumption, choice overload meta-analysis, Hick in unordered menus, Postel and RFC 9413, aesthetic-usability).
- **46 WCAG 2.2 criteria** of levels A and AA that a screen can be checked against, plus target size 44 × 44 (AAA), each restated with how to check it. WCAG stands above the laws.
- **Added rules** — `references/added.md`, for rules the product owner adds, in the same format.

Example:

```
/design:ux-rules review the checkout at http://localhost:3000/cart: walk "pay for the cart" on a phone, then check every LAW rule and the WCAG criteria
```

## Sources

Laws of UX (Jon Yablonski) — principles applied in our own words, no text copied or translated (CC BY-NC-ND 4.0); the research each law rests on, named in `references/sources.md`; WCAG 2.2 (W3C Recommendation). Sources are named, not linked: an agent does not follow links, and everything a rule needs is in the skill.

## What changed

**0.9.1**
- The skill description now says to load the rules before designing, building, restyling or reviewing any interface, and names the kinds of screens. In a check on four design tasks (three runs each), the old description loaded the skill in 2 of 12 runs, the new one in 12 of 12; neither loaded it for four unrelated tasks (code, SQL, text, git). Screens made with the skill loaded had far fewer automatic accessibility errors (axe-core: 2.3 on average over 7 screens, against 15.4 over 8 screens made without the plugin). A blind judge scored them higher on average (7.6 against 6.8 out of 10), but not on every task: the skill does not catch visual bugs, so look at the result.

**0.9.0**
- The plugin was cut back to one skill, `ux-rules`: the 30 rules on Laws of UX (the former `ux-laws`) and the WCAG 2.2 criteria. Removed: skills `ui-rules`, `ui-create`, `design-profile`, agents `design-reviewer`, `designer`, `design-judge`, and the evaluation sets. A blind comparison showed the designer did not make better-looking screens than the same model without the plugin, at five to seven times the cost.

**0.4.0 – 0.8.0** — skills `ui-rules`, `ui-create`, `design-profile` and three agents; replaced by 0.9.0 (see the git history).

Licence: Apache-2.0, see [LICENSE](../../LICENSE).
