const axios = require("axios");

const PAYLOAD_URL = process.env.PAYLOAD_URL || "http://localhost:4000";
const PAYLOAD_SECRET = process.env.PAYLOAD_SECRET;

const getIaDataUSer = async (req, res) => {
  try {
    const response = await axios.get(
      `${PAYLOAD_URL}/api/content?where[pageType][equals]=ai-and-data-use&depth=2`,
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
        message: "IA Data User page not found",
      });
    }

    res.json({
      success: true,
      data: iaDataUserPage,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching IA Data User page",
      error: error.message,
    });
  }
};

module.exports = {
  getIaDataUSer,
};
