import { Router } from "express";
import { productController } from "../controllers/productController.js";
import { productValidation } from "../middlewares/productValidation.js";

const productRouter = Router();

productRouter.get("/", productController.getAllProducts);
productRouter.get("/:id", productController.getProductById);
productRouter.post("/", productValidation.validateProduct, productController.createProduct);
productRouter.put("/:id", productValidation.validateProduct, productController.updateProduct);
productRouter.delete("/:id", productController.deleteProduct);

export default productRouter;
