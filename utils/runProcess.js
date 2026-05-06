const { spawn } = require("child_process");

const defaultTimeoutMs = Number(process.env.CODE_RUN_TIMEOUT_MS || 5000);

const runProcess = (command, args, stdin = "", timeoutMs = defaultTimeoutMs) => {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, { windowsHide: true });
    let stdout = "";
    let stderr = "";
    let settled = false;

    const timer = setTimeout(() => {
      if (settled) {
        return;
      }
      settled = true;
      child.kill("SIGKILL");
      reject(`Process timed out after ${timeoutMs}ms`);
    }, timeoutMs);

    const finish = (handler) => {
      if (settled) {
        return;
      }
      settled = true;
      clearTimeout(timer);
      handler();
    };

    child.stdout.on("data", (data) => {
      stdout += data.toString();
    });

    child.stderr.on("data", (data) => {
      stderr += data.toString();
    });

    child.on("error", (error) => {
      finish(() => reject(error.message));
    });

    child.on("close", (code) => {
      finish(() => {
        if (code !== 0) {
          reject(stderr || `Process exited with code ${code}`);
          return;
        }
        resolve(stdout);
      });
    });

    child.stdin.end(stdin);
  });
};

module.exports = runProcess;
