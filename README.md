# npm-fix-versions

[![CI](https://img.shields.io/github/actions/workflow/status/biggora/npm-fix-versions/ci.yml?branch=master&label=CI)](https://github.com/biggora/npm-fix-versions/actions/workflows/ci.yml)
[![npm version](https://img.shields.io/npm/v/npm-fix-versions.svg)](https://www.npmjs.com/package/npm-fix-versions)
[![Node](https://img.shields.io/node/v/npm-fix-versions.svg)](https://nodejs.org/)
[![License](https://img.shields.io/npm/l/npm-fix-versions.svg)](LICENSE)

Scans your project's `node_modules/` directory and pins each dependency in `package.json` to the version actually installed.

## Requirements

- Node.js >= 18

## Installation

```bash
npm install -g npm-fix-versions
```

## Usage

```
Usage: npm-fix-versions [options]

Options:
  -h, --help                output usage information
  -V, --version             output the version number
  -c, --comparator <symbol> set comparator (default: ^)
  -p, --production          process production dependencies
  -d, --dev                 process dev dependencies
  -o, --optional            process optional dependencies
```

## Quick start

```bash
cd /path/to/your/project
npm-fix-versions -p -d -c ^
```

## Example

Before:

```json
{
    "dependencies": {
        "semver": "*",
        "commander": "latest"
    },
    "devDependencies": {
        "mocha": "*",
        "chai": "*"
    }
}
```

After:

```json
{
    "dependencies": {
        "semver": "^7.6.0",
        "commander": "^14.0.3"
    },
    "devDependencies": {
        "mocha": "^11.7.5",
        "chai": "^5.1.2"
    }
}
```

## Programmatic API

```js
const { scan } = require('npm-fix-versions');

scan('/path/to/project', { production: true, dev: true, comparator: '^' });
```

## License

[ISC](LICENSE) (c) 2016-2026 Aleksej Gordejev
