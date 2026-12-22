All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## Insiders

### Changed

- Source moved to the `packages/lapikit` folder of the monorepo`

## [0.9.4] - 2026-12-18

### Added

- New component `kit:select`: `multiple`, option groups, keyboard and typeahead, works in forms.
- New component `kit:file-input`: drag and drop, `dropzone`, `multiple` with a removable list, `accept` and `maxSize` checked.

### Changed

- `kit:field`, `kit:textfield`, `kit:textarea`: the focus of the `text` variant is shown on its bottom line.

### Fixed

- `kit:field`, `kit:textfield`, `kit:textarea`: the border stays visible in high contrast mode.

## [0.9.3] - 2026-12-14

### Added

- New component `kit:textarea`: multi-line field, `autosize` in pure CSS, `rows` and `maxRows`.

### Changed

- `kit:field`, `kit:textfield`: a `readonly` field has a dashed border.

### Fixed

- `kit:field`, `kit:textfield`: the placeholder is readable in dark mode.

## [0.9.2] - 2026-12-13

### Added

- New component `kit:radio`: native radio, `bind:group`, variants `filled` and `tonal`.

### Fixed

- `kit:checkbox`: the check mark stays visible in high contrast mode.

## [0.9.1] - 2026-12-12

### Added

- New component `kit:checkbox`: native checkbox, `indeterminate` state, variants `filled` and `tonal`.

## [0.9.0] - 2026-12-03

### Added

- CLI: supports SvelteKit 3 projects with an empty `sveltekit()` plugin call.

### Changed

- Svelte: the minimum version is now `5.53.0` (peer dependency `^5.53.0`).
- Tooling: Lapikit is developed with SvelteKit 3, Vite 8 and TypeScript 6.
- Tooling: internal imports use `#lib` instead of `$lib`.

## [0.8.9] - 2026-11-29

### Added

- `compactNumber()`: new `locale` option, `'en'` by default.
- `compactNumber()`: new `maximumFractionDigits` option, `1` by default.
- Helpers: the `CompactNumberOptions` type is exported from `lapikit/helpers`.

### Fixed

- `kit:dialog`: a drag that ends on the backdrop no longer closes the dialog.
- `kit:dialog`: the backdrop closes it only when pressed and released on it.

## [0.8.8] - 2026-11-27

### Added

- Hooks: new `resolved` getter on `createGlobalTheme()` and `createTheme()`.
- Hooks: `resolved` gives `light` or `dark` when the theme is `system`.
- Hooks: `resolved` follows the OS preference live.
- Labs: new `kit:progress`, a linear progress bar.
- `kit:progress`: without `value`, the bar is indeterminate.
- `kit:progress`: `value`, `max`, `label`, `color`, `thickness` and `rounded` props.
- `kit:progress`: pulses instead of sliding with reduced motion.
- `kit:spinner`: new `value` and `max` props, for a circular progress.

### Fixed

- `kit:spinner`: the ring keeps its color with reduced motion.

## [0.8.7] - 2026-11-26

### Added

- Labs: new `kit:spinner`, a loading indicator.
- `kit:spinner`: `size`, `thickness`, `color` and `label` props.
- `kit:spinner`: pulses instead of rotating with reduced motion.
- `kit:alert`: new `onclose` prop, called on close.

### Fixed

- Preprocessor: `<kit:*>` tags in HTML comments are ignored.
- Preprocessor: `<kit:*>` tags in template expressions are ignored.
- Preprocessor: a destructured component is no longer imported twice.

### Changed

- Preprocessor: the component list is built once, not per file.
- `kit:btn` and `kit:chip`: `loading` shows `kit:spinner` instead of `...`.

## [0.8.6] - 2026-11-25

### Added

- Hooks: `ThemeAction`, `ThemeOptions` and `AccordionOptions` types exported from `lapikit/hooks`.
- `kit:appbar`: `--kit-appbar-px` and `--kit-appbar-py` set the padding per axis.
- `kit:appbar`: both default to `--kit-appbar-p`, the rendering does not change.
- `kit:appbar`: new `sticky` prop, keeps the appbar at the top.
- `kit:appbar`: `sticky` follows `--kit-appbar-top` (`0`) and `--kit-appbar-z-index` (`1000`).

## [0.8.5] - 2026-11-20

### Added

- Helpers: new `upperFirst()`, uppercases the first character of a string and leaves the rest unchanged (`"hello world"` → `"Hello world"`).
- Helpers: new `compactNumber()`, formats a number in compact notation with a unit suffix (`1234` → `"1.2k"`, `2500000` → `"2.5M"`).

