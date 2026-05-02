const axios = require("axios");

let accessToken = "";

const getToken = async () => {
  try {
    const res = await axios.post(
      "http://20.207.122.201/evaluation-service/auth",
      {
        email: process.env.EMAIL,
        name: process.env.NAME,
        rollNo: process.env.ROLLNO,
        accessCode: process.env.ACCESS_CODE,
        clientID: process.env.CLIENT_ID,
        clientSecret: process.env.CLIENT_SECRET
      }
    );

    accessToken = res.data.access_token;
    console.log("✅ Token generated");

  } catch (err) {
    console.error("❌ Auth error:", err.response?.data || err.message);
  }
};

const getAccessToken = () => accessToken;

// ⭐ THIS IS THE MOST IMPORTANT LINE
module.exports = { getToken, getAccessToken };