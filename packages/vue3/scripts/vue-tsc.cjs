#!/usr/bin/env node
const { run } = require("vue-tsc");

let tscPath;
try {
  tscPath = require.resolve("@typescript/typescript6/lib/tsc.js");
} catch {
  tscPath = undefined;
}

run(tscPath);