### Removed

- `lapikit/actions`: the alias of `lapikit/hooks` is removed. Import `useAccordion`, `useTheme`, `createGlobalTheme`, `createTheme` and `themeScript` from `lapikit/hooks`.

## [0.8.4] - 2026-11-10

### Changed

- `kit:modal` convert component modal stored to use runes

### Fixed

- `kit:chip`: a chip in the `prepend` or `append` snippet of another chip has the same space on its side as above and below.
- `kit:chip`: the text, the icons and the nested chips are centered to the pixel, the text no longer sits half a pixel too high.
- `useAccordion`: default value 10 has removed.

## [0.8.3] - 2026-11-06

### Added

- Theme: `--kit-color-success-text`, `--kit-color-warning-text`, `--kit-color-error-text` and `--kit-color-info-text`, a readable shade of the color for text. In the light theme they are computed from the color, so they follow an override.
- `color` prop: the text, outline, tonal, surface and plain variants, the icons and the field error messages use the `-text` shade of a palette color when it exists.

### Changed

- Theme: new default palette. The accent is black in the light theme and white in the dark theme; success, warning, error and info are more vivid.
- Theme: the focus ring is blue (`--kit-color-focus`).
- Theme: error and info are darker in the light theme, so the white text on a filled component reaches a 4.5:1 contrast.
- `tonal` variant: the background uses the color itself instead of its `-text` shade, so warning and success no longer look dull.

### Fixed

- `useTheme` and `createTheme`: no more color transition flash on the components when the theme changes.
- `elevation` prop: a number (`elevation={2}`) is accepted, it rendered no shadow before.

## [0.8.2] - 2026-11-05

### Fixed

- `kit:field` and `kit:textfield`: the focus ring no longer overlaps the label and the message.

## [0.8.1] - 2026-10-30

### Fixed

- `kit:list` and `kit:list-item`: valid list roles, a link or button item is wrapped in a `listitem` element (`display: contents`) and the items of `is="ul"` render a `<li>`.

## [0.8.0] - 2026-10-30

### Added

- `kit:field` and `kit:textfield`: new `label` prop.
- `kit:btn`, `kit:chip` and `kit:icon`: new `tooltip` prop.
- `kit:btn` and `kit:chip`: a disabled one with a tooltip stays focusable.
- `kit:tooltip`: new `asLabel` and `closeDelay` props.
- `kit:dropdown`: `open` is bindable, `openAt(event)` opens a context menu.
- `kit:dropdown`: keyboard navigation between the items.
- `kit:popover`: the focus moves into the popover and back to the trigger.

### Changed

- `kit:tooltip`, `kit:dropdown` and `kit:popover`: the `trigger(props)` snippet replaces `children` and `activator`.
- `kit:tooltip`: no more `<span>` around the trigger.
- `kit:tooltip`: `ref` is the tooltip.
- `kit:dropdown` and `kit:popover`: ARIA attributes on the trigger.
- `kit:textfield`: `minlength` and `maxlength` replace `min` and `max`.
- Types: `DropdownTriggerProps`, `DropdownTriggerModel` and `PopoverTriggerProps` replace `ModelDropdownProps`, `ModelDropdownHandleProps` and `ModelPopoverProps`.

### Removed

- `kit:tooltip`: `forceMount`.

## [0.7.9] - 2026-10-28

### Removed

- Remove devDependencies packages: `@tabler/icons-svelte`, `@sveltejs/adapter-auto`, `mingcute_icon`, `lucide-svelte` and `@mdi/js`

## [0.7.8] - 2026-10-28

### Added

- `kit:field` and `kit:textfield`: `clearLabel` sets the accessible name of the clear button.
- `kit:alert`: `closeLabel` sets the accessible name of the close button.

### Fixed

- `kit:chip` in input mode no longer sets `aria-label="undefined"`.
- The ripple, tooltip, popover and dropdown animations follow `prefers-reduced-motion`.

## [0.7.7] - 2026-10-26

### Added

- `lapikit/components` exports the props types of every component (`ButtonProps`, `CardProps`, `TextfieldProps`...) and the shared types (`ColorProps`, `ElevationProps`, `RoundedType`...).
- `lapikit/labs/components` exports `SheetProps`.
- `lapikit/actions` has its types condition.
- `themeScript()` applies the stored theme before the first paint (no flash with SSR).
- The preprocessor returns a source map: errors and devtools point to the right lines.
- `engines` field and `.nvmrc` (Node 20.19 or later).

