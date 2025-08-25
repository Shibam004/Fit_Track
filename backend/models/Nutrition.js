const mongoose = require('mongoose');

const nutritionSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    date: {
        type: Date,
        default: Date.now
    },
    meals: [{
        name: String,
        calories: Number,
        protein: Number,
        carbs: Number,
        fat: Number,
        time: {
            type: String,
            enum: ['breakfast', 'lunch', 'dinner', 'snack']
        }
    }],
    water: {
        type: Number,
        default: 0
    },
    totalCalories: {
        type: Number,
        default: 0
    },
    totalProtein: {
        type: Number,
        default: 0
    },
    totalCarbs: {
        type: Number,
        default: 0
    },
    totalFat: {
        type: Number,
        default: 0
    }
});

module.exports = mongoose.model('Nutrition', nutritionSchema);