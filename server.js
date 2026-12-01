const express = require('express');
const mongoose = require('mongoose');
const reportRoutes = require('./routes/reportRoutes');

const app = express();
const PORT = process.env.PORT || 3000;
const DB_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/phishnetDB';

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(express.static(__dirname + '/public'));

app.use('/api/reports', reportRoutes);

mongoose.connect(DB_URI)
  .then(() => {
    console.log('MongoDB connected: phishnetDB');
    app.listen(PORT, () => console.log(`PhishNet running at http://localhost:${PORT}`));
  })
  .catch((err) => {
    console.error('MongoDB connection failed:', err.message);
    process.exit(1);
  });
