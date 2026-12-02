# Base UI libraries for React

Four libraries to start a design system from. The facts below were read in each library's own documentation on 1 December 2026, and the keys for per-element radius, the secondary colour, the mono typeface, control height, focus and motion on 2 December 2026; anything the documentation did not confirm is marked "not verified". Libraries change: before wiring a theme, open the library's theming page and compare the names with the generated file.

Sources are named, not linked: shadcn/ui (Theming, Manual Installation, Dark Mode, components.json, Changelog), Tailwind CSS (Theme variables), MUI (Palette, Dark mode, CSS theme variables, Shape, Spacing, Typography, Accessibility conformance report), Mantine (Theme object, MantineProvider, Colors, CSS variables, Color schemes, FAQ, 8.x to 9.x guide), Ant Design (Customize Theme, Input, Migration to v6, FAQ).

## How to choose

| Library | Version checked | What you get | What it costs | Fits when |
| --- | --- | --- | --- | --- |
| shadcn/ui | CLI 4, on Tailwind CSS 4 | Component code copied into the project and styled with Tailwind classes and CSS variables; a headless layer under it (Base UI by default since July 2026, Radix still supported) | You own and maintain the component code; `style`, `baseColor` and `cssVariables` cannot be changed after setup without reinstalling components; needs Tailwind | The project already uses Tailwind, or the team wants to change components freely |
| MUI (Material UI) | 9 | A large set of ready components with one theme object; CSS variables and colour schemes built in | Styles run through Emotion; the theme is not tree-shakable; the look is Material unless you restyle it | The team wants many ready components and accepts a recognisable look |
| Mantine | 9 (needs React 19.2 or later) | Ready components plus hooks, styled with static CSS and CSS variables | Every component is a client component; `@mantine/core/styles.css` must be imported; `light-dark()` in your own CSS needs its PostCSS preset | A product with many forms and little need for server components |
| Ant Design | 6 (React 18 or later) | The widest set of data-heavy components: tables, forms, date pickers | Run-time CSS-in-JS by default; its global styles cannot be removed; static methods such as `message` ignore the theme provider | Back-office and admin screens with a lot of data |

Recommend from what the project already has: Tailwind in the project points to shadcn/ui; an installed library stays. Do not recommend switching libraries for the sake of the tokens: `tokens.css` works with any of them.

Bundle sizes are not stated in the documentation of any of the four: not verified. Accessibility: MUI publishes a draft self-assessment against WCAG 2.2 A and AA for 13 components; Mantine says it follows WAI-ARIA and tests with axe and VoiceOver, and leaves contrast to the application; Ant Design's own design notes say white text on its default blue is below 4.5:1 for small text. In all four, the contrast of your colours is yours to check, which is what `tokens.mjs check` does.

## shadcn/ui

- **Theme file:** one CSS file, the one named under `tailwind.css` in `components.json`. It holds `@import "tailwindcss"`, `@custom-variant dark`, an `@theme inline` block that maps `--color-<name>` to `var(--<name>)`, then `:root` and `.dark` with the values. There is no `tailwind.config` in Tailwind 4.
- **Names:** `--background`, `--foreground`, `--card`, `--card-foreground`, `--popover`, `--popover-foreground`, `--primary`, `--primary-foreground`, `--secondary`, `--secondary-foreground`, `--muted`, `--muted-foreground`, `--accent`, `--accent-foreground`, `--destructive`, `--border`, `--input`, `--ring`, `--radius`. It has no success or warning colour; the generated file adds `--success` and `--warning` the way the Theming page shows for custom colours.
- **Spacing and type** are Tailwind's theme variables, not shadcn's: `--spacing` (4 px), `--font-sans`, `--text-*`.
- **Dark theme:** the class `dark` on `<html>`. In Next.js the documentation uses `next-themes` with `attribute="class"`.
- **Wire in:** replace the project's theme CSS with `theme.shadcn.css`, keeping any imports the project added.
- **Button weights:** primary is the default variant, secondary is `outline`, tertiary is `link`.
- **What the generated file maps:** radius per element as `--radius` (card), `--radius-md` (control), `--radius-sm` (badge), `--radius-xl` (dialog); the mono typeface as `--font-mono`; a secondary brand colour as the custom `--brand-secondary`. shadcn's own `--secondary` stays the secondary button's colour (tinted when `components.button.secondary` is tinted). Control height, focus width and motion have no shadcn or Tailwind theme variable: `tokens.css` only. Which `rounded-*` class each shadcn component uses: not verified — check a card and a dialog after wiring.

## MUI

