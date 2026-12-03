-- OPTIONAL: sample data for trying the app or for a demo.
-- Run after schema.sql:  mysql -u root -p < backend/database/seed.sql
USE finlotax;

INSERT INTO service_requests
  (client_name, email, company_name, service_type, description, priority, status, due_date)
VALUES
  ('Asha Menon',   'asha@brightfoods.com',  'Bright Foods Pvt Ltd', 'Bookkeeping',           'Monthly bookkeeping for Q1',           'Medium', 'Pending',     '2027-01-15'),
  ('Rahul Verma',  'rahul@zenlogix.in',     'Zenlogix Systems',     'Payroll',               'Payroll setup for 45 employees',       'High',   'In Progress', '2027-01-10'),
  ('Priya Nair',   'priya@greenleaf.co',    'Greenleaf Traders',    'Tax Filing',            'Annual GST and income tax filing',     'High',   'Pending',     '2027-02-01'),
  ('Karan Shah',   'karan@shahandco.com',   'Shah & Co',            'CFO Advisory',          'Cash flow planning and budgeting',     'Low',    'Completed',   '2026-12-20'),
  ('Meera Iyer',   'meera@pixelnest.io',    'PixelNest Studio',     'Business Incorporation','Register a private limited company',   'Medium', 'In Progress', '2027-01-25');
