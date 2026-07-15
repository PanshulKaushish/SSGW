const express = require("express");
const router = express.Router();
const upload = require("../middleware/upload.middleware");
const requireAuth = require("../middleware/auth.middleware");
const {
  getProducts,
  getProductBySlug,
  createProduct,
  updateProduct,
  deleteProduct,
} = require("../controllers/product.controller");

// Public
router.get("/", getProducts);
router.get("/:slug", getProductBySlug);

// Admin only - requires a valid JWT
router.post("/", requireAuth, upload.array("images", 6), createProduct);
router.put("/:id", requireAuth, upload.array("images", 6), updateProduct);
router.delete("/:id", requireAuth, deleteProduct);

module.exports = router;
