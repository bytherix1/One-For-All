
const BusinessCategory = require("../models/BusinessCategory");

// Create a new business category
const createCategory = async (categoryData) => {
  const existingCategory = await BusinessCategory.findOne({
    slug: categoryData.slug,
  });

  if (existingCategory) {
    const error = new Error("Category slug already exists.");
    error.statusCode = 409;
    throw error;
  }

  const category = await BusinessCategory.create(categoryData);

  return category;
};

// Get all business categories
const getAllCategories = async (filters = {}) => {
  const query = {};

  if (filters.status) {
    query.status = filters.status;
  }

  if (filters.search) {
    query.name = {
      $regex: filters.search,
      $options: "i",
    };
  }

  const categories = await BusinessCategory.find(query).sort({
    createdAt: -1,
  });

  return categories;
};

// Get a single category by ID
const getCategoryById = async (categoryId) => {
  const category = await BusinessCategory.findById(categoryId);

  if (!category) {
    const error = new Error("Business category not found.");
    error.statusCode = 404;
    throw error;
  }

  return category;
};

// Update a business category
const updateCategory = async (categoryId, updateData) => {
  const category = await BusinessCategory.findById(categoryId);

  if (!category) {
    const error = new Error("Business category not found.");
    error.statusCode = 404;
    throw error;
  }

  // Check whether the new slug is already used
  if (updateData.slug && updateData.slug !== category.slug) {
    const existingCategory = await BusinessCategory.findOne({
      slug: updateData.slug,
      _id: { $ne: categoryId },
    });

    if (existingCategory) {
      const error = new Error("Category slug already exists.");
      error.statusCode = 409;
      throw error;
    }
  }

  // Prevent updates to immutable MongoDB fields
  const allowedFields = [
    "name",
    "slug",
    "description",
    "icon",
    "modules",
    "labels",
    "staffRoles",
  ];

  allowedFields.forEach((field) => {
    if (updateData[field] !== undefined) {
      category[field] = updateData[field];
    }
  });

  await category.save();

  return category;
};

// Activate or deactivate a category
const updateCategoryStatus = async (categoryId, status) => {
  const category = await BusinessCategory.findByIdAndUpdate(
    categoryId,
    { status },
    { new: true, runValidators: true }
  );

  if (!category) {
    const error = new Error("Business category not found.");
    error.statusCode = 404;
    throw error;
  }

  return category;
};

module.exports = {
  createCategory,
  getAllCategories,
  getCategoryById,
  updateCategory,
  updateCategoryStatus,
};

