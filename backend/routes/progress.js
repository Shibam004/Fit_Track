const express = require('express');
const { getProgress, addProgress, setGoal, updateGoalProgress } = require('../controllers/progressController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.use(protect);

router.get('/', getProgress);
router.post('/', addProgress);
router.post('/goal', setGoal);
router.put('/goal', updateGoalProgress);

module.exports = router;