const axios = require("axios");

const PAYLOAD_URL = process.env.PAYLOAD_URL || "http://localhost:4000";
const PAYLOAD_SECRET = process.env.PAYLOAD_SECRET;

const getAbout = async (req, res) => {
  try {
    const response = await axios.get(
      `${PAYLOAD_URL}/api/content?where[pageType][equals]=about&depth=2`,
      {
        headers: {
          Authorization: `users API-Key ${PAYLOAD_SECRET}`,
        },
      }
    );

    const aboutPage = response.data?.docs?.[0] || null;

    if (!aboutPage) {
      return res.status(404).json({
        success: false,
        message: "About page not found",
      });
    }

    res.json({
      success: true,
      data: aboutPage,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching About page",
      error: error.message,
    });
  }
};

module.exports = {
  getAbout,
};
