import { productRepository } from "../repositories/productRepository.js";

export const productService = {
  async getAllProducts(name, category) {
    const query = {};
    if (name) {
      query.name = new RegExp(name, "i");
    }
    if (category) {
      query.category = new RegExp(category, "i");
    }
    return await productRepository.findAll(query);
  },

  async getProductById(id) {
    return await productRepository.findById(id);
  },

  async createProduct(productData) {
    const newProduct = {
      ...productData,
      created_at: new Date(),
    };
    return await productRepository.create(newProduct);
  },

  async updateProduct(id, productData) {
    const updatedProduct = {
      ...productData,
      modified_at: new Date(),
    };
    await productRepository.update(id, updatedProduct);
  },

  async deleteProduct(id) {
    await productRepository.delete(id);
  }
};
