const mongoose = require("mongoose");

const ConfirmedReportSchema = new mongoose.Schema({
  reportId: { type: mongoose.Schema.Types.ObjectId, ref: "Report", required: true },
  userEmail: { type: String, required: true },
  location: { type: String, required: true },
  userFeedback: { type: String },
  confirmedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("ConfirmedReport", ConfirmedReportSchema);
