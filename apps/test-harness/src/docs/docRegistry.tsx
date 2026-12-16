import { group1Docs } from "./registry/group1";
import { group2Docs } from "./registry/group2";
import { group3Docs } from "./registry/group3";
import { group4Docs } from "./registry/group4";
import { group5Docs } from "./registry/group5";
import { group6Docs } from "./registry/group6";
import { group7Docs } from "./registry/group7";
import type { ComponentDoc } from "./docTypes";

/** Complete registry of all 48 Rivet Kit component documentation entries. */
export const componentDocs: ComponentDoc[] = [
  ...group1Docs,
  ...group2Docs,
  ...group3Docs,
  ...group4Docs,
  ...group5Docs,
  ...group6Docs,
  ...group7Docs,
];
