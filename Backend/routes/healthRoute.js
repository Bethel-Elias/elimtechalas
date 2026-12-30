const express = require("express");
const router = express.Router();

const healthController = require("../controllers/healthController");  
const asyncHandler = require("../utils/asyncHandler");  

router.get("/health", asyncHandler(healthController.health));

module.exports = router;