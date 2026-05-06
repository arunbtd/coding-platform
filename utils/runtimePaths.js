const fs = require("fs");
const os = require("os");
const path = require("path");

const projectRoot = path.join(__dirname, "..");
const runtimeRoot = process.env.VERCEL
  ? path.join(os.tmpdir(), "code-geass")
  : projectRoot;

const ensureRuntimeDir = (name) => {
  const dir = path.join(runtimeRoot, name);
  fs.mkdirSync(dir, { recursive: true });
  return dir;
};

module.exports = {
  getCodeDir: () => ensureRuntimeDir("codes"),
  getPlaygroundDir: () => ensureRuntimeDir("playground"),
};
