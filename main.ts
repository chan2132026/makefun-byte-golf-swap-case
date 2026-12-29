import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
const input = process.env.MAKEFUN_INPUT_DIR || '/input';
const output = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const file = readdirSync(input)[0];
writeFileSync(output + '/' + file.slice(0, -2) + 'out', readFileSync(input + '/' + file, 'utf-8').replace(/[a-zA-Z]/g, letter => letter === letter.toLowerCase() ? letter.toUpperCase() : letter.toLowerCase()));