### Removed

- The legacy `theme` store of `lapikit/actions`: use `createGlobalTheme().active`.

### Fixed

- `DensityType` lists the five densities.
- The theme no longer throws when `localStorage` is blocked (private browsing).

## [0.7.6] - 2026-10-24

### Updated

- `kit:modal` is a non-blocking window built on a native `<dialog>`: it no longer locks the scroll and drops `aria-modal`.
- `kit:modal`: `ref` is now the `<dialog>` element.
- `kit:tooltip` can be hovered: the pointer can move onto it without closing it (WCAG 1.4.13).
- `kit:tooltip`: Escape closes it even when it was opened by hover.

### Fixed

- `kit:modal`: closing a modal no longer closes the other ones.
- `kit:modal`: the `onclick` of the user is no longer ignored.

## [0.7.5] - 2026-10-24

### Fixed

- Declare `esm-env` as a dependency (strict pnpm installs).
- Closing a dialog or a modal no longer restores the page scroll while another one is still open.
- `kit:btn` in input mode no longer sets `aria-label="undefined"`.

## [0.7.4] - 2026-10-23

### Added

- New component `kit:field`, the base of the form fields: it wraps any control with the style of a textfield
- New variants `tonal` and `surface` on the components with variants, `plain` on `kit:btn`, `kit:chip` and `kit:list`
- New utility `floating` to place `kit:tooltip`, `kit:popover` and `kit:dropdown` (flip and shift in the viewport)
- New props `interactive` on `kit:chip`, with 3 possibilities `false`, `undefined` and `true` (also on `kit:list-item`)

### Updated

- All components use the new structural lapikit component (`useComponentAttrs`, Sass mixins)
- props `color` gives the main color: background with a contrasted text, or text and border depending on the variant
- props `color` accepts `{ base, active }` and `false`, for `color={isActive && 'accent'}`
- props `density` use 5 possibilities `dense`, `compact`, `default`, `comfortable` and `spacious`
- props `class` and `s-class` accept a string, an array or an object (clsx) on all components
- sizes, `--kit-font-*`, `--kit-space-*` and `--kit-density-*` use `rem`, they follow the font size of the browser
- variables use `:where()`, a simple selector overrides them
- `kit:btn` font size follows the `size` props, larger gap between icon and text
- `kit:alert` props `tone` gives the default color, role is `status` except for `warning` and `error`
- `kit:list` and `kit:accordion` props `color` gives the color of all their items
- `kit:textfield` is built on `kit:field` and sends the attributes of an input to the `<input>`
- `kit:tooltip`, `kit:popover` and `kit:dropdown` use the Popover API (top layer), follow their activator on scroll and close with `Escape`
- peer dependency `svelte` is `^5.20.0`: ids use `$props.id()`, the same on the server and the client
- `kit:accordion-item` links its trigger and its content (`aria-controls`, `aria-labelledby`)
- `aria-*` attributes of `kit:dialog` and `kit:modal` go on the dialog, the other attributes on the content

### Removed

- props `background` on all components, use `color`
- `density="none"`, use `dense` (or the size variables set to `0`)
- `--kit-textfield-*` variables, renamed `--kit-field-*`
- class `kit-tooltip__content`, the tooltip content has the class `kit-tooltip`

### Fixed

- `kit:btn` and `kit:chip`: `aria-busy`, `is="input"`, ripple with `input`, `load` snippet, icon size and centering
- `kit:chip` with `labelStyle` is bold
- `kit:alert` minimal height and props `multiline`
- `kit:avatar` label font size
- `kit:list` hover of the `filled` variant, `kit:list-item` button no longer submits a form
- `kit:aspect-ratio` stretches only its direct child media
- `kit:modal` no longer crashes outside a secure context
- `kit:textfield` focus ring, clear button without icon font, unique id linked to its message
- `kit:tooltip`, `kit:popover` and `kit:dropdown` position in a modal, during the animation and on the scroll of their parents
- props `color` no longer crashes with a value that is not a string
- focus ring on the close button of `kit:alert` and the disabled links leave the keyboard navigation

## [0.7.3] - 2026-10-22

### Added

- New global variable `--kit-outline-weight` for customize size border on outline variant component
- Add new variant `surface`, `plain`, `tonal`

### Updated

