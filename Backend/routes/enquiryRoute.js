const express = require("express");
const router = express.Router();

const enquiryController = require("../controllers/enquiryController");
const requireAdmin = require("../Middlewares/auth");


router.post("/", enquiryController.create);
router.get("/admin", requireAdmin, enquiryController.list);
router.patch("/admin/:id", requireAdmin, enquiryController.updateStatus);


module.exports = router;
