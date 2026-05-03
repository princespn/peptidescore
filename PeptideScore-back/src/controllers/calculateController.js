// /controllers/calculate.controller.js
 const calculateDose = (req, res) => {
  try {
    const { syringeMl, peptideMg, waterMl, doseMg } = req.body;

    console.log("Received data:", { syringeMl, peptideMg, waterMl, doseMg });

    const concentrationMgPerMl = peptideMg / waterMl;
    const doseVolumeMl = doseMg / concentrationMgPerMl;
    const syringeUnits = doseVolumeMl * 100;
    const maxUnits = syringeMl * 100;
    const fillPercentage = (syringeUnits / maxUnits) * 100;

    let warning = "";
    if (fillPercentage > 100) {
      warning =
        "Syringe volume is not sufficient for specified dosage. Please use a larger syringe or reduce the dose.";
    } else if (fillPercentage > 90) {
      warning =
        "Warning: The dose is very close to the syringe capacity. Consider using a larger syringe.";
    }

    return res.status(200).json({
      success: true,
      doseMg: parseFloat(doseMg.toFixed(2)),
      syringeUnits: parseFloat(syringeUnits.toFixed(1)),
      fillPercentage: parseFloat(fillPercentage.toFixed(1)),
      warning: warning || null,
      message: warning
        ? "Calculation completed with warnings"
        : "Calculation successful",
    });
  } catch (error) {
    console.error("Calculation error:", error);
    return res.status(500).json({
      success: false,
      error: "Internal server error",
    });
  }
};

module.exports = { calculateDose };