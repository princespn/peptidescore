const axios = require("axios");

const PAYLOAD_URL = process.env.PAYLOAD_URL || "http://localhost:4000";
const PAYLOAD_SECRET = process.env.PAYLOAD_SECRET;

const getFeatures = async (req, res) => {
  try {
    const response = await axios.get(
      `${PAYLOAD_URL}/api/content?where[pageType][equals]=features&depth=2`,
      {
        headers: {
          Authorization: `users API-Key ${PAYLOAD_SECRET}`,
        },
      }
    );

    const featuresPage = response.data?.docs?.[0] || null;

    if (!featuresPage) {
      return res.status(404).json({
        success: false,
        message: "Features page not found",
      });
    }

    res.json({
      success: true,
      data: featuresPage,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching Features page",
      error: error.message,
    });
  }
};

module.exports = {
  getFeatures,
};
