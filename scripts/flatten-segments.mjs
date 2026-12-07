/**
 * Next 16's static export writes segment-prefetch payloads as nested files
 * (`__next.squad/$d$slug/__PAGE__.txt`) while the client router requests the
 * flattened name (`__next.squad.$d$slug.__PAGE__.txt`). On a plain static host
 * those prefetches 404, so we write a flattened copy next to each one.
 * Safe to delete once Next ships a fix upstream.
 */
import { copyFileSync, existsSync, readdirSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";

const OUT = "out";
let count = 0;

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (!statSync(full).isDirectory()) continue;
    if (name.startsWith("__next.")) flatten(dir, full);
    else walk(full);
  }
}

function flatten(parent, segDir) {
  for (const name of readdirSync(segDir)) {
    const full = join(segDir, name);
    if (statSync(full).isDirectory()) flatten(parent, full);
    else {
      const flat = join(parent, relative(parent, full).split(sep).join("."));
      if (!existsSync(flat)) {
        copyFileSync(full, flat);
        count++;
      }
    }
  }
}

if (existsSync(OUT)) {
  walk(OUT);
  console.log(`flatten-segments: wrote ${count} prefetch file(s)`);
}
