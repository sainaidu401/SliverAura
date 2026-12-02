require("dotenv").config();
const mongoose = require("mongoose");
const Product = require("./models/Product");

const data = [
  { name: "Silver Leaf Ring", slug: "silver-leaf-ring", category: "rings", price: 1199, stock: 25, rating: 4.5, reviewCount: 286, bestSeller: true, images: ["/images/leaf-ring.jpg"] },
  { name: "Butterfly Pendant", slug: "butterfly-pendant", category: "necklaces", price: 1499, stock: 18, rating: 4.5, reviewCount: 421, bestSeller: true, images: ["/images/butterfly.jpg"] },
  { name: "Classic Silver Hoops", slug: "classic-silver-hoops", category: "earrings", price: 999, stock: 40, rating: 4.5, reviewCount: 318, bestSeller: true, images: ["/images/hoops.jpg"] },
  { name: "Twisted Silver Bracelet", slug: "twisted-silver-bracelet", category: "bracelets", price: 1799, stock: 12, rating: 4, reviewCount: 204, bestSeller: true, images: ["/images/bracelet.jpg"] },
];

(async () => {
  await mongoose.connect(process.env.MONGO_URI);
  await Product.deleteMany();
  await Product.insertMany(data);
  console.log("Seeded", data.length, "products");
  process.exit();
})();
