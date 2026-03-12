const Product = require('../models/Product');

// @desc    Add a new product
// @route   POST /products
// @access  Public
const createProduct = async (req, res, next) => {
    try {
        const product = await Product.create(req.body);
        res.status(201).json(product);
    } catch (error) {
        if (error.code === 11000) {
            res.status(400);
            return next(new Error('Product Code already exists'));
        }
        res.status(400);
        next(error);
    }
};

// @desc    Get all products
// @route   GET /products
// @access  Public
const getProducts = async (req, res, next) => {
    try {
        const products = await Product.find({});
        res.status(200).json(products);
    } catch (error) {
        res.status(500);
        next(error);
    }
};

// @desc    Search product by name
// @route   GET /products/search?name=xyz
// @access  Public
const searchProductsByName = async (req, res, next) => {
    try {
        const { name } = req.query;
        if (!name) {
            res.status(400);
            return next(new Error('Search query parameter "name" is required'));
        }
        const products = await Product.find({ name: { $regex: name, $options: 'i' } });
        res.status(200).json(products);
    } catch (error) {
        res.status(500);
        next(error);
    }
};

// @desc    Filter by category
// @route   GET /products/category?cat=xyz
// @access  Public
const filterProductsByCategory = async (req, res, next) => {
    try {
        const { cat } = req.query;
        if (!cat) {
            res.status(400);
            return next(new Error('Filter query parameter "cat" is required'));
        }
        const products = await Product.find({ category: { $regex: new RegExp(`^${cat}$`, 'i') } });
        res.status(200).json(products);
    } catch (error) {
        res.status(500);
        next(error);
    }
};

// @desc    Get product by ID
// @route   GET /products/:id
// @access  Public
const getProductById = async (req, res, next) => {
    try {
        const product = await Product.findById(req.params.id);
        if (product) {
            res.status(200).json(product);
        } else {
            res.status(404);
            next(new Error('Product not found'));
        }
    } catch (error) {
        res.status(400);
        next(error);
    }
};

// @desc    Update product details
// @route   PUT /products/:id
// @access  Public
const updateProduct = async (req, res, next) => {
    try {
        const product = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );
        if (product) {
            res.status(200).json(product);
        } else {
            res.status(404);
            next(new Error('Product not found'));
        }
    } catch (error) {
        if (error.code === 11000) {
            res.status(400);
            return next(new Error('Product Code already exists'));
        }
        res.status(400);
        next(error);
    }
};

// @desc    Delete a product
// @route   DELETE /products/:id
// @access  Public
const deleteProduct = async (req, res, next) => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id);
        if (product) {
            res.status(200).json({ message: 'Product removed' });
        } else {
            res.status(404);
            next(new Error('Product not found'));
        }
    } catch (error) {
        res.status(400);
        next(error);
    }
};

module.exports = {
    createProduct,
    getProducts,
    searchProductsByName,
    filterProductsByCategory,
    getProductById,
    updateProduct,
    deleteProduct
};
