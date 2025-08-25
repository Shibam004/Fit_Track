const mongoose = require('mongoose');

const progressSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    date: {
        type: Date,
        default: Date.now
    },
    weight: {
        type: Number,
        required: true
    },
    measurements: {
        chest: Number,
        waist: Number,
        hips: Number,
        arms: Number,
        thighs: Number
    },
    goals: [{
        type: {
            type: String,
            enum: ['weight_loss', 'muscle_gain', 'steps', 'workouts']
        },
        target: Number,
        current: Number,
        timeline: Number, // in weeks
        achieved: {
            type: Boolean,
            default: false
        }
    }],
    notes: String
});

module.exports = mongoose.model('Progress', progressSchema);