const express = require("express");
const router = express.Router();
const upload = require("../middleware/upload.middleware");
const requireAuth = require("../middleware/auth.middleware");
const {
  getCategories,
  getCategoryBySlug,
  createCategory,
  updateCategory,
  deleteCategory,
} = require("../controllers/category.controller");

// Public
router.get("/", getCategories);
router.get("/:slug", getCategoryBySlug);

// Admin only - requires a valid JWT
router.post("/", requireAuth, upload.single("image"), createCategory);
router.put("/:id", requireAuth, upload.single("image"), updateCategory);
router.delete("/:id", requireAuth, deleteCategory);

module.exports = router;
