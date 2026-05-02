const axios = require("axios");
const validateLog = require("./validators");
const { getAccessToken } = require("./auth");

const Log = async (stack, level, pkg, message) => {
  try {
    validateLog(stack, level, pkg);

    await axios.post(
      "http://20.207.122.201/evaluation-service/logs",
      {
        stack,
        level,
        package: pkg,
        message
      },
      {
        headers: {
          Authorization: `Bearer ${getAccessToken()}`
        }
      }
    );
  } catch (err) {
    console.error("Log error:", err.message);
  }
};

module.exports = Log;