
const express = require("express");
const router = express.Router();

const cmsController = require("../controllers/cmsController");

// Konten publik
router.get("/:resource", cmsController.publicList);

// Formulir kontak publik
router.post("/inquiries", cmsController.createPublicInquiry);

module.exports = router;
