export const productValidation = {
  validateProduct(req, res, next) {
    const { name, price, image, description, category } = req.body;

    if (typeof name !== 'string' || name.trim() === '') {
      return res.status(400).json({ message: "Invalid name" });
    }
    
    if (typeof price !== 'number' || price <= 0) {
      return res.status(400).json({ message: "Invalid price" });
    }

    if (typeof image !== 'string' || image.trim() === '') {
      return res.status(400).json({ message: "Invalid image" });
    }

    if (typeof description !== 'string' || description.trim() === '' || description.length < 10) {
      return res.status(400).json({ message: "Invalid description (must be at least 10 characters)" });
    }

    if (typeof category !== 'string' || category.trim() === '') {
      return res.status(400).json({ message: "Invalid category" });
    }

    next();
  }
};