- **Theme file:** `createTheme({ cssVariables, colorSchemes, shape, spacing, typography })`, passed to `ThemeProvider`. `colorSchemes` is preferred over a top-level `palette`; if both are set, `palette` wins.
- **Names:** `palette.background.default`, `palette.background.paper`, `palette.text.primary`, `palette.text.secondary`, `palette.primary.main` and `.contrastText`, `palette.error.main`, `palette.success.main`, `palette.warning.main`, `palette.divider`, `shape.borderRadius`, `spacing`, `typography.fontFamily`, `typography.fontSize`. The palette has no key for a field border or a focus ring: set them in `components` overrides.
- **Dark theme:** `cssVariables: { colorSchemeSelector: 'class' }` makes the class on `<html>` the switch; `useColorScheme().setMode()` changes it; with server rendering add `InitColorSchemeScript`.
- **Wire in:** import `theme` from `theme.mui.js` and pass it to `ThemeProvider`.
- **Button weights:** `contained`, `outlined`, `text` with an underline.
- **What the generated file maps:** `palette.secondary` (`main`, `contrastText`) when a secondary colour is answered; `shape.borderRadius` is the control radius; `components.<Name>.styleOverrides.<slot>` sets the card radius (`MuiCard` root), the dialog radius (`MuiDialog` paper), the badge radius (`MuiChip` root) and the control height (`MuiButton` root `minHeight`). The mono typeface, focus width and motion: `tokens.css` only.

## Mantine

- **Theme file:** `createTheme({...})` passed to `MantineProvider` with `cssVariablesResolver`. A colour is an array of at least ten shades; `primaryColor` is the name of such an array, not a hex value; `primaryShade` picks the shade for each scheme.
- **Names:** the semantic colours are CSS variables set through the resolver: `--mantine-color-body`, `--mantine-color-text`, `--mantine-color-dimmed`, `--mantine-color-default-border`, `--mantine-color-error`, `--mantine-color-success`. Theme keys: `colors`, `primaryColor`, `primaryShade`, `autoContrast`, `defaultRadius`, `radius`, `spacing`, `fontFamily`, `fontSizes`. There is no warning colour and no separate surface colour (Paper and Modal use the body colour). Whether inputs take `--mantine-color-default-border`: not verified — check a field on the screen after wiring.
- **Dark theme:** `defaultColorScheme` is `light`, `dark` or `auto`; the attribute `data-mantine-color-scheme` on `<html>` marks it, so `tokens.css` is written with that selector; with server rendering add `ColorSchemeScript`.
- **Wire in:** import `theme` and `cssVariablesResolver` from `theme.mantine.js`.
- **Button weights:** `filled`, `outline`, `transparent` with an underline. The generated shades put the light theme's action colour at index 7 and the dark theme's at index 3.
- **What the generated file maps:** `radius` `xs`–`xl` (`md` is the control radius and `defaultRadius`, `lg` the card, `xl` the dialog, `sm` the badge); `fontFamilyMonospace` and `headings.fontFamily` (they set `--mantine-font-family-monospace` and `--mantine-font-family-headings`); a `secondary` colour array when one is answered. Control height, focus and motion: `tokens.css` only; pass `radius="lg"` to Card and `radius="xl"` to Modal yourself.

## Ant Design

- **Theme file:** an object for the `theme` prop of `ConfigProvider`: `{ algorithm, token, components }`.
- **Names:** `colorPrimary`, `colorTextLightSolid` (text on the primary fill), `colorSuccess`, `colorWarning`, `colorError`, `colorBgLayout`, `colorBgContainer`, `colorText`, `colorTextSecondary`, `colorBorder`, `colorBorderSecondary`, `controlOutline`, `colorBgElevated` (menus, popovers, dialogs), `colorBgMask` (the dimmed page behind a dialog), `borderRadius`, `fontFamily`, `fontSize`, `controlHeight`; for fields, `components.Input.activeBorderColor` and `hoverBorderColor`.
- **Dark theme:** `algorithm: theme.darkAlgorithm`, switched by changing the `theme` prop. The generated file exports `lightTheme` and `darkTheme` with explicit values for both. Whether the dark algorithm recalculates values set by hand, and how the choice is stored: not verified.
- **Wire in:** `<ConfigProvider theme={dark ? darkTheme : lightTheme}>`.
- **Button weights:** `type="primary"`, the default button, `type="link"`.
- **What the generated file maps:** `borderRadius` (control), `borderRadiusLG` (card; Modal uses it too, so the dialog radius is `tokens.css` only), `borderRadiusSM` (badge), `lineWidth`, `lineWidthFocus`, `fontFamilyCode` (mono), `motionDurationFast`, `motionDurationMid`, `motionDurationSlow` (strings in seconds, such as `0.1s`). Ant Design has no secondary colour token: `tokens.css` only.
