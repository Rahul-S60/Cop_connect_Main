
-- First, clear existing user accounts
DELETE FROM user_accounts;

-- Add the new admin users
INSERT INTO user_accounts (username, password_hash, user_id, role, name, rank, station, contact, status) VALUES
('rahul', '240be518fabd2724ddb6f04eeb1da5967448d7e831c08c8fa822809f74c720a9', 'BD001', 'admin', 'Rahul', 'Administrator', 'Central Police Station', '+91 9988776655', 'active'),
('jayasai', '240be518fabd2724ddb6f04eeb1da5967448d7e831c08c8fa822809f74c720a9', 'BD002', 'admin', 'Jayasai', 'Administrator', 'Central Police Station', '+91 9988776656', 'active'),
('pavan', '240be518fabd2724ddb6f04eeb1da5967448d7e831c08c8fa822809f74c720a9', 'BD003', 'admin', 'Pavan SH', 'Administrator', 'Central Police Station', '+91 9988776657', 'active'),
('manu', '240be518fabd2724ddb6f04eeb1da5967448d7e831c08c8fa822809f74c720a9', 'BD004', 'officer', 'Manu', 'Police Officer', 'Central Police Station', '+91 9988776658', 'active');

-- Note: The password hash above is for 'admin123' - all users will have the same password initially
