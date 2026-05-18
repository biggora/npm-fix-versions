'use strict';

const { describe, before, after, it } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { scan } = require('../npm-fix-versions');

const testDir = path.join(__dirname, 'tmp');
const pkgPath = path.join(testDir, 'package.json');

function readPackageJSON() {
    return JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
}

function resetPackageJSON() {
    const pkg = readPackageJSON();
    for (const section of ['dependencies', 'devDependencies', 'optionalDependencies']) {
        if (pkg[section]) {
            for (const dep of Object.keys(pkg[section])) {
                pkg[section][dep] = '*';
            }
        }
    }
    fs.writeFileSync(pkgPath, JSON.stringify(pkg, null, 4));
}

describe('NPM Fix Versions:', function () {

    before(function () {
        resetPackageJSON();
    });

    after(function () {
        resetPackageJSON();
    });

    it('before all versions should be asterix', function () {
        const pkg = readPackageJSON();
        assert.equal(pkg.dependencies.a, '*');
        assert.equal(pkg.dependencies.b, '*');
        assert.equal(pkg.devDependencies.c, '*');
    });

    it('after all versions should be changed', function () {
        scan(testDir, {
            comparator: '^',
            production: true,
            dev: true,
            optional: true,
        });
        const pkg = readPackageJSON();
        assert.equal(pkg.dependencies.a, '^0.0.20');
        assert.equal(pkg.dependencies.b, '^0.0.10');
        assert.equal(pkg.devDependencies.c, '^1.0.0');
    });

});
