const { query } = require("../config/db");

const getAllExpenses = async (userId) => {
  const result = await query(
    `SELECT 
       e.id,
       e.amount,
       e.description,
       e.expense_date,
       e.created_at,
       c.id   AS category_id,
       c.name AS category_name,
       c.color AS category_color
     FROM expenses e
     LEFT JOIN categories c ON e.category_id = c.id
     WHERE e.user_id = $1
     ORDER BY e.expense_date DESC`,
    [userId],
  );
  return result.rows;
};

const getExpenseById = async (id, userId) => {
  const result = await query(
    `SELECT 
       e.id,
       e.amount,
       e.description,
       e.expense_date,
       e.created_at,
       c.id   AS category_id,
       c.name AS category_name,
       c.color AS category_color
     FROM expenses e
     LEFT JOIN categories c ON e.category_id = c.id
     WHERE e.id = $1 AND e.user_id = $2`,
    [id, userId],
  );
  return result.rows[0] || null;
};

const createExpense = async (
  userId,
  { amount, description, expense_date, category_id },
) => {
  const result = await query(
    `INSERT INTO expenses (user_id, category_id, amount, description, expense_date)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING id, amount, description, expense_date, category_id, created_at`,
    [
      userId,
      category_id || null,
      amount,
      description || null,
      expense_date || new Date(),
    ],
  );
  return result.rows[0];
};

const updateExpense = async (
  id,
  userId,
  { amount, description, expense_date, category_id },
) => {
  const result = await query(
    `UPDATE expenses
     SET amount = $1,
         description = $2,
         expense_date = $3,
         category_id = $4
     WHERE id = $5 AND user_id = $6
     RETURNING id, amount, description, expense_date, category_id, created_at`,
    [
      amount,
      description || null,
      expense_date,
      category_id || null,
      id,
      userId,
    ],
  );
  return result.rows[0] || null;
};

const deleteExpense = async (id, userId) => {
  const result = await query(
    `DELETE FROM expenses
     WHERE id = $1 AND user_id = $2
     RETURNING id, amount, description`,
    [id, userId],
  );
  return result.rows[0] || null;
};

module.exports = {
  getAllExpenses,
  getExpenseById,
  createExpense,
  updateExpense,
  deleteExpense,
};
