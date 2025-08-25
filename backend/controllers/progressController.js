const Progress = require('../models/Progress');

exports.getProgress = async (req, res) => {
    try {
        const progress = await Progress.find({ userId: req.user._id })
            .sort({ date: -1 })
            .limit(30);
        
        res.json(progress);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

exports.addProgress = async (req, res) => {
    try {
        const { weight, measurements, notes } = req.body;
        
        const progress = new Progress({
            userId: req.user._id,
            weight,
            measurements,
            notes
        });
        
        await progress.save();
        res.json(progress);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

exports.setGoal = async (req, res) => {
    try {
        const { type, target, timeline } = req.body;
        
        // Find latest progress entry
        let progress = await Progress.findOne({ userId: req.user._id })
            .sort({ date: -1 });
        
        if (!progress) {
            progress = new Progress({ userId: req.user._id });
        }
        
        // Add or update goal
        const existingGoalIndex = progress.goals.findIndex(goal => goal.type === type);
        
        if (existingGoalIndex !== -1) {
            progress.goals[existingGoalIndex].target = target;
            progress.goals[existingGoalIndex].timeline = timeline;
            progress.goals[existingGoalIndex].achieved = false;
        } else {
            progress.goals.push({
                type,
                target,
                current: 0,
                timeline,
                achieved: false
            });
        }
        
        await progress.save();
        res.json(progress);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

exports.updateGoalProgress = async (req, res) => {
    try {
        const { type, current } = req.body;
        
        // Find latest progress entry
        let progress = await Progress.findOne({ userId: req.user._id })
            .sort({ date: -1 });
        
        if (!progress) {
            return res.status(404).json({ message: 'No progress found' });
        }
        
        // Update goal progress
        const goal = progress.goals.find(goal => goal.type === type);
        
        if (!goal) {
            return res.status(404).json({ message: 'Goal not found' });
        }
        
        goal.current = current;
        
        // Check if goal is achieved
        if (goal.current >= goal.target) {
            goal.achieved = true;
        }
        
        await progress.save();
        res.json(progress);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};