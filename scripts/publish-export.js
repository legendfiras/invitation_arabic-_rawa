const fs = require("fs");
const path = require("path");

const outDir = path.join(__dirname, "..", "out");
const publicDir = path.join(__dirname, "..", "public");

function copyDir(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const from = path.join(src, entry.name);
    const to = path.join(dest, entry.name);
    if (entry.isDirectory()) copyDir(from, to);
    else fs.copyFileSync(from, to);
  }
}

// This Vercel project publishes `public/`. The Next export lands in `out/`,
// so copy it across after the build. `_next` must not exist before `next build`.
copyDir(outDir, publicDir);
