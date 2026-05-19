CREATE TABLE IF NOT EXISTS users (
  id            SERIAL PRIMARY KEY,
  name          VARCHAR(100)        NOT NULL,
  email         VARCHAR(255)        NOT NULL UNIQUE,
  password_hash VARCHAR(255)        NOT NULL,
  created_at    TIMESTAMP           DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS categories(
    id          SERIAL PRIMARY KEY,
    user_id     INT                     NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    name          VARCHAR(100)        NOT NULL,
    color      VARCHAR(7)          DEFAULT '#6366f1',
    created_at TIMESTAMP           DEFAULT NOW(),
    UNIQUE(user_id, name)
);
CREATE TABLE IF NOT EXISTS expenses (
  id           SERIAL PRIMARY KEY,
  user_id      INT             NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  category_id  INT             REFERENCES categories(id) ON DELETE SET NULL,
  amount       NUMERIC(10, 2)  NOT NULL CHECK (amount > 0),
  description  VARCHAR(255),
  expense_date DATE            NOT NULL DEFAULT CURRENT_DATE,
  created_at   TIMESTAMP       DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_expenses_user_id      ON expenses(user_id);
CREATE INDEX IF NOT EXISTS idx_expenses_category_id  ON expenses(category_id);
CREATE INDEX IF NOT EXISTS idx_expenses_date         ON expenses(expense_date);
CREATE INDEX IF NOT EXISTS idx_categories_user_id    ON categories(user_id);