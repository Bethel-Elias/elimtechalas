const express = require("express");
const router = express.Router();

const authcontroller = require("../controllers/authController");
const requireAdmin = require("../Middlewares/auth");

router.post("/login", authcontroller.login);
router.get("/me", requireAdmin, authcontroller.me);




module.exports = router;