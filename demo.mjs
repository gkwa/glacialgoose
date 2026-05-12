#!/usr/bin/env zx

$.shell = '/bin/sh'
$.quote = (s) => `'${s.replace(/'/g, "'\\''")}'`

const files = await $`ls /usr/lib/node_modules`
console.log("Installed global node modules:")
console.log(files.stdout.trim())

const nodeVersion = await $`node --version`
const pnpmVersion = await $`pnpm --version`
const zxVersion = await $`zx --version`

console.log(`node:  ${nodeVersion.stdout.trim()}`)
console.log(`pnpm:  ${pnpmVersion.stdout.trim()}`)
console.log(`zx:    ${zxVersion.stdout.trim()}`)
