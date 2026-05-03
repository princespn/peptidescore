const puppeteer = require("puppeteer");
const axios = require("axios");
const { createVendorInternal } = require("./vendorController");

const PAYLOAD_URL = process.env.PAYLOAD_URL || "http://localhost:4000";
const PAYLOAD_SECRET = process.env.PAYLOAD_SECRET;

const scrape = async (req, res) => {
  let { url } = req.query;

  if (!url) {
    return res.status(400).json({ error: "URL is required" });
  }

  if (!/^https?:\/\//i.test(url)) {
    url = `https://${url}`;
  }

  //Validation if there is an existing vendor
  const vendorDomain = new URL(url).hostname;
  try {
    const existingDomain = await axios.get(
      `${PAYLOAD_URL}/api/vendors?where[vendorDomain][equals]=${vendorDomain}&depth=2`,
      { headers: { Authorization: `users API-Key ${PAYLOAD_SECRET}` } }
    );

    if (existingDomain.data.docs.length > 0) {
      return res.json({
        success: true,
        message: "Vendor with this domain already exists",
        data: existingDomain.data.docs[0],
      });
    }

    const browser = await puppeteer.launch({
      headless: true,
      args: ["--no-sandbox", "--disable-setuid-sandbox"],
    });
    const page = await browser.newPage();
    await page.goto(url, { waitUntil: "networkidle2" });
    const screenshotBuffer = await page.screenshot({ fullPage: true });

    const title = await page.title();
    const description = await page
      .$eval('meta[name="description"]', (el) => el.content)
      .catch(() => null);

    const ogImage = await page
      .$eval('meta[property="og:image"]', (el) => el.content)
      .catch(() => null);

    await browser.close();

    const vendorPayload = {
      name: title || "Unknown Vendor",
      description: description || title || "No description",
      vendorDomain: new URL(url).hostname,
      from: new Date().toISOString().split("T")[0],
      status: "unclaimed",
      rating: 0,
      count: 0,
      avg: 0,
      min: 0,
      max: 0,
      ogImage,
      screenshot: `data:image/png;base64,${screenshotBuffer.toString(
        "base64"
      )}`,
    };

    //Verification of existing name vendor
    const normalizedName = title
      ? title.toLowerCase().trim()
      : "unknown-vendor";

    const allVendorsResponse = await axios.get(
      `${PAYLOAD_URL}/api/vendors?limit=200&depth=1`,
      { headers: { Authorization: `users API-Key ${PAYLOAD_SECRET}` } }
    );

    const nameMatch = allVendorsResponse.data.docs.find(
      (vendor) => vendor.name.toLowerCase().trim() === normalizedName
    );

    if (nameMatch) {
      return res.json({
        success: true,
        message: "Vendor with this name already exists",
        data: nameMatch,
      });
    }

    const vendorDoc = await createVendorInternal(vendorPayload);
    res.status(201).json({
      success: true,
      message: "Vendor scraped and created successfully",
      data: vendorDoc,
    });
  } catch (err) {
    console.error("Error scraping website:", err.message);
    console.error("Error scraping website:", err.message);
    res.status(500).json({
      success: false,
      message: "An error occurred while retrieving the website information. Please try again later."
    });
  }
};

module.exports = { scrape };
