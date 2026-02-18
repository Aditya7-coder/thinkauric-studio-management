import mongoose from "mongoose";

const checkinSchema = new mongoose.Schema({
    memberId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    gymId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Gym',
        required: true
    },
    checkinTime: {
        type: Date,
        default: Date.now
    },
    method: {
        type: String,
        enum: ['manual', 'qr', 'api'],
        default: 'manual'
    },
    verified: {
        type: Boolean,
        default: true
    },
    metadata: {
        type: Object
    }
}, { timestamps: true });

export const Checkin = mongoose.model('Checkin', checkinSchema);