import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema({
    classId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Class',
        required: true
    },
    memberId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    status: {
        type: String,
        enum: ['booked', 'cancelled', 'attended', 'no-show'],
        default: 'booked'
    },
    bookedAt: {
        type: Date,
        default: Date.now
    },
    checkedIn: {
        type: Boolean,
        default: false
    },
    checkedInAt: Date
}, { timestamps: true });

// Ensure a member can't book same class twice
bookingSchema.index({ classId: 1, memberId: 1 }, { unique: true });

export const Booking = mongoose.model('Booking', bookingSchema);