- `--kit-density-*` integrate new graduation props `dense`, `compact`, `default`, `comfortable`, `spacious`
- component `kit:card` use new structural lapikit component.
- props `interactive` use 3 possibilities `false`, `undefined` and `true`
- props `density` use 5 possibilities `dense`, `compact`, `default`, `comfortable` and `spacious`
- component `kit:card` has new css variable `--kit-card-padding`
- component `kit:card-media` radius follows the card radius and density

### Fixed

- Ripple no longer blocks `Enter` and `Space` on buttons and links
- Ripple ignores keys pressed inside a child (an input in a card)
- Ripple no longer triggers twice on touch devices
- Ripple ignores right click
- Ripple on keyboard starts from the center
- Ripple no longer triggers the parent on a nested `kit:btn` or native control

## [0.7.2] - 2026-10-16

### Updated

- Component `kit:app` has new css variable `--kit-animation-component`

## [0.7.1] - 2026-10-14

### Added

- Integrating Sass into component style development

### Updated

- Component `kit:app` has updated with Sass mixins and themes
- Component labs `kit:sheet` has updated with new props and preview new derived props
- Preprocessor Lili integrate **preview** read directives `style` and `class`

## [0.7.0] - 2026-10-08

### Added

- New export **components** and **labs/components**

### Updated

- Optimise Barrel import with dedicated export for all components and limit CSS inline import

### Fixed

- Fix error with preprocess Lili "Identifier 'XXX' has already been declared"

## [0.6.12] - 2026-09-30

### Added

- Add **contributing** and **code of conduct** for community, welcome all !

### Updated

