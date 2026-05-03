const nodemailer = require("nodemailer");
const axios = require("axios");

const PAYLOAD_URL = process.env.PAYLOAD_URL || "http://localhost:3000";
const PAYLOAD_SECRET = process.env.PAYLOAD_SECRET;

exports.emailController = async (req, res) => {
  try {
    const { email, products } = req.body;

    if (!email || !Array.isArray(products) || products.length === 0) {
      return res.status(400).json({ error: "Email and products are required" });
    }

    let savedTest = null;
    try {
      const payloadResponse = await axios.post(
        `${PAYLOAD_URL}/api/free-tests`,
        {
          email,
          products,
          status: "pending",
        },
        {
          headers: {
            Authorization: `users API-Key ${PAYLOAD_SECRET}`,
            "Content-Type": "application/json",
          },
        }
      );
      savedTest = payloadResponse.data;
      console.log("Test saved to Payload CMS:", savedTest.doc.id);
    } catch (payloadError) {
      console.error(
        "Error saving to Payload CMS:",
        payloadError.response?.data || payloadError.message
      );
    }

    const productDetailsHtml = products
      .map(
        (p) => `
        <li>
          ${p.vendor} - ${p.product} (${p.quantity}) - ${p.formFactor}
          ${
            p.batchIdentifier && p.batchIdentifier !== "No Batch Identifier"
              ? `- Batch: ${p.batchIdentifier}`
              : ""
          }
        </li>
      `
      )
      .join("");

    const html = `
      <div style="font-family: Arial, sans-serif; line-height:1.5; max-width:600px; margin:0 auto; padding:20px;">
        <h2 style="color:#007bff;">Free Test Sample Confirmation</h2>
        <p>Thank you for submitting a test request to Peptide score.</p>

        <div style="background:#f9f9f9; border-radius:6px; padding:15px; margin:20px 0;">
          <strong>Request Details:</strong>
          <ul>
            ${productDetailsHtml}
          </ul>
        </div>

        <p>Our team will review your request and get back to you as soon as possible. We appreciate your commitment to product safety and quality verification.</p>

        <div style="background:#e9f4ff; border-radius:6px; padding:15px; margin-top:20px;">
          <strong style="color:#007bff;">Next Steps:</strong>
          <ul>
            <li>We'll review your request as quickly as possible (we expect to get back to you within 2-3 business days but it sometimes takes a little longer, please bear with us!)</li>
            <li>You'll receive further instructions to ship the sample</li>
            <li>Testing can take up to 3 weeks once we've received your sample</li>
          </ul>
        </div>
        
        ${
          savedTest
            ? `<p style="font-size:12px; color:#666;">Reference ID: ${savedTest.doc.id}</p>`
            : ""
        }
      </div>
    `;

    const adminHtml = `
      <div style="font-family: Arial, sans-serif; line-height:1.5; max-width:600px; margin:0 auto; padding:20px;">
        <h2 style="color:#007bff;">Free Test Sample Confirmation</h2>
        <p>${email} submit a test request</p>

        <div style="background:#f9f9f9; border-radius:6px; padding:15px; margin:20px 0;">
          <strong>Request Details:</strong>
          <ul>
            ${productDetailsHtml}
          </ul>
        </div>
      </div>
    `;
    const transporter = nodemailer.createTransport({
      host: "mail.smtp2go.com",
      port: 2525,
      secure: false,
      auth: {
        user: "peptidescore.com",
        pass: "alpha731!",
      },
    });

    await transporter.sendMail({
      from: '"PeptideScore Contact System" <no-reply@peptidescore.com>',
      to: "admin@peptidescore.com",
      subject: `New Test Request - ${email}`,
      html: adminHtml,
    });

    await transporter.sendMail({
      from: '"PeptideScore Team" <admin@peptidescore.com>',
      to: email,
      subject: "Test Request Confirmation",
      html: html,
    });
    res.json({
      success: true,
      message: "Email sent successfully",
      testId: savedTest?.doc?.id,
    });
  } catch (error) {

    res.status(500).json({
      error: "Failed to process request",
      details: error.message,
    });
  }
};
