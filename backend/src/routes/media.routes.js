const express = require("express");
const router = express.Router();
const upload = require("../middleware/upload.middleware");
const requireAuth = require("../middleware/auth.middleware");
const { getMedia, getMediaById, uploadMedia, deleteMedia } = require("../controllers/media.controller");

// Public - the website fetches media through these to display images
router.get("/", getMedia);
router.get("/:id", getMediaById);

// Admin only - requires a valid JWT
router.post("/", requireAuth, upload.array("files", 20), uploadMedia);
router.delete("/:id", requireAuth, deleteMedia);

module.exports = router;
