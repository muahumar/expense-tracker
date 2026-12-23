create table expenses (
  id bigint generated always as identity primary key,
  title text not null,
  amount numeric(12,2) not null check (amount > 0),
  category text not null check (category in ('Food','Travel','Bills','Other')),
  date date not null,
  type text not null check (type in ('Income','Expense')),
  created_at timestamptz not null default now()
);
alter table expenses enable row level security;

-- only the backend (secret key = service_role) may use this table
grant select, insert, update, delete on table expenses to service_role;

-- sample data
insert into expenses (title, amount, category, date, type) values
  ('Monthly Salary', 80000, 'Other', '2026-12-01', 'Income'),
  ('Groceries', 6500, 'Food', '2026-12-05', 'Expense'),
  ('Electricity Bill', 9200.50, 'Bills', '2026-12-10', 'Expense'),
  ('Bus Fare', 450, 'Travel', '2026-12-15', 'Expense');
