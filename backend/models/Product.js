const mongoose = require('mongoose');

/**
 * Product Schema
 * Represents industrial products in the catalog
 * Includes stock tracking for inventory management
 */
const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Product name is required'],
      trim: true,
      maxlength: [100, 'Product name cannot exceed 100 characters'],
    },
    description: {
      type: String,
      required: [true, 'Product description is required'],
      maxlength: [2000, 'Description cannot exceed 2000 characters'],
    },
    price: {
      type: Number,
      required: [true, 'Product price is required'],
      min: [0, 'Price cannot be negative'],
    },
    image: {
      type: String,
      default: '/uploads/default-product.png',
    },
    category: {
      type: String,
      required: [true, 'Product category is required'],
      enum: [
        'Steel & Pipes',
        'Fabrication Tools',
        'Plates & Sheets',
        'Fasteners',
        'Welding Equipment',
        'Safety Gear',
        'Other',
      ],
    },
    stock: {
      type: Number,
      required: [true, 'Stock quantity is required'],
      min: [0, 'Stock cannot be negative'],
      default: 0,
    },
    featured: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Product', productSchema);
