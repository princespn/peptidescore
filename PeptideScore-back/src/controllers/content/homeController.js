const axios = require("axios");

const PAYLOAD_URL = process.env.PAYLOAD_URL || "http://localhost:4000";
const PAYLOAD_SECRET = process.env.PAYLOAD_SECRET;

const getHome = async (req, res) => {
  try {
    const response = await axios.get(
      `${PAYLOAD_URL}/api/content?where[pageType][equals]=homepage&depth=2`,
      {
        headers: {
          Authorization: `users API-Key ${PAYLOAD_SECRET}`,
        },
      }
    );

    const homePage = response.data?.docs?.[0] || null;

    if (!homePage) {
      return res.status(404).json({
        success: false,
        message: "Home page not found",
      });
    }

    res.json({
      success: true,
      data: homePage,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching Home page",
      error: error.message,
    });
  }
};

module.exports = {
  getHome,
};
