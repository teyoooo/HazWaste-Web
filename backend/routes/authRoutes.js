const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const nodemailer = require('nodemailer');
const router = express.Router();
const LoginHistory = require('../models/LoginHistory');



const transporter = nodemailer.createTransport({
  host: 'smtp.mailtrap.io',
  port: 2525,
  auth: {
    user: '12e1a956ca31e3',
    pass: '9006d33224988d',
  },
});

router.post('/register', async (req, res) => {
  const { username, email, location, phone_number, password, gender } = req.body;

  try {
  
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'Email is already in use' });
    }

    
    const validGenders = ['male', 'female', 'other'];
    if (!validGenders.includes(gender)) {
      return res.status(400).json({ message: 'Invalid gender. Allowed values: male, female, other' });
    }

    
    const newUser = new User({
      username,
      email,
      location,
      phone_number,
      password,
      gender,
    });

    await newUser.save();

    const mailOptions = {
      from: '"Hazwaste Support" <support@phoneflex.com>',
      to: email,
      subject: 'Welcome to Hazwaste!',
      text: `Hello ${username},\n\nYour registration was successful. Welcome to Hazwaste!`,
    };

    transporter.sendMail(mailOptions, (error, info) => {
      if (error) {
        console.error('Error sending email:', error);
      } else {
        console.log('Verification email sent:', info.response);
      }
    });

    res.status(201).json({ message: 'User registered successfully. Verification email sent.' });
  } catch (error) {
    res.status(500).json({ message: 'Error registering user', error: error.message });
  }
});


router.get('/login-history/:userId', async (req, res) => {
  try {
      const { userId } = req.params;
      const loginHistory = await LoginHistory.find({ userId }).sort({ timestamp: -1 });

      res.json(loginHistory);
  } catch (err) {
      console.error(err);
      res.status(500).json({ message: 'Server error' });
  }
});



router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: 'Invalid email or password' });
    }

    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      return res.status(400).json({ message: 'Invalid email or password' });
    }

 
    user.lastLogin = new Date();
    await user.save();

    const token = jwt.sign(
      { id: user._id, email: user.email, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '1h' }
    );

    res.status(200).json({
      message: 'Login successful',
      token,
      role: user.role,
      lastLogin: user.lastLogin, 
    });

  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Error logging in', error: error.message });
  }
});

// router.post('/login', async (req, res) => {
//   const { email, password } = req.body;

//   try {
//     const user = await User.findOne({ email });
//     if (!user) {
//       return res.status(400).json({ message: 'Invalid email or password' });
//     }

//     const isPasswordValid = await user.comparePassword(password);
//     if (!isPasswordValid) {
//       return res.status(400).json({ message: 'Invalid email or password' });
//     }

    
//     const token = jwt.sign(
//       { id: user._id, email: user.email, role: user.role },  
//       process.env.JWT_SECRET,
//       { expiresIn: '1h' } 
//     );

    
//     res.status(200).json({
//       message: 'Login successful',
//       token,    
//       role: user.role  
//     });

//   } catch (error) {
//     console.error('Login error:', error);
//     res.status(500).json({ message: 'Error logging in', error: error.message });
//   }
// });

router.get("/me", async (req, res) => {
  try {
    const token = req.headers.authorization?.split(" ")[1]; 
    if (!token) return res.status(401).json({ message: "Unauthorized" });

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id).select("-password"); 
    if (!user) return res.status(404).json({ message: "User not found" });

    res.json(user);
  } catch (err) {
    res.status(500).json({ message: "Error fetching user details" });
  }
});


router.get('/stats', async (req, res) => {
  try {
    
    const activeUsersCount = await User.countDocuments({ role: 'user', is_active: true });

   
    const newSignupsCount = await User.countDocuments({
      createdAt: { $gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) },
    });

    res.status(200).json({
      activeUsersCount,
      newSignupsCount,
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching stats', error: error.message });
  }
});

router.get('/users', async (req, res) => {
  try {
    const users = await User.find({}, '-password');
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching users', error: error.message });
  }
});


router.put('/users/:id/status', async (req, res) => {
  const { id } = req.params;
  const { is_active } = req.body;

  console.log("Received ID:", id);
  console.log("Received is_active:", is_active);

  try {
    const user = await User.findByIdAndUpdate(id, { is_active }, { new: true });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    console.log("Updated User:", user);

    if (!is_active) {
      const mailOptions = {
        from: 'admin@gmail.com',
        to: user.email, 
        subject: 'Account Deactivation Notice',
        text: `Dear ${user.name},\n\nYour account will be deactivated for 24 hour due to policy violations or security reasons. If you believe this is an error, please contact support.\n\nThank you.\nSupport Team`
      };

      transporter.sendMail(mailOptions, (error, info) => {
        if (error) {
          console.error("Error sending email:", error);
        } else {
          console.log("Email sent:", info.response);
        }
      });
    }

    res.status(200).json({ message: "User status updated successfully", user });
  } catch (error) {
    console.error("Error updating user:", error);
    res.status(500).json({ message: "Error updating user status", error: error.message });
  }
});


module.exports = router;
