const expenseService = require("../services/expenseService");
const TEMP_USER_ID = 1;
const getAllExpenses = async (req, res, next) => {
  try {
    const data = await expenseService.getAllExpenses(TEMP_USER_ID);
    if (!data) {
      return res
        .status(404)
        .json({ success: false, message: "No expense found" });
    }
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
};

const getExpenseById = async (req, res, next) => {
  try {
    const data = await expenseService.getExpenseById(
      req.params.id,
      TEMP_USER_ID,
    );
    if (!data) {
      return res
        .status(404)
        .json({ success: false, message: "Expense not found" });
    }
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
};

const createExpense = async (req, res, next) => {
  try {
    const { amount, description, expense_date, category_id } = req.body;
    if (!amount) {
      return res
        .status(400)
        .json({ success: false, message: "Amount is required" });
    }
    if (isNaN(amount) || Number(amount) <= 0) {
      return res
        .status(400)
        .json({ success: false, message: "Amount must be a positive number" });
    }
    const data = await expenseService.createExpense(TEMP_USER_ID, {
      amount,
      description,
      expense_date,
      category_id,
    });

    res.status(200).json({ success: true, data });
  } catch (err) {
    next(err);
  }
};

const updateExpense = async (req, res, next) => {
  try {
    const { amount, description, expense_date, category_id } = req.body;

    if (!amount) {
      return res
        .status(400)
        .json({ success: false, message: "Amount is required" });
    }
    if (isNaN(amount) || Number(amount) <= 0) {
      return res
        .status(400)
        .json({ success: false, message: "Amount must be a positive number" });
    }

    const data = await expenseService.updateExpense(
      req.params.id,
      TEMP_USER_ID,
      {
        amount,
        description,
        expense_date,
        category_id,
      },
    );

    if (!data) {
      return res
        .status(404)
        .json({ success: false, message: "Expense not found" });
    }
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
};

const deleteExpense = async (req, res, next) => {
  try {
    const data = await expenseService.deleteExpense(
      req.params.id,
      TEMP_USER_ID,
    );
    if (!data) {
      return res
        .status(404)
        .json({ success: false, message: "Expense not found" });
    }
    res.json({ success: true, message: `Expense of ₹${data.amount} deleted` });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getAllExpenses,
  getExpenseById,
  createExpense,
  updateExpense,
  deleteExpense,
};
