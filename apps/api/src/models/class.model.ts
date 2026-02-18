import mongoose from "mongoose";

const classSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    description: String,
    trainerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    startTime: {
        type: Date,
        required: true
    },
    endTime: {
        type: Date,
        required: true
    },
    capacity: {
        type: Number,
        default: 20
    },
    bookedCount: {
        type: Number,
        default: 0
    },
    location: String,
    recurring: {
        isRecurring: { type: Boolean, default: false },
        pattern: { type: String, enum: ['daily', 'weekly', 'monthly'] },
        endDate: Date
    },
    isActive: {
        type: Boolean,
        default: true
    },
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    }
}, { timestamps: true });

export const Class = mongoose.model('Class', classSchema);