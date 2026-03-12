const express = require('express');
const router = express.Router();
const {
    createProduct,
    getProducts,
    searchProductsByName,
    filterProductsByCategory,
    getProductById,
    updateProduct,
    deleteProduct
} = require('../controllers/productController');

// Routes must be ordered carefully so that /search and /category are caught before /:id
router.get('/search', searchProductsByName);
router.get('/category', filterProductsByCategory);

router.route('/')
    .get(getProducts)
    .post(createProduct);

router.route('/:id')
    .get(getProductById)
    .put(updateProduct)
    .delete(deleteProduct);

module.exports = router;