- Ripple effect has generated only on action with interactive components **btn**, **card**, **list**, **chip** and **accordion**
- `kit:list-item` no longer renders an empty `outline` element: the `outline` variant border is drawn with CSS by `kit:list.

### Fixed

- `bun run check` failing on `vite.config.ts` (`defineConfig` now imported from `vitest/config`).

## [0.6.11] - 2026-09-24

### Fixed

- Fix duplicate event svelte screen listenner. Create event only if active component and remove event.

## [0.6.10] - 2026-09-15

### Updated

- Update vitest for patch **CVE-2026-84373, GHSA-82fw-gwwq-j7x9**

### Fixed

- `kit:avatar` fix custom variable background and color not working

## [0.6.9] - 2026-08-06

### Updated

- new CLI for install lapikit and addons directly with `npx lapikit` command

### Fixed

- CLI not working with `npx lapikit` command on new sveltekit project v2.62 and more

## [0.6.8] - 2026-07-28

### Updated

- `kit:btn` update hover effect `translate`
- `kit:chip` update hover effect `translate`

### Fixed

- `kit:icon` fix **size** value not working and default value has not set
- `kit:accordion` fix **variant text** for hover effect
- `kit:list` fix props color and background not working
- `kit:card` fix hover effect `translate`
- `kit:list` fix hover effect `translate`

## [0.6.7] - 2026-07-22

### Fixed

- `kit:appbar` fix **density** value
- `kit:chip` fix font size not working with props **size**
- fix error typescript ts(2305) for function **useAccordion**

## [0.6.6] - 2026-07-19

### Added

- create normalize variable size **font**
- create normalize variable size **density**
- add new color variable **--kit-color-transparent** for all components

### Updated

- normalize all sizing components
- update variables **space**

### Fixed

- `kit:dialog` fix override variables colors **bg**, **fg** and **spacer**
- `kit:accordion` fix error rounded if accordion have only one item
- `kit:list` fix ripple effect if item has not nav props
- `kit:avatar` fix **size** and **density** not working

## [0.6.5] - 2026-07-15

### Fixed

- `kit:modal` fix bad type on props
- `kit:appbar` fix bad type on props
- fix override variables color **bg** and **fg** not working

## [0.6.4] - 2026-07-14

### Added

- Add props (**elevation**, **size**) to `kit:accordion`
- Add props (**elevation**, **size**) to `kit:alert`
- Add props (**elevation**, **size**) to `kit:appbar`
- Add props (**elevation**, **rounded**, **color**, **background**) to `kit:avatar`
- Add props (**elevation**, **color**, **background**) to `kit:btn`
- Add props (**elevation**, **rounded**, **color**, **background**) to `kit:chip`
- Add props (**elevation**) to `kit:dialog`
- Add props (**elevation**) to `kit:dropdown`
- Add props (**elevation**) to `kit:modal`
- Add props (**elevation**, **density**) to `kit:popover`
- Add props (**elevation**) to `kit:texfield`
- Add props (**elevation**, **size**) to `kit:toolbar`

### Updated

- Update CSS theming to component `kit:accordion`
- Update CSS theming to component `kit:alert`
- Update CSS theming to component `kit:appbar`
- Update CSS theming to component `kit:aspect-ratio`
- Update CSS theming to component `kit:avatar`
- Update CSS theming to component `kit:btn`
- Update CSS theming to component `kit:card`
- Update CSS theming to component `kit:chip`
- Update CSS theming to component `kit:dialog`
- Update CSS theming to component `kit:dropdown`
- Update CSS theming to component `kit:icon`
- Update CSS theming to component `kit:modal`
- Update CSS theming to component `kit:popover`
- Update CSS theming to component `kit:separator`
- Update CSS theming to component `kit:textfield`
- Update CSS theming to component `kit:tooltip`
- Update props **position** to component `kit:dialog`
- Update props **position** to component `kit:modal`
- Remove props **location** to component `kit:toolbar`
- Update props **variant** to component `kit:toolbar`

### Fixed

- `kit:modal` warning ARIA role
- Theming variables **error** and **danger** has fixed

## [0.6.3] - 2026-07-10

### Added

- New props for component `kit:list` and `kit-list-item` (**interactive**, **denisty**, **active**)

### Updated

- Refactorisation to `kit:list` and `kit:list-item`, redefine logic and connect with new theme
- Add scale vaue for calculate padding on component `kit:card`

### Fixed

- `kit:card` scale ratio not working for padding
- `kit:list` conflict with theme light dand dark
- `kit:list` with not respect container
- `kit:list` size are bigger on `md`, you need to use `sm`...

## [0.6.2] - 2026-07-06

### Added

- New actions `createGlobalTheme` and `createTheme` on current lapikit core
- New interface `ThemeAction` for your function to set theme in `createTheme` actions
- Add new global props **elevation** for add shadow effect to component for _base_, _hover_, _active_

### Updated

- `useTheme` action is now a function to set theme with **createGlobalTheme** instance, for more flexibility and stability on theme management.
- add class and styles advanced for component `kit:app` with preprocess lili

## [0.6.1] - 2026-07-02

### Added

- New variables for all components with new preprocessor Lili
- New components **Card** with modules ( `CardTitle`, `CardContent`, `CardMedia`, `CardActions`, `CardContainer` ) with new preprocessor Lili

### Updated

- Theming with new variables settings (Preview)

## [0.6.0] - 2026-06-29

**Warning** All legacy lapikit code are deleted !

Optimized package size: 416,67kB _(0.5.9)_ to 214,3kB _(0.6.0)_ it's 48,6% lighter !

### Added

- New actions `useTheme` and `useAccordion` on current lapikit core
- Integrate stored values for **Modal**

### Updated

- All current path **lapikit/components**, **lapikit/actions**,**lapikit/preprocess**, **lapikit** are updated with current lapikit project
- All labs path are removed (**/labs/components** is saved for future components)
- All legacy path are removed **lapikit/vite**, **lapikit/styles**, **lapikit/themes**, **lapikit/stores**, **lapikit/core/colors**

### Fixed

- All legacy code are removed, for fixe conflict on load CSS and components paths
- Fix legacy path on actions

## [0.5.9] - 2026-05-30

### Fixed

- Bug fix list item size not working

## [0.5.8] - 2026-05-21

### Updated

- Integrate new system to load theme and colors on all components.

## [0.5.7] - 2026-05-09

### Added

- New type `ModelDropdownHandleProps` for snippet activator props to Dropdown components.
- New type `ModelPopoverProps` for snippet activator props to Popover components.

## [0.5.6] - 2026-04-26

### Fixed

- Fix states on Alert component
- Remove boolean tones props on component Alert

## [0.5.5] - 2026-04-22

### Added

- New type `ModelAccordionItemProps` for snippet activator props to accordion components.

### Fixed

- Conflic CSS background on component Accordion
- Rename bad import `accordionIten` to `accordion-item`
- Fix filled variant not working on Toolbar component
- Fix density component List not working
- Fix state active on List Item not working on CSS render

## [0.5.4] - 2026-04-16

### Fixed

- Fix bad crash because use of child components (list-item, aspect-ratio, etc...) import KitComponent-Item with preprocessor Lili.

## [0.5.3] - 2026-04-11

**New package [eslint-config-lapikit](https://www.npmjs.com/package/eslint-config-lapikit)** for share eslint config for lapikit and all project with lapikit, with support for svelte and typescript.

### Fixed

- Fix no export ModelDropdownProps for component Dropdown with use props in your project
- Searching for a partial solution to safely manage Svelte snippets on the user side without causing crashes

## [0.5.2] - 2026-04-06

### Updated

- Accordion has connect to root variables for color and theme
- Alert has connect to root variables for color and theme
- App has connect to root variables for color and theme
- Appbar has connect to root variables for color and theme
- Avatar has connect to root variables for color and theme
- Card has connect to root variables for color and theme
- Chip has connect to root variables for color and theme
- Dropdown has connect to root variables for color and theme
- Icon has connect to root variables for color and theme
- List has connect to root variables for color and theme
- ListItem has connect to root variables for color and theme
- Popover has connect to root variables for color and theme
- Separator has connect to root variables for color and theme
- Texfield has connect to root variables for color and theme
- Toolbar has connect to root variables for color and theme
- Tooltip has connect to root variables for color and theme

## [0.5.1] - 2026-04-04

### Updated

- Update CI npx lapikit with new preprocessor Lili
- Remove dependency on prompts package for install lapikit, use native confirm function
- Simplify code for install lapikit with new preprocessor Lili

## [0.5.0] - 2026-04-01

Lili preprocessor has stable for all components, new components and new features coming soon !

### Added

- New components is available with new preprocessor Lili
- New features for all components with new preprocessor Lili

### Updated

- Legacy components are still available but not maintained, use new components with new preprocessor Lili for more stability and new features

### Fixed

- Bugfix stability for all components with new preprocessor Lili

## [0.4.15] - 2026-03-23

### Updated

- Lili preprocessor call new components
- Labs components use specific path

### Fixed

- Bugfix fatal crash in svelte.config if call new preprocessor lili
- Bugfix undefined types on new components
- Bugfix stability if re run lili preprocessor
- Bugfix crash if use legacy imports components

## [0.4.14] - 2026-03-20

### Updated

- Refactorisation for all legacy components

### Fixed

- Bugfix fatal crash if you use legacy components

## [0.4.13] - 2026-03-19

### Added

- Add New component Dropdown with lili core v1
- Add New component Popover with lili core v1
- Add New component Tooltip with lili core v1

## [0.4.12] - 2026-03-19

### Added

- Add New component Toolbar with lili core v1
- Add New component Appbar with lili core v1
- Add New component Texfield with lili core v1

## [0.4.11] - 2026-03-18

### Added

- Add New component Modal with lili core v1
- Add New component Dialog with lili core v1

## [0.4.10] - 2026-03-18

### Added

- Add New component Alert with lili core v1
- Add New component Accordion with lili core v1

## [0.4.9] - 2026-03-15

### Added

- Add New component Card with lili core v1
- Add New component AspectRatio with lili core v1

## [0.4.8] - 2026-03-14

### Added

- Add New component Chip with lili core v1

## [0.4.7] - 2026-03-12

### Added

- Add New component Separator with lili core v1

## [0.4.6] - 2026-03-11

### Added

- Add New component Spacer with lili core v1

## [0.4.5] - 2026-03-09

### Added

- Add New component Avatar with lili core v1

## [0.4.4] - 2026-03-07

### Added

- Add `snippet` support on component Btn
- New component Icon with lili core v1
- Add support component Icon on Btn
- Add support official libs lucide-svelte, svg, img(png,jpg,etc...), Mingcute and @tabler/icons-svelte

## [0.4.3] - 2026-02-28

### Added

- New component Btn with lili core v1
- New component App with lili core v1

## [0.4.2] - 2026-02-22

### Updated

- Update npx CI lapikit with new repo link lapikit/lapikit

## [0.4.1] - 2026-02-17

### Added

- Create [Lapikit](https://github.com/lapikit/lapikit) standalone repository

### Updated

- Change link repository Changelog
- Change link repository Readme
- Change link repository Roadmap

## [0.4.0] - 2026-02-06

### Updated

- Preprocess lili as ready on alpha
- Up stability for new core lili

## [0.3.8] - 2026-02-01

### Updated

- Optmize preprocess lili with new function
- Rewrite all mapping code
- Add test for critical function in lili core

## [0.3.7] - 2026-01-25

### Added

- Add alpha new utils for support custom class with lapikit components
- Add alpha new utils for support custom styles with lapikit components

### Updated

- Update UI for @lapikit/repl component with new design system (beta)

### Fixed

- Fix critical bug on new preprocess Lapikit (lili) with dynamic import
- Support multiple components import with new preprocess Lapikit (lili)
- Optimize read with preprcoess for component call with linter

## [0.3.6] - 2026-01-16

### Updated

- Replace addons `code` new component Repl with prefix `kit:repl` ( preview )
- Update preprocess Lapikit with update @lapikit/repl package

## [0.3.5] - 2026-01-07

### Added

- Evolution to new Lapikit Preprocess with dynamic import for all components
- Support fort external components with plugins system
- Add new entry bundler for lapikit preprocess
- Integrate new component Code with prefix `lpk:code` ( preview )
- Add new path for repl features
- Create new package @lapikit/repl for lapikit repl components

## [0.3.4] - 2026-01-05

### Fixed

- Fix critical bug on new preprocess Lapikit (lili)

## [0.3.3] - 2026-01-02

### Added

- Add new path for labs features
- Lili has new preprocessor Lapikit for sveltekit
- Integrate new component Btn with prefix `lpk:btn` ( preview )
- Add new entry bundler for lapikit preprocess

### Fixed

- Fixed all conflict to vite-plugin-svelte 5.x to 6.x

## [0.3.2] - 2025-12-20

The Lapikit team wishes you a happy holiday season 🎉, It's last release for 2025. Thank's for you interest to lapikit project !

2026 will be full of new features and components for Lapikit. See you next year !

### Added

- Add new path for labs features
- Lili comming soon...

### Updated

- Update dependencies

## [0.3.1] - 2025-12-11

### Updated

- Update Lapikit structure with sveltekit library mode
- Apply normalize sveltekit config [#14240 sveltejs](https://github.com/sveltejs/kit/discussions/14240)
- Update dependencies

## [0.3.0] - 2025-12-04

Update Lapikit and Lapikit Docs with new design system and new components !

## [0.2.8] - 2025-12-04

### Fixed

- Fix bad color shadow for overlay **Modal** and **Dialog** component
- Fix **ripple** effect not heriting shape border radius on component all components used ripple effect
- Fix bad import types for _styles_ and _themes_ on Lapikit configuration

## [0.2.7] - 2025-10-18

### Fixed

- Fix bad variables for component **Separator** color
- Fix **critical crash** if _esm-env_ not working on SSR environment, remove import BROWSER from 'esm-env' ( Scroll function and App component ).

## [0.2.6] - 2025-10-01

### Added

- Update props orientation for component **Separator** for use media queries

### Fixed

- Fix component Icon colors not working with custom color
- Fix component Card bad color variables background and border

## [0.2.5] - 2025-09-21

### Added

- New store **viewport** for use breakpoint on viewport width and height

### Changed

- Update component **App** with event listerner for update viewport store
- Update component **Toolbar** to remove border-radius auto calculation

## [0.2.4] - 2025-09-18

Reduce 16% size to Lapikit package with new core (265kb to 222kb)

### Added

- New core **Lili** for Lapikit to use scoped CSS on all components
- Reduce CSS sizes with new media queries controls
- Add standardColors core
- New CI with installation more explicite and configuration
- New system theme for more customization on Lapikit

### Changed

- Update all variables roots CSS with new standard
- Update theme controller with plugin lapikit.ts or js
- Optimisation to Vite plugin

### Fixed

- Reduce bad latency for build project with lapikit
- Reduce latency and time for dev environements

## [0.2.3] - 2025-08-31

### Added

- Store **breakpoint** for use _mediaQueries_ on your application
- Store **devices** for use breakpoint on viewport

### Changed

- Update function for change _theme_ and _colorScheme_

## [0.2.2] - 2025-08-20

### Added

- New CI for install **Lapikit** with package _prompts_
- Add experimental for new core **Lapikit**
- Add **Chip** component style with new props _readonly_ ([#34](https://github.com/Nycolaide/lapikit/issues/34))

### Fix

- Fix **Modal** component if open , create bad display on container on modal
- Fix **Alert** display content not working because line-height 0 for alls grids elements
- Fix **Dialog** position responsive not working ([[#36](https://github.com/Nycolaide/lapikit/issues/36)])
- Fix **Modal** position responsive not working ([[#36](https://github.com/Nycolaide/lapikit/issues/36)])

## [0.2.1] - 2025-07-31

### Added

- Create **Texfield** component

### Fix

- Fix **Alert** component bad position content and style not working with bad className.
- Fix **Chip** component bad content alignement with prepend and append snippet.
- Fix **Chip** component on outline style background transparent...
- Fix **Button** component on outline style background transparent...

## [0.2.0] - 2025-07-26

- The Lapikit documentation is officially online at [lapikit.dev](https://lapikit.dev).

## [0.1.15] - 2025-07-22

### Changed

- Add more contraste on overlay global
- Remove default role on **Appbar** component
- Update CI install Lapikit with good futur url for lapikit website

### Fix

- Fix rest.property on **Modal** component

## [0.1.14] - 2025-06-27

### Fix

- Fix _Ripple effect_ out of the box for shape properties
- Fix bad display for **Button**, **Card**, **ListItem** and **Chip** for anchor type
- Fix bad `color-scheme` used if use specific theme

## [0.1.13] - 2025-06-24

### Changed

- Disabled all transition colors , background color for all component Lapikit, wait new design system

## [0.1.12] - 2025-06-12

### Fix

- Fix content grid for **Alert** component

## [0.1.11] - 2025-06-06

### Changed

- Update structure CSS for component **Chip**
- Add new properties CSS for component **Btn**
- Add new structure for HTML render on **Chip**
- Integrate good color system for all component
- Add color base on html CSS
- API background, color support `transparent`, `initial`, `inerith`
- Add append and prepend snippet on **ListItem**

### Fix

- Repare CSS for outline props on **Btn**
- Fix alignement for **Chip**, **Btn** component content

## [0.1.10] - 2025-06-04

### Changed

- Update variables size on component **Icon**
- Update name component **Btn** to **Button**
- Optimize CSS **Button**
- Redifine logic variables for component **Button**
- Add new effect `Ripple`

## [0.1.9] - 2025-06-01

### Changed

- Update breakpoint devices for mobile and laptop
- Update component **App** with init directly a colorScheme system
- Update store for `colorScheme` and add `colorSchemeSystem` for refer color used on device.
- Add new event listener for update `colorSchemeSystem` directly

### Fix

- Delete message on **App** component
- Fix hidden and display mobile not working correctly

## [0.1.8] - 2025-05-23

### Added

- Create **Spacer** component
- Create **Appbar** component

### Changed

- New logic for utils class devices
- Change props `image` to `src` on **Avatar** component

### Fix

- Delete duplicate card css on **Toolbar**
- Size compact **Toolbar** and **Btn** not working
- Fix size **List** on orientation `horizontal`
- Fix size ref for **Btn**
- Scroll not working on **Modal** container
- DisabledScroll not working if **Modal** is open

## [0.1.7] - 2025-05-18

### Added

- Create **Toolbar** component
- Create **Card** component
- Create **Chip** component

## [0.1.6] - 2025-05-16

### Added

- Create **Avatar** component
- Create **AspectRatio** component
- Create **Alert** component
- Create **Accordion** component

## [0.1.5] - 2025-05-14

### Added

- Create **Modal** component
- Create **Separator** component

### Changed

- Add `$bindable` ref on **Dialog** component
- Add `overlay` on **App** component global
- Create global store

### Fix

- Fix **Dialog** size not working

## [0.1.4] - 2025-05-12

### Added

- Create **Dialog** component

## [0.1.3] - 2025-05-10

### Added

- Create **Dropdown** component
- Create **Tooltip** component
- Create **Popover** component

## [0.1.2] - 2025-05-08

### Added

- Create **Icon** component

### Changed

- Change size format for **Btn**
- Add new props for load and loading state for **Btn** component

## [0.1.1] - 2025-05-07

### Added

- Create **App** component for generate and control `colorScheme` in all component lapikit
- Create **Btn** component

### Changed

- Update presets with alternavite color on base
- Add new class for theme and disable class for element generic

## [0.1.0] - 2025-05-06

### Added

- Create bin lapikit for install and configuration lapikit
- Add Roadmap for lapikit

## [0.0.4] - 2025-05-05

### Added

- Connect external api for load custom config
- Add hot reload with edit lapikit.config.js
- Optimize css
- Add interface type

### Changed

- New structural lapikit
- Refacto

## [0.0.3] - 2025-05-01

### Added

- Add devices class
- Add media queries devices

### Fixed

- Bug to generate devices class

## [0.0.2] - 2025-04-27

### Added

- Integrate theming colors and class
- Support oklch colors and structural css

## [0.0.1] - 2025-04-25

### Added

- Create plugin vite.js for lapikit
- Add parser config for lapikit
- Generate and write css with local config

## [0.0.0] - 2025-04-20

### Added

- Create [Lapikit](https://github.com/Nycolaide/lapikit)
