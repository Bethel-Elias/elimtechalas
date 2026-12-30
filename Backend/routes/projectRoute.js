const express = require("express");
const router = express.Router();

const projectcontroller = require("../controllers/projectController");
const requireAdmin = require("../Middlewares/auth");

router.get("/", projectcontroller.listPublic);
router.get("/admin", requireAdmin, projectcontroller.listAdmin);
router.post("/admin", requireAdmin, projectcontroller.create);
router.put("/admin/:id", requireAdmin, projectcontroller.update);
router.delete("/admin/:id", requireAdmin, projectcontroller.remove);


module.exports = router;