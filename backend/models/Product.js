const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, unique: true },
    category: { type: String, required: true, enum: ["rings", "earrings", "necklaces", "bracelets", "anklets", "men", "gifts"] },
    price: { type: Number, required: true },
    images: [String],
    description: String,
    purity: { type: String, default: "925 Sterling Silver" },
    weightGrams: Number,
    stock: { type: Number, default: 0 },
    rating: { type: Number, default: 0 },
    reviewCount: { type: Number, default: 0 },
    bestSeller: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", productSchema);
