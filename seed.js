const mongoose = require('mongoose');
const PhishReport = require('./models/PhishReport');

const DB_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/phishnetDB';

const sampleReports = [
  {
    reporterEmail: 'student.one@deakin.edu.au',
    emailSubject: 'URGENT: Your Deakin password expires today',
    suspiciousUrl: 'http://deakin-login-reset.co/verify',
    threatLevel: 'high',
    status: 'verified'
  },
  {
    reporterEmail: 'lab.assistant@deakin.edu.au',
    emailSubject: 'Your parcel is on hold - pay $2.99 customs fee',
    suspiciousUrl: 'http://auspost-track-parcel.info/pay',
    threatLevel: 'medium',
    status: 'pending'
  },
  {
    reporterEmail: 'student.two@deakin.edu.au',
    emailSubject: 'Scholarship approved - confirm bank details',
    suspiciousUrl: 'http://deakin-scholarship-portal.net/claim',
    threatLevel: 'high',
    status: 'pending'
  },
  {
    reporterEmail: 'it.helpdesk.user@deakin.edu.au',
    emailSubject: 'Microsoft 365 storage full - upgrade now',
    suspiciousUrl: 'http://office365-storage-upgrade.com/login',
    threatLevel: 'medium',
    status: 'verified'
  },
  {
    reporterEmail: 'student.three@deakin.edu.au',
    emailSubject: 'Library fine reminder',
    suspiciousUrl: 'https://library.deakin.edu.au/account',
    threatLevel: 'low',
    status: 'false-alarm'
  }
];

(async () => {
  try {
    await mongoose.connect(DB_URI);
    await PhishReport.deleteMany({});
    const inserted = await PhishReport.insertMany(sampleReports);
    console.log(`Seeded ${inserted.length} phishing reports into phishnetDB`);
  } catch (err) {
    console.error('Seeding failed:', err.message);
  } finally {
    await mongoose.disconnect();
  }
})();
