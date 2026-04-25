const mongoose = require('mongoose');

const itemSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Item name is required'],
      trim: true
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      trim: true
    },
    price: {
      type: Number,
      required: [true, 'Price is required'],
      min: [0, 'Price cannot be negative']
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true
    },
    discountPercentage: {
      type: Number,
      required: [true, 'Discount percentage is required'],
      min :[0, 'Discount cannot be negative'],
      max :[100, 'Discount cannot be more than 100'],
    }

    // LAB TEST TASK:
    // Add your new field here:
    // discountPercentage: { type: Number, required: true, min: 0, max: 100 }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Item', itemSchema);
