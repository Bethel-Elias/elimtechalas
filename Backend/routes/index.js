const express = require("express");
const router = express.Router();

const installRouter = require("./installRoute");
const authRouter = require("./authRoute");
const enquiryRouter = require("./enquiryRoute");


router.use(installRouter);
router.use(authRouter);
router.use(enquiryRouter);




module.exports = router;