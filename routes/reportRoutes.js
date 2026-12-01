const express = require('express');
const router = express.Router();
const { listReports, submitReport } = require('../controllers/reportController');

router.get('/', listReports);
router.post('/', submitReport);

module.exports = router;
