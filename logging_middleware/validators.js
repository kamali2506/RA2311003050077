const {
  VALID_STACKS,
  VALID_LEVELS,
  VALID_BACKEND_PACKAGES
} = require("./constants");

const validateLog = (stack, level, pkg) => {
  if (!VALID_STACKS.includes(stack)) throw new Error("Invalid stack");
  if (!VALID_LEVELS.includes(level)) throw new Error("Invalid level");
  if (!VALID_BACKEND_PACKAGES.includes(pkg)) throw new Error("Invalid package");
};

module.exports = validateLog;