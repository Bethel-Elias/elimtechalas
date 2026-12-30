const express = require("express");
const router = express.Router();

const installRouter = require("./installRoute");
const authRouter = require("./authRoute");


router.use(installRouter);
router.use(authRouter);




module.exports = router;