const Nutrition = require('../models/Nutrition');

exports.getNutrition = async (req, res) => {
    try {
        const nutrition = await Nutrition.find({ userId: req.user._id })
            .sort({ date: -1 })
            .limit(7);
        
        res.json(nutrition);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

exports.addMeal = async (req, res) => {
    try {
        const { name, calories, protein, carbs, fat, time } = req.body;
        
        // Find today's nutrition or create a new one
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        let nutrition = await Nutrition.findOne({
            userId: req.user._id,
            date: { $gte: today }
        });
        
        if (!nutrition) {
            nutrition = new Nutrition({ userId: req.user._id });
        }
        
        // Add meal
        nutrition.meals.push({
            name,
            calories: calories || 0,
            protein: protein || 0,
            carbs: carbs || 0,
            fat: fat || 0,
            time
        });
        
        // Update totals
        nutrition.totalCalories += calories || 0;
        nutrition.totalProtein += protein || 0;
        nutrition.totalCarbs += carbs || 0;
        nutrition.totalFat += fat || 0;
        
        await nutrition.save();
        res.json(nutrition);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

exports.updateWater = async (req, res) => {
    try {
        const { amount } = req.body;
        
        // Find today's nutrition or create a new one
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        let nutrition = await Nutrition.findOne({
            userId: req.user._id,
            date: { $gte: today }
        });
        
        if (!nutrition) {
            nutrition = new Nutrition({ userId: req.user._id });
        }
        
        // Update water intake
        nutrition.water += amount;
        
        await nutrition.save();
        res.json(nutrition);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

exports.getWeeklyNutrition = async (req, res) => {
    try {
        const weekStart = new Date();
        weekStart.setDate(weekStart.getDate() - 7);
        
        const nutrition = await Nutrition.find({
            userId: req.user._id,
            date: { $gte: weekStart }
        });
        
        const weeklyStats = {
            totalCalories: nutrition.reduce((sum, day) => sum + day.totalCalories, 0),
            totalProtein: nutrition.reduce((sum, day) => sum + day.totalProtein, 0),
            totalCarbs: nutrition.reduce((sum, day) => sum + day.totalCarbs, 0),
            totalFat: nutrition.reduce((sum, day) => sum + day.totalFat, 0),
            totalWater: nutrition.reduce((sum, day) => sum + day.water, 0),
            averageCalories: Math.round(nutrition.reduce((sum, day) => sum + day.totalCalories, 0) / 7)
        };
        
        res.json(weeklyStats);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};