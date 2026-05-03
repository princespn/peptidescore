const axios = require("axios");

const PAYLOAD_URL = process.env.PAYLOAD_URL || "http://localhost:4000";
const PAYLOAD_SECRET = process.env.PAYLOAD_SECRET;

const getFaq = async (req, res) => {
  try {
    const response = await axios.get(
      `${PAYLOAD_URL}/api/content?where[pageType][equals]=faq&depth=2`,
      {
        headers: {
          Authorization: `users API-Key ${PAYLOAD_SECRET}`,
        },
      }
    );

    const iaDataUserPage = response.data?.docs?.[0] || null;

    if (!iaDataUserPage) {
      return res.status(404).json({
        success: false,
        message: "FAQ page not found",
      });
    }

    res.json({
      success: true,
      data: iaDataUserPage,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching FAQ page",
      error: error.message,
    });
  }
};

module.exports = {
  getFaq,
};
