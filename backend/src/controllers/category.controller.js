const { readData, writeData, generateId } = require("../utils/jsonStore");
const slugify = require("slugify");

const FILE = "categories.json";

// GET /api/categories
exports.getCategories = (req, res) => {
  const categories = readData(FILE);
  res.json(categories);
};

// GET /api/categories/:slug
exports.getCategoryBySlug = (req, res) => {
  const categories = readData(FILE);
  const category = categories.find((c) => c.slug === req.params.slug);
  if (!category) return res.status(404).json({ message: "Category not found" });
  res.json(category);
};

// POST /api/categories
exports.createCategory = (req, res) => {
  const { name, description } = req.body;
  const categories = readData(FILE);

  const category = {
    id: generateId(),
    name,
    slug: slugify(name, { lower: true }),
    description: description || "",
    image: req.file ? `/uploads/${req.file.filename}` : "",
    createdAt: new Date().toISOString(),
  };

  categories.unshift(category);
  writeData(FILE, categories);
  res.status(201).json(category);
};

// PUT /api/categories/:id
exports.updateCategory = (req, res) => {
  const categories = readData(FILE);
  const index = categories.findIndex((c) => c.id === req.params.id);
  if (index === -1) return res.status(404).json({ message: "Category not found" });

  const updates = { ...req.body };
  if (req.body.name) updates.slug = slugify(req.body.name, { lower: true });
  if (req.file) updates.image = `/uploads/${req.file.filename}`;

  categories[index] = { ...categories[index], ...updates };
  writeData(FILE, categories);
  res.json(categories[index]);
};

// DELETE /api/categories/:id
exports.deleteCategory = (req, res) => {
  const categories = readData(FILE);
  const index = categories.findIndex((c) => c.id === req.params.id);
  if (index === -1) return res.status(404).json({ message: "Category not found" });

  categories.splice(index, 1);
  writeData(FILE, categories);
  res.json({ message: "Category deleted" });
};
