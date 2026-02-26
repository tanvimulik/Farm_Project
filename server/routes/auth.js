const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const pool = require('../config/database');

// Register
router.post('/register', async (req, res) => {
  const client = await pool.connect();
  
  try {
    const { phone, password, role, ...profileData } = req.body;

    // Validate required fields
    if (!phone || !password || !role) {
      return res.status(400).json({ error: 'Phone, password, and role are required' });
    }

    await client.query('BEGIN');

    // Check if user exists
    const existingUser = await client.query(
      'SELECT * FROM users WHERE phone = $1',
      [phone]
    );

    if (existingUser.rows.length > 0) {
      await client.query('ROLLBACK');
      return res.status(400).json({ error: 'User already exists' });
    }

    // Hash password
    const passwordHash = await bcrypt.hash(password, 10);

    // Create user
    const userResult = await client.query(
      'INSERT INTO users (phone, password_hash, role) VALUES ($1, $2, $3) RETURNING id, phone, role',
      [phone, passwordHash, role]
    );

    const user = userResult.rows[0];

    // Create role-specific profile
    if (role === 'farmer') {
      await client.query(
        `INSERT INTO farmers (user_id, name, village, farm_type, farm_size, aadhaar_number, latitude, longitude) 
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
        [user.id, profileData.name, profileData.village, profileData.farm_type, 
         profileData.farm_size, profileData.aadhaar_number, profileData.latitude, profileData.longitude]
      );
    } else if (role === 'buyer') {
      await client.query(
        `INSERT INTO buyers (user_id, name, buyer_type, business_name, delivery_address, latitude, longitude) 
         VALUES ($1, $2, $3, $4, $5, $6, $7)`,
        [user.id, profileData.name, profileData.buyer_type, profileData.business_name, 
         profileData.delivery_address, profileData.latitude, profileData.longitude]
      );
    } else if (role === 'logistics') {
      await client.query(
        `INSERT INTO logistics_orgs (user_id, org_name, contact_number, total_trucks, service_areas) 
         VALUES ($1, $2, $3, $4, $5)`,
        [user.id, profileData.org_name, profileData.contact_number, 
         profileData.total_trucks, profileData.service_areas]
      );
    }

    await client.query('COMMIT');

    // Generate JWT
    const token = jwt.sign(
      { userId: user.id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '30d' }
    );

    res.status(201).json({
      message: 'Registration successful',
      token,
      user: { id: user.id, phone: user.phone, role: user.role }
    });

  } catch (error) {
    await client.query('ROLLBACK');
    console.error('Registration error:', error);
    res.status(500).json({ error: 'Registration failed', details: error.message });
  } finally {
    client.release();
  }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const { phone, password } = req.body;

    if (!phone || !password) {
      return res.status(400).json({ error: 'Phone and password are required' });
    }

    // Find user
    const result = await pool.query(
      'SELECT * FROM users WHERE phone = $1',
      [phone]
    );

    if (result.rows.length === 0) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const user = result.rows[0];

    // Verify password
    const isValidPassword = await bcrypt.compare(password, user.password_hash);

    if (!isValidPassword) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // Generate JWT
    const token = jwt.sign(
      { userId: user.id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '30d' }
    );

    res.json({
      message: 'Login successful',
      token,
      user: {
        id: user.id,
        phone: user.phone,
        role: user.role,
        verified: user.verified
      }
    });

  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Login failed' });
  }
});

// Verify token
router.get('/verify', async (req, res) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    
    if (!token) {
      return res.status(401).json({ error: 'No token provided' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    const result = await pool.query(
      'SELECT id, phone, role, verified FROM users WHERE id = $1',
      [decoded.userId]
    );

    if (result.rows.length === 0) {
      return res.status(401).json({ error: 'User not found' });
    }

    res.json({ valid: true, user: result.rows[0] });

  } catch (error) {
    res.status(401).json({ error: 'Invalid token' });
  }
});

module.exports = router;
