import { Request, Response } from "express";
import { User } from "../models/user.model";

interface AuthRequest extends Request {
    user?: {
        id: string;
        role: string;
        email: string;
    };
}

export const getMyWaivers = async (req: AuthRequest, res: Response) => {
    try {
        const user = await User.findById(req.user?.id)
            .select('waiverAgreed waiverAgreedAt waiverText signedUpViaForm firstName lastName');

        const waivers = [];

        if (user?.waiverAgreed) {
            // Get signup form name if available
            let formName = 'Membership Waiver';
            if (user.signedUpViaForm) {
                try {
                    const SignupForm = require('../models/signup-form.model').default;
                    const form = await SignupForm.findById(user.signedUpViaForm);
                    if (form) formName = form.name;
                } catch (error) {
                    console.log('Form not found');
                }
            }

            waivers.push({
                _id: user._id,
                waiverText: user.waiverText || `LIABILITY WAIVER

I, ${user.firstName} ${user.lastName}, acknowledge that participating in gym activities involves inherent risks. I agree to assume all risks and release the gym from any liability.

By signing this waiver, I confirm that I have read and understood this agreement.

Date: ${new Date(user.waiverAgreedAt || Date.now()).toLocaleDateString()}`,
                signedAt: user.waiverAgreedAt || new Date(),
                formName: formName
            });
        }

        res.json({
            success: true,
            waivers
        });
    } catch (error: any) {
        console.error('Error fetching waivers:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch waivers'
        });
    }
};

export const getCurrentUser = async (req: AuthRequest, res: Response) => {
    try {
        const user = await User.findById(req.user?.id)
            .select('-password')
            .populate('products');

        res.json({
            success: true,
            user
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to fetch user'
        });
    }
};

// export const getUsersByRole = async (req: Request, res: Response) => {
//     try {
//         const { role } = req.query;

//         let query = {};
//         if (role) {
//             query = { role: role };
//         }

//         const users = await User.find(query)
//             .select('_id firstName lastName email role')
//             .sort({ firstName: 1 });

//         res.json({
//             success: true,
//             users: users
//         });
//     } catch (error) {
//         res.status(500).json({
//             success: false,
//             message: 'Failed to fetch users'
//         });
//     }
// };


export const getUsersByRole = async (req: Request, res: Response) => {
    try {
        const { role } = req.query;

        const query = role ? { role } : {};
        const users = await User.find(query)
            .select('_id firstName lastName email role')
            .sort({ firstName: 1 });

        res.json({
            success: true,
            users: users
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to fetch users'
        });
    }
};


export const updateUser = async (req: AuthRequest, res: Response) => {
    try {
        const { firstName, lastName, phone } = req.body;

        const user = await User.findByIdAndUpdate(
            req.user?.id,
            { firstName, lastName, phone },
            { new: true, runValidators: true }
        ).select('-password');

        res.json({
            success: true,
            user
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to update user'
        });
    }
};