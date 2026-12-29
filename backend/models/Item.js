const mongoose = require('mongoose');

const REPORT_TYPES = ['Lost', 'Found'];
const CATEGORIES = [
  'Electronics',
  'ID Card',
  'Books',
  'Bags',
  'Accessories',
  'Other',
];
const STATUS_VALUES = ['Open', 'Claimed', 'Returned'];

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const itemSchema = new mongoose.Schema(
  {
    itemName: {
      type: String,
      required: [true, 'Item name is required'],
      trim: true,
      maxlength: [120, 'Item name cannot exceed 120 characters'],
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true,
      maxlength: [1000, 'Description cannot exceed 1000 characters'],
    },
    reportType: {
      type: String,
      required: [true, 'Report type is required'],
      enum: {
        values: REPORT_TYPES,
        message: 'Report type must be either Lost or Found',
      },
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: {
        values: CATEGORIES,
        message: `Category must be one of: ${CATEGORIES.join(', ')}`,
      },
    },
    location: {
      type: String,
      required: [true, 'Location is required'],
      trim: true,
      maxlength: [160, 'Location cannot exceed 160 characters'],
    },
    reportDate: {
      type: Date,
      required: [true, 'Report date is required'],
      default: Date.now,
    },
    studentName: {
      type: String,
      required: [true, 'Student name is required'],
      trim: true,
      maxlength: [100, 'Student name cannot exceed 100 characters'],
    },
    rollNumber: {
      type: String,
      required: [true, 'Roll number is required'],
      trim: true,
      maxlength: [40, 'Roll number cannot exceed 40 characters'],
    },
    contactEmail: {
      type: String,
      required: [true, 'Contact email is required'],
      trim: true,
      lowercase: true,
      match: [emailRegex, 'Please provide a valid contact email address'],
    },
    status: {
      type: String,
      required: true,
      enum: {
        values: STATUS_VALUES,
        message: 'Status must be one of: Open, Claimed, Returned',
      },
      default: 'Open',
    },
  },
  {
    timestamps: true,
    collection: 'items',
  }
);

itemSchema.index({ itemName: 'text', description: 'text', location: 'text' });

const Item = mongoose.model('Item', itemSchema);

module.exports = {
  Item,
  REPORT_TYPES,
  CATEGORIES,
  STATUS_VALUES,
};
