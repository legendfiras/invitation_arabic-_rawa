const fs = require("fs");
const path = require("path");

const publicDir = path.join(__dirname, "..", "public");
const generated = [
  "_next",
  "_not-found",
  "_not-found.html",
  "_not-found.txt",
  "404.html",
  "index.html",
  "index.txt",
  "__next.__PAGE__.txt",
  "__next._full.txt",
  "__next._tree.txt",
];

for (const name of generated) {
  fs.rmSync(path.join(publicDir, name), { recursive: true, force: true });
}
