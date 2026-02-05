import { productService } from "../services/productService.js";

export const productController = {
  async getAllProducts(req, res) {
    try {
      const name = req.query.keywords;
      const category = req.query.category;
      
      const allProducts = await productService.getAllProducts(name, category);
      return res.json({ data: allProducts });
    } catch (error) {
      return res.json({ message: `${error}` });
    }
  },

  async getProductById(req, res) {
    try {
      const id = req.params.id;
      const product = await productService.getProductById(id);
      return res.json({ data: product });
    } catch (error) {
      return res.json({ message: `${error}` });
    }
  },

  async createProduct(req, res) {
    try {
      // DTO: Input specific fields only
      const { name, price, image, description, category } = req.body;
      const productData = { name, price, image, description, category };

      const newProductResult = await productService.createProduct(productData);
      
      return res.json({
        message: `Product Id ${newProductResult.insertedId} has been created successfully`,
      });
    } catch (error) {
      return res.json({ message: `${error}` });
    }
  },

  async updateProduct(req, res) {
    try {
      const id = req.params.id;
      // DTO: Input specific fields only
      const { name, price, image, description, category } = req.body;
      const productData = { name, price, image, description, category };

      await productService.updateProduct(id, productData);
      
      return res.json({
        message: `Movie record ${id} has been updated successfully`,
      });
    } catch (error) {
      return res.json({ message: `${error}` });
    }
  },

  async deleteProduct(req, res) {
    try {
      const id = req.params.id;
      await productService.deleteProduct(id);
      
      return res.json({
        message: `Movie record ${id} has been deleted successfully`,
      });
    } catch (error) {
      return res.json({ message: `${error}` });
    }
  }
};
