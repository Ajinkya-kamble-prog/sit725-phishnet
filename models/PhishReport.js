const mongoose = require('mongoose');

const phishReportSchema = new mongoose.Schema({
  reporterEmail: { type: String, required: true, trim: true },
  emailSubject:  { type: String, required: true, trim: true },
  suspiciousUrl: { type: String, required: true, trim: true },
  threatLevel:   { type: String, enum: ['low', 'medium', 'high'], default: 'medium' },
  status:        { type: String, enum: ['pending', 'verified', 'false-alarm'], default: 'pending' },
  reportedAt:    { type: Date, default: Date.now }
});

module.exports = mongoose.model('PhishReport', phishReportSchema);
