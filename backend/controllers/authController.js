import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import validateRegister from '../utils/validateRegister.js';

function makeToken(user) {
  return jwt.sign(
    { id: user._id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );
}

function publicUser(user) {
  return {
    id: user._id,
    name: user.name,
    email: user.email,
    phone: user.phone,
    educationLevel: user.educationLevel,
    district: user.district,
    role: user.role,
  };
}

// REGISTER
export async function register(req, res, next) {
  try {
    const { errors, clean } = validateRegister(req.body);

    if (Object.keys(errors).length > 0) {
      return res.status(400).json({
        message: 'Please fix the errors and try again',
        errors,
      });
    }

    const existing = await User.findOne({
      email: clean.email,
    });

    if (existing) {
      return res.status(409).json({
        message: 'This email is already registered',
      });
    }

    const user = await User.create(clean);

    console.log("REGISTER SUCCESS");
    console.log("User ID:", user._id);
    console.log("Database:", User.db.name);
    console.log("Collection:", User.collection.name);

    res.status(201).json({
      token: makeToken(user),
      user: publicUser(user),
    });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({
        message: 'This email is already registered',
      });
    }

    next(err);
  }
}

// LOGIN
export async function login(req, res, next) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: 'Email and password are required',
      });
    }

    const user = await User.findOne({
      email: email.trim().toLowerCase(),
    });

    if (!user) {
      return res.status(401).json({
        message: 'Invalid email or password',
      });
    }

    const isMatch = await user.matchPassword(password);

    if (!isMatch) {
      return res.status(401).json({
        message: 'Invalid email or password',
      });
    }

    res.status(200).json({
      token: makeToken(user),
      user: publicUser(user),
    });
  } catch (err) {
    next(err);
  }
}