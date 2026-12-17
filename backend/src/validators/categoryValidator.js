
const mongoose = require("mongoose");

const ALLOWED_CORE_MODULES = [
  "business",
  "inventory",
  "finance",
  "hr",
  "crm",
];

const validateCategory = (req, res, next) => {
  const {
    name,
    slug,
    description,
    icon,
    modules,
    labels,
    staffRoles,
    status,
  } = req.body;

  const errors = [];

  // Validate category name
  if (name !== undefined) {
    if (typeof name !== "string" || !name.trim()) {
      errors.push("Category name must be a non-empty string.");
    }

    if (typeof name === "string" && name.length > 100) {
      errors.push("Category name cannot exceed 100 characters.");
    }
  }

  // Validate slug
  if (slug !== undefined) {
    if (
      typeof slug !== "string" ||
      !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)
    ) {
      errors.push("Slug must contain lowercase letters, numbers and hyphens.");
    }
  }

  // Validate description
  if (description !== undefined && typeof description !== "string") {
    errors.push("Description must be a string.");
  }

  // Validate icon
  if (icon !== undefined && typeof icon !== "string") {
    errors.push("Icon must be a string.");
  }

  // Validate modules
  if (modules !== undefined) {
    if (
      !modules ||
      typeof modules !== "object" ||
      Array.isArray(modules)
    ) {
      errors.push("Modules must be an object.");
    } else {
      const { core, industrySpecific } = modules;

      if (core !== undefined) {
        if (!Array.isArray(core)) {
          errors.push("Core modules must be an array.");
        } else {
          core.forEach((module) => {
            if (
              typeof module !== "string" ||
              !ALLOWED_CORE_MODULES.includes(module)
            ) {
              errors.push(`Invalid core module: ${module}`);
            }
          });
        }
      }

      if (industrySpecific !== undefined) {
        if (
          !Array.isArray(industrySpecific) ||
          industrySpecific.some(
            (module) =>
              typeof module !== "string" ||
              !/^[a-z0-9_]+$/.test(module)
          )
        ) {
          errors.push("Industry-specific modules must be valid module keys.");
        }
      }
    }
  }

  // Validate labels
  if (labels !== undefined) {
    if (
      !labels ||
      typeof labels !== "object" ||
      Array.isArray(labels)
    ) {
      errors.push("Labels must be an object.");
    } else {
      Object.entries(labels).forEach(([key, value]) => {
        if (
          !/^[a-zA-Z][a-zA-Z0-9_]*$/.test(key) ||
          typeof value !== "string" ||
          !value.trim()
        ) {
          errors.push(`Invalid label: ${key}`);
        }
      });
    }
  }

  // Validate staff roles
  if (staffRoles !== undefined) {
    if (
      !Array.isArray(staffRoles) ||
      staffRoles.some(
        (role) => typeof role !== "string" || !role.trim()
      )
    ) {
      errors.push("Staff roles must be an array of non-empty strings.");
    }
  }

  // Validate status
  if (
    status !== undefined &&
    !["active", "inactive"].includes(status)
  ) {
    errors.push("Status must be active or inactive.");
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: "Category validation failed.",
      errors,
    });
  }

  next();
};

// Validate MongoDB ObjectId
const validateCategoryId = (req, res, next) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({
      success: false,
      message: "Invalid category ID.",
    });
  }

  next();
};

module.exports = {
  validateCategory,
  validateCategoryId,
};
