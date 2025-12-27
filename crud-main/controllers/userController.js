const { body, validationResult } = require('express-validator');
const userModel = require('../models/userModel');

// Get all users
async function getUsers(req, res) {
  try {
    const users = await userModel.getAllUsers();
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

// Get user by ID
async function getUser(req, res) {
  try {
    const user = await userModel.getUserById(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

// Create user
const createUser = [
  body('name').notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    try {
      const { name, email } = req.body;
      const user = await userModel.createUser(name, email);
      res.status(201).json({ message: 'User created', user });
    } catch (err) {
      if (err.message.includes('Violation of UNIQUE KEY')) {
        res.status(400).json({ error: 'Email already exists' });
      } else {
        res.status(500).json({ error: err.message });
      }
    }
  }
];

// Update user
const updateUser = [
  body('name').optional().notEmpty(),
  body('email').optional().isEmail(),
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    try {
      const { name, email } = req.body;
      const result = await userModel.updateUser(req.params.id, name, email);
      if (!result[0]) return res.status(404).json({ message: 'User not found' });
      res.json({ message: 'User updated' });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
];

// Delete user
async function deleteUser(req, res) {
  try {
    const result = await userModel.deleteUser(req.params.id);
    if (!result[0]) return res.status(404).json({ message: 'User not found' });
    res.json({ message: 'User deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

module.exports = { getUsers, getUser, createUser, updateUser, deleteUser };
