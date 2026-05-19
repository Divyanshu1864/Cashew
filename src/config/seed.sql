-- ─── SAMPLE USERS ─────────────────────────────────────────
INSERT INTO users (name, email, password_hash) VALUES
  ('Arjun Sharma', 'arjun@example.com', 'hashed_pw_placeholder');

-- ─── SAMPLE CATEGORIES ────────────────────────────────────
INSERT INTO categories (user_id, name, color) VALUES
  (1, 'Food & Dining',   '#f97316'),
  (1, 'Transport',       '#3b82f6'),
  (1, 'Entertainment',   '#a855f7'),
  (1, 'Utilities',       '#10b981'),
  (1, 'Shopping',        '#ec4899'),
  (1, 'Health',          '#ef4444');

-- ─── SAMPLE EXPENSES ──────────────────────────────────────
INSERT INTO expenses (user_id, category_id, amount, description, expense_date) VALUES
  (1, 1, 320.00, 'Swiggy order',         '2025-05-01'),
  (1, 2, 150.00, 'Ola cab to office',    '2025-05-02'),
  (1, 3, 499.00, 'Netflix subscription', '2025-05-03'),
  (1, 4, 850.00, 'Electricity bill',     '2025-05-05'),
  (1, 1, 560.00, 'Zomato weekend order', '2025-05-10'),
  (1, 5, 2400.00,'New t-shirts',         '2025-05-12'),
  (1, 2, 220.00, 'Auto to airport',      '2025-05-14'),
  (1, 6, 700.00, 'Pharmacy',             '2025-05-15');