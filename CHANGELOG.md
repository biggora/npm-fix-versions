# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2026-05-18

### Breaking
- Default project directory is now `process.cwd()` instead of the CLI's own `__dirname`. Previously, after `npm i -g`, the tool would scan the global install directory rather than the user's current project. If you relied on the old behavior, pass the path explicitly via the programmatic API.
- Minimum supported Node.js version is now **18 LTS**.

### Fixed
- Cross-platform path handling: paths now built via `path.join()` instead of string concatenation with `/` — fixes Windows compatibility.
- `--comparator <symbol>` is now a proper string option. Previously it was a boolean flag and the default `^` was effectively ignored.
- `package.json` files are no longer cached between runs (was using `require()` for dynamic JSON files).
- Indent style of `package.json` is now preserved (was hardcoded to 4 spaces).
- Trailing newline of `package.json` is preserved.
- `writeFileSync` errors are now caught and reported with a non-zero exit code.

### Changed
- Replaced `commander` runtime dependency with the built-in `node:util.parseArgs` (Node 18+). Now `semver` is the only runtime dependency.
- Test stack migrated from `mocha` + `chai` to the built-in `node:test` + `node:assert/strict`. Zero devDependencies.
- CI migrated from Travis CI (closed) to GitHub Actions with matrix testing on Ubuntu/Windows/macOS × Node 18/20/22.

### Added
- `engines.node >= 18.0.0` in `package.json`.
- `files` whitelist in `package.json` for smaller publish tarball.
- `LICENSE`, `CHANGELOG.md`, `.editorconfig`, `.nvmrc`.

## [0.0.2] - 2016
- Initial public release.
