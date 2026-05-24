const fs = require("fs");
const path = require("path");

const src = path.join(__dirname, "public");
const dest = path.join(__dirname, "dist");

fs.rmSync(dest, { recursive: true, force: true });
fs.mkdirSync(dest, { recursive: true });

function copyRecursive(from, to) {
  const stat = fs.statSync(from);
  if (stat.isDirectory()) {
    fs.mkdirSync(to, { recursive: true });
    for (const item of fs.readdirSync(from)) {
      copyRecursive(path.join(from, item), path.join(to, item));
    }
  } else {
    fs.copyFileSync(from, to);
  }
}

copyRecursive(src, dest);
console.log("Static build complete: copied public/ to dist/");
