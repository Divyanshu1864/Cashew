const categoriesService = require("../services/categoriesService");

const TEMP_USER_ID = 1;

const getAllCategories = async (req, res, next) => {
  try {
    const data = await categoriesService.getAllCategories(TEMP_USER_ID);
    res.json({ success: true, count: data.length, data });
  } catch (err) {
    next(err);
  }
};

const getCategoryById = async (req, res, next) => {
  try {
    const data = await categoriesService.getCategoryById(
      req.params.id,
      TEMP_USER_ID,
    );
    if (!data) {
      return res
        .status(404)
        .json({ success: false, message: "Category not found" });
    }
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
};

const createCategory = async (req, res, next) => {
  try {
    const { name, color } = req.body;
    if (!name || name.trim() === "") {
      return res
        .status(400)
        .json({ success: false, message: "Name is required" });
    }
    const data = await categoriesService.createCategory(TEMP_USER_ID, {
      name,
      color,
    });
    res.json({ success: true, data });
  } catch (err) {
    if (err.code === "23505") {
      return res.status(409).json({
        success: false,
        message: "A category with this name already exists",
      });
    }
    next(err);
  }
};

const updateCategory = async (req, res, next) => {
  try {
    const { name, color } = req.body;
    const id = req.params.id;
    if (!name || name.trim() === "") {
      return res
        .status(400)
        .json({ success: false, message: "Name is required" });
    }
    const data = await categoriesService.updateCategory(id, TEMP_USER_ID, {
      name,
      color,
    });
    if (!data) {
      return res
        .status(404)
        .json({ success: false, message: "Category not found" });
    }
    res.json({ success: true, data });
  } catch (err) {
    if (err.code === "23505") {
      return res.status(409).json({
        success: false,
        message: "A category with this name already exists",
      });
    }
    next(err);
  }
};

const deleteCategory = async (req, res, next) => {
  try {
    const data = await categoriesService.deleteCategory(
      req.params.id,
      TEMP_USER_ID,
    );
    if (!data) {
      return res
        .status(404)
        .json({ success: false, message: "Category not found" });
    }
    res.json({ success: true, message: `Category "${data.name}" deleted` });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getAllCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory,
};
