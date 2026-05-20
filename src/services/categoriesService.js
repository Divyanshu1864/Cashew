const { query } = require("../config/db");

const getAllCategories = async (userId) => {
  const result = await query(
    `SELECT id, name, color, created_at
        FROM categories
        WHERE user_id = $1
        ORDER BY name ASC`,
    [userId],
  );
  return result.rows;
};

const getCategoryById = async (id, userId) => {
  const result = await query(
    `SELECT id, name, color, created_at
     FROM categories
     WHERE id = $1 AND user_id = $2`,
    [id, userId],
  );
  return result.rows[0] || null;
};

const createCategory = async (userId, { name, color }) => {
  const result = await query(
    `INSERT INTO categories (user_id, name, color)
     VALUES ($1, $2, $3)
     RETURNING id, name, color, created_at`,
    [userId, name.trim(), color || "#6366f1"],
  );
  return result.rows[0];
};

const updateCategory = async (id, userId, { name, color }) => {
  const result = await query(
    `UPDATE categories
     SET name = $1, color = $2
     WHERE id = $3 AND user_id = $4
     RETURNING id, name, color, created_at`,
    [name.trim(), color || "#6366f1", id, userId],
  );
  return result.rows[0] || null;
};

const deleteCategory = async (id, userId) => {
  const result = await query(
    `DELETE FROM categories
     WHERE id = $1 AND user_id = $2
     RETURNING id, name`,
    [id, userId],
  );
  return result.rows[0] || null;
};

module.exports = {
  getAllCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory,
};
