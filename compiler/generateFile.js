const path = require("path");
const fs = require("fs");
const { v4: uuid } = require("uuid");
const { getCodeDir } = require("../utils/runtimePaths");

const generateFile = async (format, content) => {
    const jobId = uuid();
    const filename = `${jobId}.${format}`;
    const fileDir = getCodeDir();
    const filepath = path.join(fileDir, filename);
    await fs.writeFileSync(filepath, content);
    return filepath;
};

module.exports = generateFile;
