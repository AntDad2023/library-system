-- Update admin password to 'admin'
UPDATE admin_users SET password_hash = '$2a$10$X619EvtIO.8anwMXsHYW1.ixGNVRW4USt/vsZSE4jT1ASEvh0MeXq' WHERE username = 'admin';