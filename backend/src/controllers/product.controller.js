const { readData, writeData, generateId } = require("../utils/jsonStore");
const slugify = require("slugify");

const FILE = "products.json";
const CATEGORIES_FILE = "categories.json";

// GET /api/products?category=biology&search=beaker&featured=true
exports.getProducts = (req, res) => {
  const { category, search, featured } = req.query;
  let products = readData(FILE);

  if (category) {
    products = products.filter((p) => p.categorySlug === category);
  }
  if (search) {
    const q = search.toLowerCase();
    products = products.filter((p) => p.name.toLowerCase().includes(q));
  }
  if (featured) {
    products = products.filter((p) => p.featured === (featured === "true"));
  }

  res.json(products);
};

// GET /api/products/:slug
exports.getProductBySlug = (req, res) => {
  const products = readData(FILE);
  const product = products.find((p) => p.slug === req.params.slug);
  if (!product) return res.status(404).json({ message: "Product not found" });
  res.json(product);
};

// POST /api/products
exports.createProduct = (req, res) => {
  const { name, categorySlug, description, unit, minOrderQty, inStock, featured } = req.body;
  const products = readData(FILE);

  let specifications = [];
  if (req.body.specifications) {
    try {
      specifications = JSON.parse(req.body.specifications);
    } catch {
      specifications = [];
    }
  }

  const images = (req.files || []).map((f) => `/uploads/${f.filename}`);

  const product = {
    id: generateId(),
    name,
    slug: slugify(name, { lower: true }),
    categorySlug: categorySlug || "",
    description: description || "",
    unit: unit || "",
    minOrderQty: minOrderQty ? Number(minOrderQty) : 1,
    inStock: inStock !== "false",
    featured: featured === "true",
    specifications,
    images,
    createdAt: new Date().toISOString(),
  };

  products.unshift(product);
  writeData(FILE, products);
  res.status(201).json(product);
};

// PUT /api/products/:id
exports.updateProduct = (req, res) => {
  const products = readData(FILE);
  const index = products.findIndex((p) => p.id === req.params.id);
  if (index === -1) return res.status(404).json({ message: "Product not found" });

  const updates = { ...req.body };
  if (req.body.name) updates.slug = slugify(req.body.name, { lower: true });
  if (req.body.specifications) {
    try {
      updates.specifications = JSON.parse(req.body.specifications);
    } catch {
      delete updates.specifications;
    }
  }
  if (req.files && req.files.length > 0) {
    updates.images = req.files.map((f) => `/uploads/${f.filename}`);
  }

  products[index] = { ...products[index], ...updates };
  writeData(FILE, products);
  res.json(products[index]);
};

// DELETE /api/products/:id
exports.deleteProduct = (req, res) => {
  const products = readData(FILE);
  const index = products.findIndex((p) => p.id === req.params.id);
  if (index === -1) return res.status(404).json({ message: "Product not found" });

  products.splice(index, 1);
  writeData(FILE, products);
  res.json({ message: "Product deleted" });
};
