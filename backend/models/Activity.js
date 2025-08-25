const mongoose = require('mongoose');

const activitySchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    date: {
        type: Date,
        default: Date.now
    },
    steps: {
        type: Number,
        default: 0
    },
    workouts: [{
        type: {
            type: String,
            enum: ['cardio', 'strength', 'yoga', 'other']
        },
        duration: Number,
        calories: Number,
        notes: String
    }],
    distance: {
        type: Number,
        default: 0
    },
    caloriesBurned: {
        type: Number,
        default: 0
    }
});

module.exports = mongoose.model('Activity', activitySchema);