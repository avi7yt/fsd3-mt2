const mongoose = require('mongoose');
const { Item, REPORT_TYPES, CATEGORIES, STATUS_VALUES } = require('../models/Item');

function escapeRegex(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function formatValidationErrors(err) {
  if (err.name === 'ValidationError') {
    const errors = Object.values(err.errors).map((e) => e.message);
    return { status: 400, message: errors.join('. '), errors };
  }
  if (err.name === 'CastError') {
    return { status: 400, message: `Invalid value for field "${err.path}"` };
  }
  return null;
}

// POST /api/items
async function createItem(req, res, next) {
  try {
    const {
      itemName,
      description,
      reportType,
      category,
      location,
      reportDate,
      studentName,
      rollNumber,
      contactEmail,
    } = req.body || {};

    const newItem = await Item.create({
      itemName,
      description,
      reportType,
      category,
      location,
      reportDate: reportDate || Date.now(),
      studentName,
      rollNumber,
      contactEmail,
      // Initial status of every new report is always Open
      status: 'Open',
    });

    return res.status(201).json({
      success: true,
      message: 'Item report submitted successfully',
      data: newItem,
    });
  } catch (err) {
    const formatted = formatValidationErrors(err);
    if (formatted) {
      return res.status(formatted.status).json({
        success: false,
        message: formatted.message,
        errors: formatted.errors,
      });
    }
    return next(err);
  }
}

// GET /api/items
async function getAllItems(req, res, next) {
  try {
    const { search, reportType, category, status } = req.query;
    const filter = {};

    if (search && search.trim()) {
      const safeSearch = escapeRegex(search.trim());
      filter.itemName = { $regex: safeSearch, $options: 'i' };
    }

    if (reportType && reportType !== 'All') {
      if (!REPORT_TYPES.includes(reportType)) {
        return res.status(400).json({
          success: false,
          message: 'reportType filter must be either Lost or Found',
        });
      }
      filter.reportType = reportType;
    }

    if (category && category !== 'All') {
      if (!CATEGORIES.includes(category)) {
        return res.status(400).json({
          success: false,
          message: `category filter must be one of: ${CATEGORIES.join(', ')}`,
        });
      }
      filter.category = category;
    }

    if (status && status !== 'All') {
      if (!STATUS_VALUES.includes(status)) {
        return res.status(400).json({
          success: false,
          message: `status filter must be one of: ${STATUS_VALUES.join(', ')}`,
        });
      }
      filter.status = status;
    }

    const items = await Item.find(filter).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: items.length,
      data: items,
    });
  } catch (err) {
    return next(err);
  }
}

// GET /api/items/:id
async function getItemById(req, res, next) {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid item ID format',
      });
    }

    const item = await Item.findById(id);
    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Item report not found',
      });
    }

    return res.status(200).json({
      success: true,
      data: item,
    });
  } catch (err) {
    return next(err);
  }
}

// PUT /api/items/:id
async function updateItem(req, res, next) {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid item ID format',
      });
    }

    const allowedFields = [
      'itemName',
      'description',
      'reportType',
      'category',
      'location',
      'reportDate',
      'studentName',
      'rollNumber',
      'contactEmail',
      'status',
    ];

    const updates = {};
    for (const field of allowedFields) {
      if (Object.prototype.hasOwnProperty.call(req.body || {}, field)) {
        updates[field] = req.body[field];
      }
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        message: 'No valid fields provided for update',
      });
    }

    const updatedItem = await Item.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    });

    if (!updatedItem) {
      return res.status(404).json({
        success: false,
        message: 'Item report not found',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Item report updated successfully',
      data: updatedItem,
    });
  } catch (err) {
    const formatted = formatValidationErrors(err);
    if (formatted) {
      return res.status(formatted.status).json({
        success: false,
        message: formatted.message,
        errors: formatted.errors,
      });
    }
    return next(err);
  }
}

// DELETE /api/items/:id
async function deleteItem(req, res, next) {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid item ID format',
      });
    }

    const deletedItem = await Item.findByIdAndDelete(id);
    if (!deletedItem) {
      return res.status(404).json({
        success: false,
        message: 'Item report not found',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Item report deleted successfully',
      data: deletedItem,
    });
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  createItem,
  getAllItems,
  getItemById,
  updateItem,
  deleteItem,
};
