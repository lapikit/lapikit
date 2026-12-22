# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.0.11] - 2026-12-22

### Updated

- Peer dependency `svelte`: `^5.53.0`, aligned with `lapikit`.
- Build: SvelteKit 3 and Vite 8.

## [0.0.10] - 2026-12-05

### Updated

- Support `lapikit` 0.9 (peer dependency `^0.8.4 || ^0.9.0`)
- Remove the `@sveltejs/kit` peer dependency: the REPL works with SvelteKit 2, SvelteKit 3 or any Svelte 5 app

## [0.0.9] - 2026-11-20

### Added

- Add new package manager supported
- Add icon pnpm

## [0.0.8] - 2026-11-17

### Updated

- Update lapikit version required for 0.8.4
- Change import actions to hooks

## [0.0.7] - 2026-09-23

### Added

- Control and support function theme to `lapikit`
- Theming sync with api theme `lapikit`

### Updated

- Update process to initialize shiki
- Limit load libs shiki

### Fix

- if you create LazyRepl, initialize @lapikit/repl broke regulary

## [0.0.6] - 2026-02-17

### Updated

- Update funding link and homepage ref for lapikit/repl

## [0.0.5] - 2026-02-17

Lapikit/Repl package plugin for lapikit standalone repo

## [0.0.4] - 2026-01-25

### Updated

- Update UI

## [0.0.3] - 2026-01-16

### Added

- Add hook load shiki
- Add images languages
- UI with display code and render components
- Configure theme Shiki

### Updated

- Update integration Shiki

### Fix

- Crash for first render component
- Crash for rerender code with shiki

## [0.0.2] - 2026-01-08

### Added

- Add component repl
- First test for rerender code
- Install dependency Shiki

### Updated

- Update structural component

## [0.0.1] - 2026-01-07

### Added

- Create [@lapikit/repl](https://github.com/lapikit/lapikit-repl)
