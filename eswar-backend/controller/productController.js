const productModel = require("../model/Product");

exports.getProduct = async (req, res) => {
  try {
    const products = await productModel.find().sort({ createdAt: -1 });
    res.json(products);
  } catch (error) {
    console.error("Error fetching products:", error);
    res.status(500).json({ error: "Failed to fetch products" });
  }
};

exports.postProduct = async (req, res) => {
  try {
    const {
      name,
      description,
      price,
      originalPrice,
      image,
      category,
      rating,
      reviewsCount,
      inStock,
      isFeatured,
    } = req.body;

    const numPrice = Number(price) || 0;
    const numOriginal = Number(originalPrice) || (numPrice > 0 ? Math.round(numPrice * 1.25) : 0);

    const newProduct = new productModel({
      name,
      description,
      price: numPrice,
      originalPrice: numOriginal,
      image: image || "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop&q=60",
      category: category || "General",
      rating: Number(rating) || 4.8,
      reviewsCount: Number(reviewsCount) || Math.floor(Math.random() * 40 + 10),
      inStock: inStock !== undefined ? Boolean(inStock) : true,
      isFeatured: Boolean(isFeatured),
    });

    const savedProduct = await newProduct.save();
    res.status(201).json(savedProduct);
  } catch (error) {
    console.error("Error creating product:", error);
    res.status(500).json({ error: "Failed to create product" });
  }
};

exports.deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await productModel.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ error: "Product not found" });
    }
    res.status(204).json({ message: "Record Deleted Successfully" });
  } catch (error) {
    console.error("Error deleting product:", error);
    res.status(500).json({ error: "Failed to delete product" });
  }
};

exports.updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const updated = await productModel.findByIdAndUpdate(id, req.body, { new: true });
    if (!updated) {
      return res.status(404).json({ error: "Product not found" });
    }
    res.json(updated);
  } catch (error) {
    console.error("Error updating product:", error);
    res.status(500).json({ error: "Failed to update product" });
  }
};
