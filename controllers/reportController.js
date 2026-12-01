const PhishReport = require('../models/PhishReport');

// GET /api/reports - fetch all reports, newest first
const listReports = async (req, res) => {
  try {
    const allReports = await PhishReport.find({}).sort({ reportedAt: -1 });
    res.status(200).json({ statusCode: 200, data: allReports, message: 'Reports fetched' });
  } catch (err) {
    res.status(500).json({ statusCode: 500, message: err.message });
  }
};

// POST /api/reports - save a new report
const submitReport = async (req, res) => {
  try {
    const { reporterEmail, emailSubject, suspiciousUrl, threatLevel } = req.body;
    if (!reporterEmail || !emailSubject || !suspiciousUrl) {
      return res.status(400).json({ statusCode: 400, message: 'Email, subject and URL are required' });
    }
    const newReport = await PhishReport.create({ reporterEmail, emailSubject, suspiciousUrl, threatLevel });
    res.status(201).json({ statusCode: 201, data: newReport, message: 'Report saved' });
  } catch (err) {
    res.status(400).json({ statusCode: 400, message: err.message });
  }
};

module.exports = { listReports, submitReport };
