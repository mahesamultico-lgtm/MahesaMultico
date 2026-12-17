
const express = require("express");
const router = express.Router();

const cmsController = require("../controllers/cmsController");
const { authenticateToken } = require("../middleware/authMiddleware");

router.use(authenticateToken);

router.get("/:resource", cmsController.list);
router.get("/:resource/:id", cmsController.getById);
router.post("/:resource", cmsController.create);
router.put("/:resource/:id", cmsController.update);
router.patch("/:resource/:id", cmsController.update);
router.delete("/:resource/:id", cmsController.remove);

module.exports = router;
