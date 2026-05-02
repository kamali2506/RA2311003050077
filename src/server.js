require("dotenv").config();

const app = require("./app");
const { getToken } = require("../logging_middleware/auth");

const PORT = process.env.PORT || 3000;

(async () => {
  try {
    await getToken();   

    console.log(" Token fetched successfully");

    app.listen(PORT, () => {
      console.log(` Server running on port ${PORT}`);
    });

  } catch (err) {
    console.error(" Error while starting server:", err.message);
  }
})();