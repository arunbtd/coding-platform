const path = require("path");
const runProcess = require("../utils/runProcess");
const { getPlaygroundDir } = require("../utils/runtimePaths");

const executeCpp = (filepath, inputData) => {
  const jobId = path.basename(filepath).split(".")[0];
  const binaryName = process.platform === "win32" ? `${jobId}.exe` : jobId;
  const outPath = path.join(getPlaygroundDir(), binaryName);

  return runProcess("g++", [filepath, "-o", outPath])
    .then(() => runProcess(outPath, [], inputData || ""));
};

module.exports = executeCpp
