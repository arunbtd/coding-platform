const runProcess = require("../utils/runProcess");

const executePy = (filepath, inputData) => {
  const pythonCommand = process.platform === "win32" ? "python" : "python3";
  return runProcess(pythonCommand, [filepath], inputData || "");
};

module.exports = executePy
