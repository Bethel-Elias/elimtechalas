const express = require("express");
const router = express.Router();

const installRouter = require("./installRoute");
const authRouter = require("./authRoute");
const enquiryRouter = require("./enquiryRoute");
const healthRouter = require("./healthRoute");
const projectRouter = require("./projectRoute");


router.use(installRouter);
router.use(authRouter);
router.use(enquiryRouter);
router.use(healthRouter);
router.use(projectRouter);




module.exports = router;