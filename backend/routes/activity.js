const express = require('express');
const { getActivities, addActivity, addWorkout, getWeeklyStats } = require('../controllers/activityController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.use(protect);

router.get('/', getActivities);
router.post('/add', addActivity);
router.post('/workout', addWorkout);
router.get('/weekly', getWeeklyStats);

module.exports = router;