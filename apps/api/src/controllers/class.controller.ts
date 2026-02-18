import { Request, Response } from "express";
import { Class } from "../models/class.model";
import { Booking } from "../models/booking.model";
import { User } from "../models/user.model";

interface AuthRequest extends Request {
    user?: {
        id: string;
        role: string;
        email: string;
    };
}

// Admin: Create class
// export const createClass = async (req: AuthRequest, res: Response) => {
//     try {
//         console.log('📝 Creating new class:', req.body);

//         const { name, description, trainerId, startTime, endTime, capacity, location, recurring } = req.body;

//         const classData = await Class.create({
//             name,
//             description,
//             trainerId,
//             startTime,
//             endTime,
//             capacity: capacity || 20,
//             location,
//             recurring,
//             createdBy: req.user?.id
//         });

//         res.status(201).json({
//             success: true,
//             class: classData
//         });
//     } catch (error) {
//         res.status(500).json({
//             success: false,
//             message: 'Failed to create class'
//         });
//     }
// };

// Admin: Create class
export const createClass = async (req: AuthRequest, res: Response) => {
    try {
        console.log('📝 Creating new class:', req.body);

        const {
            name,
            description,
            trainerId,
            startTime,
            endTime,
            capacity,
            location,
            isRecurring,
            recurrencePattern,
            recurrenceEndDate
        } = req.body;

        // Validate required fields
        if (!name || !trainerId || !startTime || !endTime) {
            return res.status(400).json({
                success: false,
                message: 'Missing required fields: name, trainer, start time, end time'
            });
        }

        const start = new Date(startTime);
        const end = new Date(endTime);

        // 🔴 CRITICAL FIX: Validate class is on same day
        if (start.toDateString() !== end.toDateString()) {
            return res.status(400).json({
                success: false,
                message: 'Class must start and end on the same day'
            });
        }

        // Validate end time is after start time
        if (end <= start) {
            return res.status(400).json({
                success: false,
                message: 'End time must be after start time'
            });
        }

        // Validate minimum duration (30 minutes)
        const durationMinutes = (end.getTime() - start.getTime()) / (1000 * 60);
        if (durationMinutes < 30) {
            return res.status(400).json({
                success: false,
                message: 'Class must be at least 30 minutes long'
            });
        }

        // Validate maximum duration (3 hours)
        if (durationMinutes > 180) {
            return res.status(400).json({
                success: false,
                message: 'Class cannot exceed 3 hours'
            });
        }

        // DEVELOPMENT MODE: Accept mock ObjectIds
        let validTrainerId = trainerId;
        if (process.env.NODE_ENV === 'development') {
            if (trainerId.toString().startsWith('6777')) {
                validTrainerId = trainerId;
                console.log('🎭 Using mock trainer ID:', trainerId);
            }
        }


        // Format recurring data properly
        const recurringData = {
            isRecurring: isRecurring || false,
            pattern: recurrencePattern || 'weekly',
            endDate: recurrenceEndDate ? new Date(recurrenceEndDate) : null
        };

        const classData = await Class.create({
            name,
            description: description || '',
            trainerId,
            startTime: new Date(startTime),
            endTime: new Date(endTime),
            capacity: parseInt(capacity) || 20,
            bookedCount: 0, // ✅ Initialize bookedCount
            location: location || 'Main Gym',
            recurring: recurringData,
            createdBy: req.user?.id,
            isActive: true
        });

        console.log('✅ Class created successfully:', classData._id);

        res.status(201).json({
            success: true,
            class: classData
        });
    } catch (error: any) {
        console.error('❌ Error creating class:', error);
        console.error('❌ Error message:', error.message);
        console.error('❌ Error stack:', error.stack);

        // Handle validation errors
        if (error.name === 'ValidationError') {
            return res.status(400).json({
                success: false,
                message: 'Validation failed',
                errors: Object.values(error.errors).map((err: any) => err.message)
            });
        }

        res.status(500).json({
            success: false,
            message: error.message || 'Failed to create class'
        });
    }
};

// Get all classes (with filters)
export const getClasses = async (req: Request, res: Response) => {
    try {
        const { startDate, endDate, trainerId } = req.query;

        let query: any = {};

        if (startDate && endDate) {
            query.startTime = {
                $gte: new Date(startDate as string),
                $lte: new Date(endDate as string)
            };
        }

        if (trainerId) {
            query.trainerId = trainerId;
        }

        const classes = await Class.find(query)
            .populate('trainerId', 'firstName lastName email')
            .populate('createdBy', 'firstName lastName')
            .sort({ startTime: 1 });

        res.json({
            success: true,
            classes
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to fetch classes'
        });
    }
};

// Member: Book a class
export const bookClass = async (req: AuthRequest, res: Response) => {
    try {
        const { classId } = req.params;
        const memberId = req.user?.id;

        // Check if class exists and has capacity
        const classData = await Class.findById(classId);
        if (!classData) {
            return res.status(404).json({
                success: false,
                message: 'Class not found'
            });
        }

        if (classData.bookedCount >= classData.capacity) {
            return res.status(400).json({
                success: false,
                message: 'Class is full'
            });
        }

        // Check if already booked
        const existingBooking = await Booking.findOne({ classId, memberId });
        if (existingBooking) {
            return res.status(400).json({
                success: false,
                message: 'Already booked this class'
            });
        }

        // Create booking
        const booking = await Booking.create({
            classId,
            memberId,
            status: 'booked'
        });

        // Increment booked count
        classData.bookedCount += 1;
        await classData.save();

        res.status(201).json({
            success: true,
            booking
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to book class'
        });
    }
};

// Trainer: Get my assigned classes
export const getMyTrainerClasses = async (req: AuthRequest, res: Response) => {
    try {
        const trainerId = req.user?.id;

        const classes = await Class.find({
            trainerId,
            startTime: { $gte: new Date() }
        })
            .sort({ startTime: 1 });

        res.json({
            success: true,
            classes
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to fetch your classes'
        });
    }
};

// Member: Get my bookings
export const getMyBookings = async (req: AuthRequest, res: Response) => {
    try {
        const memberId = req.user?.id;

        const bookings = await Booking.find({ memberId })
            .populate({
                path: 'classId',
                populate: { path: 'trainerId', select: 'firstName lastName' }
            })
            .sort({ createdAt: -1 });

        res.json({
            success: true,
            bookings
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to fetch your bookings'
        });
    }
};