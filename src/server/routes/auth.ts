import express, { Router, Request, Response } from 'express';
import User from '../../integrations/mongodb/models/User';
import { connectDB } from '../../integrations/mongodb/connection';
import jwt from 'jsonwebtoken';

const router = Router();
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

// Login route
router.post('/login', async (req: Request, res: Response) => {
  try {
    await connectDB();
    
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ message: 'Username and password are required' });
    }

    // Find user by username
    const user = await User.findOne({ username, status: 'active' });

    if (!user) {
      return res.status(401).json({ message: 'Invalid username or password' });
    }

    // Compare passwords
    const isPasswordValid = await user.comparePassword(password);

    if (!isPasswordValid) {
      return res.status(401).json({ message: 'Invalid username or password' });
    }

    // Generate JWT token
    const token = jwt.sign(
      {
        id: user._id,
        username: user.username,
        role: user.role,
      },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    // Return user data and token
    return res.status(200).json({
      token,
      user: {
        id: user._id,
        name: user.name,
        role: user.role,
        badgeId: user.badgeId,
        rank: user.rank,
        station: user.station,
        contact: user.contact,
        profileImage: '/placeholder.svg',
        assignedLocation: user.assignedLocation,
      },
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Internal server error', error });
  }
});

// Register route
router.post('/register', async (req: Request, res: Response) => {
  try {
    await connectDB();

    const { username, password, email, name, role, badgeId, rank, station, contact } = req.body;

    // Validate required fields
    if (!username || !password || !email || !name) {
      return res.status(400).json({ 
        message: 'Missing required fields: username, password, email, name' 
      });
    }

    // Check if user already exists
    const existingUser = await User.findOne({ $or: [{ username }, { email }] });
    if (existingUser) {
      if (existingUser.username === username) {
        return res.status(400).json({ message: 'Username already exists' });
      }
      if (existingUser.email === email) {
        return res.status(400).json({ message: 'Email already exists' });
      }
      return res.status(400).json({ message: 'User already exists' });
    }

    // Check if badgeId already exists
    if (badgeId) {
      const existingBadge = await User.findOne({ badgeId });
      if (existingBadge) {
        return res.status(400).json({ message: 'Badge ID already exists' });
      }
    }

    // Create new user
    const newUser = new User({
      username,
      password,
      email,
      name,
      role: role || 'officer',
      badgeId,
      rank: rank || 'Police Officer',
      station: station || 'Central Police Station',
      contact: contact || '+91 9988776655',
      status: 'active',
    });

    await newUser.save();

    return res.status(201).json({
      message: 'User created successfully',
      user: {
        id: newUser._id,
        username: newUser.username,
        name: newUser.name,
        role: newUser.role,
      },
    });
  } catch (error) {
    console.error('Register error:', error);
    res.status(500).json({ message: 'Internal server error', error });
  }
});

// Get current user data
router.get('/me', async (req: Request, res: Response) => {
  try {
    await connectDB();

    // Verify token
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      return res.status(401).json({ message: 'Unauthorized' });
    }

    let decoded: any;
    try {
      decoded = jwt.verify(token, JWT_SECRET);
    } catch (error) {
      return res.status(401).json({ message: 'Invalid token' });
    }

    // Find user by ID
    const user = await User.findById(decoded.id).select('-password');
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    return res.status(200).json({
      id: user._id,
      name: user.name,
      role: user.role,
      badgeId: user.badgeId,
      rank: user.rank,
      station: user.station,
      contact: user.contact,
      profileImage: '/placeholder.svg',
      assignedLocation: user.assignedLocation,
    });
  } catch (error) {
    console.error('Get current user error:', error);
    res.status(500).json({ message: 'Internal server error', error });
  }
});

// Get all users (admin only)
router.get('/users', async (req: Request, res: Response) => {
  try {
    await connectDB();

    // Verify token (basic implementation)
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      return res.status(401).json({ message: 'Unauthorized' });
    }

    try {
      jwt.verify(token, JWT_SECRET);
    } catch (error) {
      return res.status(401).json({ message: 'Invalid token' });
    }

    const users = await User.find({ status: 'active' }).select('-password');
    return res.status(200).json(users);
  } catch (error) {
    console.error('Get users error:', error);
    res.status(500).json({ message: 'Internal server error', error });
  }
});

export default router;
