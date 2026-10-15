#!/usr/bin/env node
const Module = require("node:module");

const orig = Module._load;
Module._load = function (req, parent, isMain) {
  if (req === "typescript") {
    try {
      const ts = orig("@typescript/typescript6", parent, isMain);
      if (!ts.default) {
        ts.default = ts;
      }
      return ts;
    } catch {
      // fallback
    }
  }
  return orig(req, parent, isMain);
};

require("svelte-check/bin/svelte-check");
