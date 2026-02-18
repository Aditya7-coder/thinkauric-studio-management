import { Request, Response } from "express";
import { Checkin } from "../models/checkin.model";
import { User } from "../models/user.model";

interface AuthRequest extends Request {
    user?: {
        id: string;
        role: string;
        email: string;
    };
}

// Manual check-in by admin
export const manualCheckin = async (req: AuthRequest, res: Response) => {
    try {
        const { memberId } = req.params;

        // Verify member exists
        const member = await User.findById(memberId);
        if (!member) {
            return res.status(404).json({
                success: false,
                message: 'Member not found'
            });
        }

        // Create check-in record
        const checkin = await Checkin.create({
            memberId,
            gymId: member.gymId || '677777777777777777777777',
            method: 'manual',
            verified: true,
            metadata: {
                checkedInBy: req.user?.id,
                checkedInByEmail: req.user?.email
            }
        });

        res.json({
            success: true,
            checkin,
            message: `${member.firstName} ${member.lastName} checked in successfully`
        });

    } catch (error) {
        console.error('Check-in error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to check in member'
        });
    }
};

// QR code check-in
export const qrCheckin = async (req: AuthRequest, res: Response) => {
    try {
        const { qrData } = req.body;

        // Parse QR data (expected format: { memberId: string, timestamp: string })
        let memberId;
        try {
            const parsed = JSON.parse(qrData);
            memberId = parsed.memberId || parsed.id;
        } catch {
            // If QR data is just memberId
            memberId = qrData;
        }

        const member = await User.findById(memberId);
        if (!member) {
            return res.status(404).json({
                success: false,
                message: 'Invalid QR code'
            });
        }

        const checkin = await Checkin.create({
            memberId,
            gymId: member.gymId || '677777777777777777777777',
            method: 'qr',
            verified: true
        });

        res.json({
            success: true,
            checkin,
            message: `Welcome, ${member.firstName}!`
        });

    } catch (error) {
        console.error('QR check-in error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to process QR check-in'
        });
    }
};

// Get today's check-ins (for admin)
export const getTodayCheckins = async (req: AuthRequest, res: Response) => {
    try {
        const startOfDay = new Date();
        startOfDay.setHours(0, 0, 0, 0);

        const endOfDay = new Date();
        endOfDay.setHours(23, 59, 59, 999);

        const checkins = await Checkin.find({
            checkinTime: { $gte: startOfDay, $lte: endOfDay }
        })
            .populate('memberId', 'firstName lastName email')
            .sort({ checkinTime: -1 });

        res.json({
            success: true,
            checkins,
            total: checkins.length
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to fetch check-ins'
        });
    }
};

// Get member's check-in history
export const getMyCheckins = async (req: AuthRequest, res: Response) => {
    try {
        const checkins = await Checkin.find({ memberId: req.user?.id })
            .sort({ checkinTime: -1 })
            .limit(50);

        res.json({
            success: true,
            checkins
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to fetch check-in history'
        });
    }
};