const mongoose = require("mongoose");

const ReportSchema = new mongoose.Schema({
  imageUrl: String,
  detectedClass: String,
  confidence: Number,
  userFeedback: String,
  userEmail: String,
  location: String,
  status: { type: String, default: "Pending" }, 
  reportedAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Report", ReportSchema);
