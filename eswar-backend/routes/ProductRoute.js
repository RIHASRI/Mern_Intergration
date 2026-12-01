const express = require("express");
const {
  getProduct,
  postProduct,
  deleteProduct,
  updateProduct,
} = require("../controller/productController.js");

const router = express.Router();

// Supported routes
router.get("/sleepingproduct", getProduct);
router.get("/products", getProduct);
router.post("/postProduct", postProduct);
router.post("/products", postProduct);
router.delete("/deleteProduct/:id", deleteProduct);
router.delete("/products/:id", deleteProduct);
router.put("/updateProduct/:id", updateProduct);
router.put("/products/:id", updateProduct);

module.exports = router;
