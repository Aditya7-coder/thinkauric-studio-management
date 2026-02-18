import jwt from 'jsonwebtoken'; // Add this import at the top

import { Request, Response } from "express";
import { User } from "../models/user.model";
import { Invite } from "../models/invite.model";

export const getAllUsers = async (_req: Request, res: Response) => {
    const users = await User.find().select("-password").sort({ createdAt: -1 });
    res.json(users);
};

export const getAllInvites = async (_req: Request, res: Response) => {
    const invites = await Invite.find().sort({ createdAt: -1 });
    res.json(invites);
};


// ADD THIS FUNCTION
// export const impersonateUser = async (req: Request, res: Response) => {
//     try {
//         const { userId } = req.params;
//         const superAdmin = (req as any).user;

//         // Verify requester is admin
//         if ((req as any).user?.role !== 'ADMIN') {
//             return res.status(403).json({
//                 success: false,
//                 message: 'Only admins can impersonate users'
//             });
//         }

//         const user = await User.findById(userId).select('-password');

//         if (!user) {
//             return res.status(404).json({
//                 success: false,
//                 message: 'User not found'
//             });
//         }

//         // Generate JWT token for the target user
//         const token = jwt.sign(
//             {
//                 id: user._id,
//                 role: user.role,
//                 email: user.email
//             },
//             process.env.JWT_SECRET as string,
//             { expiresIn: '1h' }
//         );

//         res.json({
//             success: true,
//             token,
//             user: {
//                 _id: user._id,
//                 email: user.email,
//                 firstName: user.firstName,
//                 lastName: user.lastName,
//                 role: user.role
//             }
//         });
//     } catch (error) {
//         console.error('Impersonation error:', error);
//         res.status(500).json({
//             success: false,
//             message: 'Failed to impersonate user'
//         });
//     }
// };


export const impersonateUser = async (req: Request, res: Response) => {
    try {
        const { userId } = req.params;
        const superAdmin = (req as any).user;

        // 🔴 DOUBLE CHECK: Only SUPER_ADMIN can impersonate
        if (superAdmin.role !== 'SUPER_ADMIN') {
            return res.status(403).json({
                success: false,
                message: 'Only Super Admins can impersonate users'
            });
        }

        // 📝 AUDIT LOG - CRITICAL FOR PRIVACY
        console.log(`🔐 IMPERSONATION: ${superAdmin.email} (SUPER_ADMIN) → User ID: ${userId} at ${new Date().toISOString()}`);

        // Store in database for audit trail
        await AuditLog.create({
            superAdminId: superAdmin.id,
            superAdminEmail: superAdmin.email,
            impersonatedUserId: userId,
            timestamp: new Date(),
            action: 'IMPERSONATE'
        });

        const user = await User.findById(userId).select('-password');

        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }

        // Generate JWT token for the target user
        const token = jwt.sign(
            {
                id: user._id,
                role: user.role,
                email: user.email
            },
            process.env.JWT_SECRET as string,
            { expiresIn: '1h' } // Short expiry for impersonation
        );

        res.json({
            success: true,
            token,
            user: {
                _id: user._id,
                email: user.email,
                firstName: user.firstName,
                lastName: user.lastName,
                role: user.role
            }
        });
    } catch (error) {
        console.error('Impersonation error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to impersonate user'
        });
    }
};