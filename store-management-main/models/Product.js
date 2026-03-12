const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Product Name is required']
    },
    productCode: {
        type: String,
        required: [true, 'Product Code is required'],
        unique: true
    },
    supplierName: {
        type: String,
        required: [true, 'Supplier Name is required']
    },
    quantityInStock: {
        type: Number,
        required: [true, 'Quantity in Stock is required'],
        min: [0, 'Quantity in Stock must be non-negative']
    },
    unitPrice: {
        type: Number,
        required: [true, 'Unit Price is required'],
        min: [0.01, 'Unit Price must be positive']
    },
    reorderLevel: {
        type: Number,
        required: [true, 'Reorder Level is required'],
        min: [1, 'Reorder Level must be greater than 0']
    },
    status: {
        type: String,
        default: 'Available'
    },
    category: {
        type: String,
        required: [true, 'Category is required']
    },
    manufactureDate: {
        type: Date
    },
    productType: {
        type: String,
        enum: ['Perishable', 'Non-Perishable']
    }
}, {
    timestamps: true
});

const Product = mongoose.model('Product', productSchema);

module.exports = Product;
