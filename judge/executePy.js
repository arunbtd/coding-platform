const fs = require("fs");
const runProcess = require("../utils/runProcess");

const executePy = (filepath, inputPath) => {
  const inputData = fs.readFileSync(inputPath, "utf8");
  const pythonCommand = process.platform === "win32" ? "python" : "python3";
  return runProcess(pythonCommand, [filepath], inputData);
};

module.exports = executePy
