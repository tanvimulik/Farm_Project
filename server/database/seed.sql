-- Sample seed data for FarmConnect

-- Insert sample hubs
INSERT INTO hubs (name, location, latitude, longitude, capacity, current_storage, cost_per_kg_day, has_cold_storage) VALUES
('Pune Central Hub', 'Pune, Maharashtra', 18.5204, 73.8567, 10000, 2500, 0.5, true),
('Mumbai Hub', 'Mumbai, Maharashtra', 19.0760, 72.8777, 15000, 5000, 0.6, true),
('Nashik Hub', 'Nashik, Maharashtra', 19.9975, 73.7898, 8000, 1500, 0.4, false),
('Nagpur Hub', 'Nagpur, Maharashtra', 21.1458, 79.0882, 12000, 3000, 0.5, true);

-- Insert sample mandi prices
INSERT INTO mandi_prices (crop_type, market_name, state, price, unit, date, source) VALUES
('wheat', 'Pune APMC', 'Maharashtra', 20.50, 'kg', CURRENT_DATE, 'eNAM'),
('rice', 'Mumbai APMC', 'Maharashtra', 25.00, 'kg', CURRENT_DATE, 'eNAM'),
('tomato', 'Pune APMC', 'Maharashtra', 15.00, 'kg', CURRENT_DATE, 'eNAM'),
('potato', 'Nashik APMC', 'Maharashtra', 12.00, 'kg', CURRENT_DATE, 'eNAM'),
('onion', 'Nashik APMC', 'Maharashtra', 18.00, 'kg', CURRENT_DATE, 'eNAM'),
('corn', 'Nagpur APMC', 'Maharashtra', 18.50, 'kg', CURRENT_DATE, 'eNAM'),
('soybean', 'Nagpur APMC', 'Maharashtra', 35.00, 'kg', CURRENT_DATE, 'eNAM');

-- Insert sample users (password: test123 - hashed with bcrypt)
-- Note: In production, use proper password hashing
INSERT INTO users (phone, password_hash, role, verified) VALUES
('9876543210', '$2a$10$rKvVJKj8YnwO5nY5nY5nYeO5nY5nY5nY5nY5nY5nY5nY5nY5nY5nY', 'farmer', true),
('9876543211', '$2a$10$rKvVJKj8YnwO5nY5nY5nYeO5nY5nY5nY5nY5nY5nY5nY5nY5nY5nY', 'buyer', true),
('9876543212', '$2a$10$rKvVJKj8YnwO5nY5nY5nYeO5nY5nY5nY5nY5nY5nY5nY5nY5nY5nY', 'logistics', true);

-- Insert sample farmers
INSERT INTO farmers (user_id, name, village, farm_type, farm_size, aadhaar_number, latitude, longitude, verification_status, rating_score, total_ratings) VALUES
(1, 'Ramesh Kumar', 'Baramati', 'small', 2.5, '123456789012', 18.1502, 74.5772, 'verified', 4.5, 10);

-- Insert sample buyers
INSERT INTO buyers (user_id, name, buyer_type, business_name, delivery_address, latitude, longitude, verified, rating_score, total_ratings) VALUES
(2, 'Suresh Traders', 'kirana', 'Suresh Kirana Store', 'Shop 12, Market Yard, Pune', 18.5204, 73.8567, true, 4.7, 15);

-- Insert sample logistics org
INSERT INTO logistics_orgs (user_id, org_name, contact_number, total_trucks, service_areas, verified, rating_score, total_ratings) VALUES
(3, 'Maharashtra Transport Co', '9876543212', 5, ARRAY['Pune', 'Mumbai', 'Nashik', 'Nagpur'], true, 4.6, 20);

-- Insert sample trucks
INSERT INTO trucks (logistics_org_id, truck_number, truck_type, capacity, cost_per_km, current_latitude, current_longitude, status) VALUES
(1, 'MH12AB1234', 'Medium', 2000, 2.5, 18.5204, 73.8567, 'available'),
(1, 'MH12CD5678', 'Large', 5000, 3.0, 19.0760, 72.8777, 'available'),
(1, 'MH20EF9012', 'Small', 1000, 2.0, 19.9975, 73.7898, 'available');

-- Insert sample crops
INSERT INTO crops (farmer_id, crop_type, quantity, expected_sale_date, status, mandi_price) VALUES
(1, 'wheat', 500, CURRENT_DATE + INTERVAL '7 days', 'available', 20.50),
(1, 'tomato', 300, CURRENT_DATE + INTERVAL '3 days', 'available', 15.00);

-- Insert sample notifications
INSERT INTO notifications (user_id, title, message, type, read) VALUES
(1, 'Welcome to FarmConnect', 'Your account has been verified. Start listing your crops!', 'welcome', false),
(2, 'New Crops Available', 'Fresh wheat available in your area', 'crop_alert', false);

COMMIT;
