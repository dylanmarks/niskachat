const LEVELS = { error: 0, warn: 1, info: 2, debug: 3 };

let currentLevel = process.env.LOG_LEVEL || "info";

function shouldLog(level) {
  return LEVELS[level] <= LEVELS[currentLevel];
}

function log(level, args) {
  let phi = false;
  let logArgs = args;
  const last = logArgs[logArgs.length - 1];
  if (
    typeof last === "object" &&
    last !== null &&
    !Array.isArray(last) &&
    Object.prototype.hasOwnProperty.call(last, "phi")
  ) {
    phi = Boolean(last.phi);
    logArgs = logArgs.slice(0, -1);
  }
  if (phi && process.env.LOG_PHI !== "true") {
    return;
  }
  if (!shouldLog(level)) {
    return;
  }
  const method =
    level === "error"
      ? console.error
      : level === "warn"
        ? console.warn
        : level === "debug"
          ? console.debug
          : console.log;
  method(...logArgs);
}

const logger = {
  setLevel(level) {
    if (LEVELS[level] !== undefined) {
      currentLevel = level;
    }
  },
  error(...args) {
    log("error", args);
  },
  warn(...args) {
    log("warn", args);
  },
  info(...args) {
    log("info", args);
  },
  debug(...args) {
    log("debug", args);
  },
};

export default logger;
