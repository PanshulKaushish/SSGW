const { readData, writeData, generateNumericId } = require("../utils/jsonStore");

const FILE = "media.json";

// GET /api/media  - list all media (id, url, label)
exports.getMedia = (req, res) => {
  const media = readData(FILE);
  res.json(media);
};

// GET /api/media/:id  - fetch a single media item by its numeric id
exports.getMediaById = (req, res) => {
  const media = readData(FILE);
  const item = media.find((m) => m.id === Number(req.params.id));
  if (!item) return res.status(404).json({ message: "Media not found" });
  res.json(item);
};

// POST /api/media  (admin only) - upload one or more images, each gets the next numeric id
exports.uploadMedia = (req, res) => {
  const files = req.files || [];
  if (files.length === 0) {
    return res.status(400).json({ message: "No files uploaded" });
  }

  const media = readData(FILE);
  const newItems = [];

  files.forEach((file) => {
    const id = generateNumericId(media.concat(newItems));
    const item = {
      id,
      label: req.body.label || file.originalname.replace(/\.[^/.]+$/, ""),
      filename: file.filename,
      url: `/uploads/${file.filename}`,
      uploadedAt: new Date().toISOString(),
    };
    newItems.push(item);
  });

  const updated = [...media, ...newItems];
  writeData(FILE, updated);
  res.status(201).json(newItems);
};

// DELETE /api/media/:id  (admin only)
exports.deleteMedia = (req, res) => {
  const media = readData(FILE);
  const index = media.findIndex((m) => m.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ message: "Media not found" });

  media.splice(index, 1);
  writeData(FILE, media);
  res.json({ message: "Media deleted" });
};
