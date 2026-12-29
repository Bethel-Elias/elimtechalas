const express = require("express");
const router = express.Router();

const installController = require("../controllers/installController");

router.get("/install", installController.install);




module.exports = router;
