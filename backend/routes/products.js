const router = require("express").Router();
const Product = require("../models/Product");
const { protect, adminOnly } = require("../middleware/auth");

// GET /api/products?category=rings&q=leaf&min=500&max=2000&sort=price_asc
router.get("/", async (req, res) => {
  const { category, q, min, max, sort, bestSeller } = req.query;
  const filter = {};
  if (category) filter.category = category;
  if (bestSeller) filter.bestSeller = true;
  if (q) filter.name = new RegExp(String(q).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
  if (min || max) filter.price = { ...(min && { $gte: +min }), ...(max && { $lte: +max }) };
  const sortMap = { price_asc: { price: 1 }, price_desc: { price: -1 }, new: { createdAt: -1 } };
  res.json(await Product.find(filter).sort(sortMap[sort] || { createdAt: -1 }));
});

router.get("/:slug", async (req, res) => {
  const product = await Product.findOne({ slug: req.params.slug });
  product ? res.json(product) : res.status(404).json({ message: "Product not found" });
});

// Admin only
router.post("/", protect, adminOnly, async (req, res) => res.status(201).json(await Product.create(req.body)));
router.put("/:id", protect, adminOnly, async (req, res) =>
  res.json(await Product.findByIdAndUpdate(req.params.id, req.body, { new: true })));
router.delete("/:id", protect, adminOnly, async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

module.exports = router;
