const Count = require('../models/Count.js');
const getCounts = async (req, res) => {
    try {
        const vendorCount = await Count.findOne({ type: "vendor" });
        const productCount = await Count.findOne({ type: 'product' });
        const sampleCount = await Count.findOne({ type: 'sample' });

        console.log("Counts fetched:", {
            vendors: vendorCount?.count || 0,
            products: productCount?.count || 0,
            samples: sampleCount?.count || 0,
        });
        res.json({
            success: true,
            data: {
                vendors: vendorCount?.count || 0,
                products: productCount?.count || 0,
                samples: sampleCount?.count || 0,
            },
        });
    } catch (error) {
        console.error(
            "Error fetching counts:",
            error.response?.data || error.message
        );

        res.status(500).json({
            success: false,
            message: "Error updating vendor description",
            error: error.response?.data || error.message,
        });
    }
};

module.exports = {
    getCounts
};