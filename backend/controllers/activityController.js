const Activity = require('../models/Activity');

exports.getActivities = async (req, res) => {
    try {
        const activities = await Activity.find({ userId: req.user._id })
            .sort({ date: -1 })
            .limit(30);
        
        res.json(activities);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

exports.addActivity = async (req, res) => {
    try {
        const { steps, distance, caloriesBurned } = req.body;
        
        // Find today's activity or create a new one
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        let activity = await Activity.findOne({
            userId: req.user._id,
            date: { $gte: today }
        });
        
        if (!activity) {
            activity = new Activity({
                userId: req.user._id,
                steps: 0,
                distance: 0,
                caloriesBurned: 0
            });
        }
        
        // Update activity
        if (steps) activity.steps += steps;
        if (distance) activity.distance += distance;
        if (caloriesBurned) activity.caloriesBurned += caloriesBurned;
        
        await activity.save();
        res.json(activity);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

exports.addWorkout = async (req, res) => {
    try {
        const { type, duration, calories, notes } = req.body;
        
        // Find today's activity or create a new one
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        let activity = await Activity.findOne({
            userId: req.user._id,
            date: { $gte: today }
        });
        
        if (!activity) {
            activity = new Activity({ userId: req.user._id });
        }
        
        // Add workout
        activity.workouts.push({
            type,
            duration,
            calories,
            notes
        });
        
        // Update calories burned
        if (calories) activity.caloriesBurned += calories;
        
        await activity.save();
        res.json(activity);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

exports.getWeeklyStats = async (req, res) => {
    try {
        const weekStart = new Date();
        weekStart.setDate(weekStart.getDate() - 7);
        
        const activities = await Activity.find({
            userId: req.user._id,
            date: { $gte: weekStart }
        });
        
        const weeklyStats = {
            totalSteps: activities.reduce((sum, activity) => sum + activity.steps, 0),
            totalDistance: activities.reduce((sum, activity) => sum + activity.distance, 0),
            totalCaloriesBurned: activities.reduce((sum, activity) => sum + activity.caloriesBurned, 0),
            workoutCount: activities.reduce((sum, activity) => sum + activity.workouts.length, 0)
        };
        
        res.json(weeklyStats);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};