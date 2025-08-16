// const express = require('express');
// const multer = require('multer');
// const path = require('path');
// const nodemailer = require('nodemailer');
// const dotenv = require('dotenv');
// const Report = require('../models/Report');

// dotenv.config();

// const router = express.Router();


// const storage = multer.diskStorage({
//   destination: (req, file, cb) => cb(null, './uploads/'),
//   filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
// });

// const upload = multer({ storage });

// const transporter = nodemailer.createTransport({
//   host: 'smtp.mailtrap.io',
//   port: 2525,
//   auth: {
//     user: '1231dbed6a1673',
//     pass: '247622baaf0fd4',
//   },
// });

// router.post("/submit", upload.single("image"), async (req, res) => {
//   try {
//     const { detectedClass, confidence, userFeedback, userEmail, location } = req.body;

//     if (!req.file || !detectedClass || !confidence || !userEmail || !location) {
//       return res.status(400).json({ error: "Missing required fields" });
//     }

//     const newReport = new Report({
//       imageUrl: req.file.path,
//       detectedClass,
//       confidence: parseFloat(confidence),
//       userFeedback,
//       userEmail,
//       location, 
//     });

//     await newReport.save();

//     const mailOptions = {
//       from: ' Hazwaste@example.com>',
//       to: userEmail,
//       subject: "Report Submission Confirmation",
//       text: `Thank you for your report!\n\nDetected Class: ${detectedClass}\nConfidence: ${confidence}%\nLocation: ${location}\nYour Feedback: ${userFeedback}`,
//       html: `
//         <p>Thank you for your report!</p>
//         <ul>
//           <li><b>Detected Class:</b> ${detectedClass}</li>
//           <li><b>Confidence:</b> ${confidence}%</li>
//           <li><b>Location:</b> ${location}</li>
//           <li><b>Your Feedback:</b> ${userFeedback}</li>
//         </ul>
//       `,
//     };

//     await transporter.sendMail(mailOptions);

//     res.json({ message: "Report submitted successfully and email sent" });
//   } catch (error) {
//     console.error("Error:", error);
//     res.status(500).json({ error: "Internal Server Error" });
//   }
// });

// router.get('/', async (req, res) => {
//   try {
//     const reports = await Report.find().sort({ created_at: -1 });
//     res.status(200).json(reports);
//   } catch (error) {
//     res.status(500).json({ message: 'Error fetching reports', error });
//   }
// });

// module.exports = router;












const express = require("express");
const multer = require("multer");
const cloudinary = require("cloudinary").v2;
const { CloudinaryStorage } = require("multer-storage-cloudinary");
const nodemailer = require("nodemailer");
const dotenv = require("dotenv");
const Report = require("../models/Report");

dotenv.config();

const router = express.Router();


cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: "uploads",
    format: async (req, file) => "png", 
    public_id: (req, file) => Date.now(),
  },
});

const upload = multer({ storage });

const transporter = nodemailer.createTransport({
  host: "smtp.mailtrap.io",
  port: 2525,
  auth: {
    user: process.env.MAILTRAP_USER,
    pass: process.env.MAILTRAP_PASS,
  },
});

router.post("/submit", upload.single("image"), async (req, res) => {
  try {
    const { detectedClass, confidence, userFeedback, userEmail, location } = req.body;

    if (!req.file || !detectedClass || !confidence || !userEmail || !location) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const newReport = new Report({
      imageUrl: req.file.path, 
      detectedClass,
      confidence: parseFloat(confidence),
      userFeedback,
      userEmail,
      location,
    });

    await newReport.save();

    const mailOptions = {
      from: "Hazwaste@example.com",
      to: userEmail,
      subject: "Report Submission Confirmation",
      html: `
        <p>Thank you for your report!</p>
        <ul>
          <li><b>Detected Class:</b> ${detectedClass}</li>
          <li><b>Confidence:</b> ${confidence}%</li>
          <li><b>Location:</b> ${location}</li>
          <li><b>Your Feedback:</b> ${userFeedback}</li>
        </ul>
      `,
    };

    await transporter.sendMail(mailOptions);

    res.json({ message: "Report submitted successfully and email sent" });
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

router.get("/reports", async (req, res) => {
  try {
    const reports = await Report.find().sort({ created_at: -1 });
    res.status(200).json(reports);
  } catch (error) {
    res.status(500).json({ message: "Error fetching reports", error });
  }
});


router.post("/", upload.single("image"), async (req, res) => {
  try {
    const { detectedClass, confidence, userFeedback, userEmail, location } = req.body;

    if (!req.file || !detectedClass || !confidence || !userFeedback || !userEmail || !location) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const imageUrl = req.file.path;

    const newReport = new Report({
      imageUrl,
      detectedClass,
      confidence,
      userFeedback,
      userEmail,
      location,
    });

    await newReport.save();

    const transporter = nodemailer.createTransport({
      host: "smtp.mailtrap.io",
      port: 2525,
      auth: {
        user: process.env.MAILTRAP_USER,
        pass: process.env.MAILTRAP_PASS,
      },
    });

    await transporter.sendMail({
      from: '"Hazwaste" <hazwaste@gmail.com>',
      to: userEmail,
      subject: "New Waste Report",
      text: `User ${userEmail} \nLocation: ${location}\nFeedback: ${userFeedback}`,
    });

    res.status(201).json({ message: "Report submitted and email sent!", imageUrl });
  } catch (error) {
    console.error("Server error:", error);
    res.status(500).json({ error: error.message });
  }
});



router.put("/resolve/:id", async (req, res) => {
  try {
    const report = await Report.findById(req.params.id);
    if (!report) {
      return res.status(404).json({ message: "Report not found" });
    }

    
    report.status = "Success";
    await report.save();

   
    const mailOptions = {
      from: "Hazwaste@example.com",
      to: report.userEmail,
      subject: "Report Resolved",
      html: `
        <p>Dear user,</p>
        <p>Your report regarding <strong>${report.detectedClass}</strong> at <strong>${report.location}</strong> has been successfully resolved.</p>
        <p>Thank you for your contribution!</p>
      `,
    };

    await transporter.sendMail(mailOptions);

    res.json({ message: "Report marked as success and email sent" });
  } catch (error) {
    console.error("Error resolving report:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
});


router.put("/archive/:id", async (req, res) => {
  try {
    const { feedback } = req.body;
    if (!feedback) {
      return res.status(400).json({ message: "Feedback is required for archiving." });
    }

    const report = await Report.findById(req.params.id);
    if (!report) {
      return res.status(404).json({ message: "Report not found." });
    }

    report.status = "Archived";
    report.archiveFeedback = feedback;
    await report.save();

    const mailOptions = {
      from: "Hazwaste@example.com",
      to: report.userEmail,
      subject: "Report Archived Notification",
      html: `
        <p>Hello,</p>
        <p>Your report regarding <strong>${report.detectedClass}</strong> at <strong>${report.location}</strong> has been archived.</p>
        <p><strong>Reason:</strong> ${feedback}</p>
        <p>Thank you for your contribution.</p>
      `,
    };

    await transporter.sendMail(mailOptions);

    res.json({ message: "Report archived successfully and email notification sent." });
  } catch (error) {
    console.error("Error archiving report:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
});


module.exports = router;
