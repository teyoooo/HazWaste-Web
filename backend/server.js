
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const { v2: cloudinary } = require('cloudinary');
const { CloudinaryStorage } = require('multer-storage-cloudinary');
const multer = require('multer');

// Import Routes
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const reportRoutes = require('./routes/reportRoutes');
const reviewRoutes = require('./routes/reviewRoutes');

const app = express();
const port = process.env.PORT || 4000;

app.use(express.json());
app.use(cors());

// Cloudinary Configuration
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: 'uploads',
    format: async (req, file) => 'png', 
    public_id: (req, file) => Date.now(),
  },
});

const upload = multer({ storage });

mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('Connected to MongoDB'))
  .catch((error) => console.error('Error connecting to MongoDB:', error));

app.get('/', (req, res) => res.send('API is running...'));


app.use('/api/auth', authRoutes);
app.use('/api/user', userRoutes);
app.use('/api/reports', reportRoutes);
app.use('/api/reviews', reviewRoutes);

app.listen(port, () => console.log(`Server running on http://localhost:${port}`));







// require('dotenv').config();
// const express = require('express');
// const mongoose = require('mongoose');
// const cors = require('cors');
// const multer = require('multer');
// const path = require('path');
// const fs = require('fs');

// // Import Routes
// const authRoutes = require('./routes/authRoutes');
// const userRoutes = require('./routes/userRoutes');
// const reportRoutes = require('./routes/reportRoutes'); 

// const app = express();
// const port = process.env.PORT || 4000;

// app.use(express.json());
// app.use(cors());
// app.use('/uploads', express.static(path.join(__dirname, 'uploads')));


// mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
//   .then(() => console.log('Connected to MongoDB'))
//   .catch((error) => console.error('Error connecting to MongoDB:', error));

// const storage = multer.diskStorage({
//   destination: (req, file, cb) => cb(null, './uploads/'),
//   filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname)),
// });

// const upload = multer({ storage });

// app.get('/', (req, res) => res.send('API is running...'));


// app.use('/api/auth', authRoutes);
// app.use('/api/user', userRoutes);
// app.use('/api/reports', reportRoutes);


// app.listen(port, () => console.log(`Server running on http://192.168.1.44:${port}`));
























// require('dotenv').config();
// const express = require('express');
// const mongoose = require('mongoose');
// const cors = require('cors');
// const multer = require('multer');
// const path = require('path');
// const fs = require('fs');
// const twilio = require('twilio');  // Import Twilio

// // Import Routes
// const authRoutes = require('./routes/authRoutes');
// const userRoutes = require('./routes/userRoutes');
// const wasteDisposalRoutes = require('./routes/wasteDisposalRoutes');
// const classificationRoutes = require('./routes/classificationRoutes');

// const app = express();
// const port = process.env.PORT || 4000;

// app.use(express.json());
// app.use(cors());
// app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// // Connect to MongoDB
// mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
//   .then(() => console.log('Connected to MongoDB'))
//   .catch((error) => console.error('Error connecting to MongoDB:', error));

// // Twilio Client
// const client = new twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);

// // Function to send SMS notification
// const sendSMS = (phoneNumber, classification) => {
//   let messageBody = `Waste Classification Update: The scanned waste is classified as ${classification}. Please dispose of it properly.`;

//   client.messages
//     .create({
//       body: messageBody,
//       from: process.env.TWILIO_PHONE_NUMBER,
//       to: phoneNumber, // Change this to dynamic user input if needed
//     })
//     .then(message => console.log(`SMS sent successfully: ${message.sid}`))
//     .catch(error => console.error('Error sending SMS:', error));
// };

// // Waste Classification Endpoint
// app.post('/api/classify', async (req, res) => {
//   try {
//     const { userPhoneNumber, classification } = req.body; // Assume user sends phone number
//     if (!userPhoneNumber) {
//       return res.status(400).json({ message: "User phone number is required" });
//     }

//     // Send SMS
//     sendSMS(userPhoneNumber, classification);

//     res.status(200).json({ message: 'Classification completed. SMS sent successfully.' });
//   } catch (error) {
//     console.error('Error in classification:', error);
//     res.status(500).json({ message: 'Server error' });
//   }
// });

// app.use('/api/auth', authRoutes);
// app.use('/api/user', userRoutes);
// app.use('/api/waste-disposal', wasteDisposalRoutes);
// app.use('/api/classifications', classificationRoutes);

// app.listen(port, () => console.log(`Server running on http://192.168.1.44:${port}`));
