const router = require('express').Router();
const User = require("../../models/User");
const { signToken } = require('../../utils/auth');

// POST /api/users/register
router.post('/register', async (req, res) => {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({ message: "Username, email, and password are required" });
    }

    const existingEmail = await User.findOne({ email });
    if (existingEmail) {
      return res.status(400).json({ message: "Email already exists" });
    }

    const existingUsername = await User.findOne({ username });
    if (existingUsername) {
      return res.status(400).json({ message: "Username already exists" });
    }

    const user = await User.create({ username, email, password });
    const token = signToken({
      _id: user._id.toString(),
      username: user.username,
      email: user.email
        });  
    const safeUser = {
      _id: user._id.toString(),
      username: user.username,
      email: user.email
    };

    res.status(201).json({ token, user:safeUser });  
  } catch (err) {
    console.error('Register error:', err);
    if (err.code === 11000) {
      return res.status(400).json({ message: "Username or email already exists" });
    }
    res.status(500).json({ message: "Server error" });
  }
});

// POST /api/users/login
router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password required" });
  }

  const user = await User.findOne({ email });

  if (!user) {
    return res.status(400).json({ message: "Incorrect email or password" });
  }

  const correctPw = await user.isCorrectPassword(password);

  if (!correctPw) {
    return res.status(400).json({ message: 'Incorrect email or password' });
  }

  const token = signToken({ 
   _id: user._id.toString(),
      username: user.username,
      email: user.email
    }); 
      const safeUser = {
      _id: user._id.toString(),
      username: user.username,
      email: user.email
    }; 

  res.json({ token, user: safeUser });  
});

module.exports = router;