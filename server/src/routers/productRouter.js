const express = require("express");
const {
  createProduct,
  deleteProduct,
  getProducts,
  getProduct,
  updateProduct,
} = require("../controllers/productController");
const { productUpload } = require("../middlewares/uploadFile");

const productRouter = express.Router();

productRouter.post("/product", productUpload.single("image"), createProduct);
productRouter.delete("/product/:slug", deleteProduct);
productRouter.get("/products", getProducts);
productRouter.get("/product/:slug", getProduct);
productRouter.put(
  "/product/:slug",
  productUpload.single("image"),
  updateProduct
);

module.exports = productRouter;
