const express = require('express');
const { getNutrition, addMeal, updateWater, getWeeklyNutrition } = require('../controllers/nutritionController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.use(protect);

router.get('/', getNutrition);
router.post('/meal', addMeal);
router.put('/water', updateWater);
router.get('/weekly', getWeeklyNutrition);

module.exports = router;