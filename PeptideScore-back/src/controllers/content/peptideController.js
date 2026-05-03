const axios = require("axios");

const PAYLOAD_URL = process.env.PAYLOAD_URL || "http://localhost:4000";
const PAYLOAD_SECRET = process.env.PAYLOAD_SECRET;

const getPeptide = async (req, res) => {
  try {
    const response = await axios.get(
      `${PAYLOAD_URL}/api/content?where[pageType][equals]=what-is-peptide&depth=2`,
      {
        headers: {
          Authorization: `users API-Key ${PAYLOAD_SECRET}`,
        },
      }
    );

    const peptidePage = response.data?.docs?.[0] || null;

    if (!peptidePage) {
      return res.status(404).json({
        success: false,
        message: "Peptide page not found",
      });
    }

    res.json({
      success: true,
      data: peptidePage,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching Peptide page",
      error: error.message,
    });
  }
};

module.exports = {
  getPeptide,
};
