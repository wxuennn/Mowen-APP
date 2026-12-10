// Builds index.html by concatenating src/* in file-name order.
//   node tools/build.js          write index.html
//   node tools/build.js --check  fail if index.html is out of date (used in CI)
const fs = require("fs"), path = require("path");
const dir = path.join(__dirname, "..", "src"), out = path.join(__dirname, "..", "index.html");
const html = fs.readdirSync(dir).filter((f) => !f.startsWith(".")).sort()
  .map((f) => fs.readFileSync(path.join(dir, f), "utf8")).join("");
if (process.argv.includes("--check")) {
  if (fs.readFileSync(out, "utf8") !== html) { console.error("index.html is out of date: run node tools/build.js"); process.exit(1); }
  console.log("index.html is up to date");
} else { fs.writeFileSync(out, html); console.log("wrote index.html (" + html.length + " chars)"); }
