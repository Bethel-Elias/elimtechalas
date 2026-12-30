const Health = require("../models/healthModel");

async function health(_req, res) {
  try {
    await Health.checkDatabaseConnection();

    return res.json({
      status: "ok",
      database: "connected",
      service: "ElimTechAlas API",
    });
  } catch (error) {
    console.error("Health check failed:", error);

    return res.status(503).json({
      status: "error",
      database: "disconnected",
      service: "ElimTechAlas API",
    });
  }
}

module.exports = {
  health,
};
