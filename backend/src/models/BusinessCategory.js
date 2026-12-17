
const mongoose = require("mongoose");

const businessCategorySchema = new mongoose.Schema(
  {
    // Basic category information
    name: {
      type: String,
      required: [true, "Category name is required"],
      trim: true,
      maxlength: 100,
    },

    slug: {
      type: String,
      required: [true, "Category slug is required"],
      unique: true,
      lowercase: true,
      trim: true,
      match: [
        /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
        "Please provide a valid category slug",
      ],
    },

    description: {
      type: String,
      trim: true,
      maxlength: 500,
      default: "",
    },

    icon: {
      type: String,
      default: "",
    },

    // Core and industry-specific modules
    modules: {
      core: {
        type: [String],
        default: [],
      },

      industrySpecific: {
        type: [String],
        default: [],
      },
    },

    // Custom labels for each business category
    labels: {
      type: Map,
      of: String,
      default: {},
    },

    // Available staff roles
    staffRoles: {
      type: [String],
      default: [],
    },

    // Category status
    status: {
      type: String,
      enum: ["active", "inactive"],
      default: "active",
    },
  },
  {
    timestamps: true,
  }
);

// Database indexes
businessCategorySchema.index({ status: 1 });

const BusinessCategory = mongoose.model(
  "BusinessCategory",
  businessCategorySchema
);

module.exports = BusinessCategory;
