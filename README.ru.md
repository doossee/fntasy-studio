<!-- Логотип: здесь будет логотип fntasy studio от владельца (файл ещё не передан). -->

# fntasy studio

Каталог из трёх независимых плагинов для Claude Code. Каждый ставится и работает отдельно; общего
кода у них нет.

| Плагин | Для чего | Что добавляет |
|---|---|---|
| [`growth`](plugins/growth/README.ru.md) | исследовать рынок и вести маркетинг | навык `growth`: исследование конкурентов и рынка по открытым данным шаг за шагом, Telegram и Центральная Азия в первую очередь; инструменты в клоне: посты, карусели, сторис, рилсы со звуком, контент-план, UTM-ссылки, отчёт за неделю |
| [`design`](plugins/design/README.ru.md) | дизайн-система, правила UI и правила UX для интерфейсов | навык `design-system`: расспрашивает человека и собирает полную дизайн-систему (цвет, шрифты, форма, плотность, компоненты, иконки, анимация, форматы, тема библиотеки) с живым образцом; навык `practical-ui`: проектирует экраны по этой системе, 102 правила о том, как экран выглядит и читается, пересказанные своими словами по книге Practical UI; навык `ux-rules`: 30 правил по принципам Laws of UX и критерии WCAG 2.2, которые можно проверить на экране |
| [`review`](plugins/review/README.ru.md) | правки, которые можно сливать, не веря автору на слово | агент `code-reviewer`: критерии приёмки → `файл:строка` и тесты, права, изоляция клиентов, деньги, миграции, секреты; запускает линтер, типы и тесты |

English: [README.md](README.md).

![Карусель, сделанная плагином growth](plugins/growth/examples/preview/carousel-first-lesson.ru.jpg)

Продукты во всех примерах вымышленные.

## Установка

```
/plugin marketplace add doossee/fntasy-studio
/plugin install growth@fntasy-studio
/plugin install design@fntasy-studio
/plugin install review@fntasy-studio
```

Ставьте любой из них. Из терминала:
`claude plugin marketplace add doossee/fntasy-studio && claude plugin install review@fntasy-studio`.

| Плагин | Как вызвать |
|---|---|
| `growth` | `/growth:growth`, или Claude подключает навык сам, когда вы просите исследование |
| `design` | навыки `/design:design-system`, `/design:practical-ui` и `/design:ux-rules` |
| `review` | `@agent-review:code-reviewer` |

Попробовать локальную копию: `claude plugin marketplace add /путь/к/fntasy-studio` и установка как выше.

## design 0.12.0

`design-system` теперь подробно расспрашивает человека в девяти блоках и собирает полную дизайн-систему — цвет, шрифты, форма, плотность, компоненты, иконки, анимация, форматы, тема библиотеки — и после каждого блока показывает живой образец, чтобы вкус выбирали глазами. `practical-ui` проектирует экраны строго по этой системе (см. `plugins/design/README.ru.md`).

## design 0.11.0

Новый навык `design-system`: предлагает базовую библиотеку для React (shadcn/ui, MUI, Mantine, Ant Design), генерирует токены из одного цвета бренда, проверяет их контраст и шкалы и записывает файл темы. Теперь в `design` три навыка: значения, сборка экрана, проверка (см. `plugins/design/README.ru.md`).

## design 0.10.0

Теперь в `design` два навыка: новый `practical-ui` (102 правила о том, как экран выглядит и читается, по книге Practical UI своими словами) — чтобы сделать экран, и `ux-rules` — чтобы его проверить (см. `plugins/design/README.ru.md`).

## design 0.9.0

Теперь `design` — это один навык `ux-rules`: 30 правил по Laws of UX и критерии WCAG 2.2. Навыки `ui-rules`, `ui-create`, `design-profile` и агенты версий 0.4.0–0.8.0 удалены (см. `plugins/design/README.ru.md`).

## Что изменилось в design 0.3.0

- `design` теперь только проверяет: дизайн рисуют как угодно, плагин его ревьюит. Навыки `ui-craft` и `ux-clarity` стали одним навыком `design-review` с двумя линзами; агенты `ux-reviewer`, `ui-reviewer` и `design-judge` — одним агентом `design-reviewer`; команды `ui-audit`, `ux-audit` и `design-variants` — одной командой `audit`. Режим свободы и рубрика «уровень лучших» удалены.
- Новое: необязательный хук Stop `design-review-gate` — просит ревью перед сдачей работы с изменённым интерфейсом.

## Что изменилось в design 0.2.1

- Новый агент `ui-reviewer` в `design`: независимое ревью внешнего вида правки, рядом с `ux-reviewer`.

## Что изменилось с 0.1

- Репозиторий и каталог называются `fntasy-studio` (были `growth-studio`). Старый адрес переадресует.
- Три плагина вместо двух, каждый в своей папке: `growth` (был `growth-studio`), `design` (был `design-skills`), `review` (новый).
- Новые агенты: `ux-reviewer` в `design`, `code-reviewer` в `review`.
- Инструменты роста переехали в `plugins/growth/`: `npm install` и `npm run …` запускаются там.
- Версия всех плагинов — 0.2.0.

## Что где лежит

```
.claude-plugin/marketplace.json   каталог: три плагина, у каждого свой source
plugins/growth/    навык growth, tools/, profiles/example, examples/, docs/, scripts/, package.json
plugins/design/    навыки design-system (с tools/tokens.mjs), practical-ui, ux-rules
plugins/review/    агент code-reviewer; references/review-guide.md
docs/tasks/        файлы заданий этого репозитория
```

## Лицензия

Apache License 2.0 — см. [LICENSE](LICENSE) и [NOTICE](NOTICE). Шрифт Inter в
`plugins/growth/profiles/example/fonts/` остаётся под своей лицензией SIL Open Font License 1.1.
