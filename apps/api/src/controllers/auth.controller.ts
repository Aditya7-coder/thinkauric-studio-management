import { Request, Response } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { User } from "../models/user.model";
import { AuthRequest } from "../middleware/auth.middleware";
import { Invite } from "../models/invite.model";


const createToken = (id: string, role: string, email: string) =>
    jwt.sign(
        { id, role, email },
        process.env.JWT_SECRET as string,
        { expiresIn: "7d" }
    );

export const me = async (req: AuthRequest, res: Response) => {
    if (!req.user) {
        return res.status(401).json({ message: "Not authenticated" });
    }

    const user = await User.findById(req.user.id).select("-password");
    res.json(user);
};

export const register = async (req: Request, res: Response) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ message: "Missing fields" });
    }

    const existing = await User.findOne({ email });
    if (existing) {
        return res.status(409).json({ message: "User already exists" });
    }

    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({ email, password: hashed });

    const token = createToken(
        user._id.toString(),
        user.role,
        user.email
    );

    res
        .cookie("token", token, { httpOnly: true })
        .json({ message: "Registered" });
};

// export const login = async (req: Request, res: Response) => {
//     const { email, password } = req.body;

//     const user = await User.findOne({ email });
//     if (!user) {
//         return res.status(401).json({ message: "Invalid credentials" });
//     }

//     const match = await bcrypt.compare(password, user.password);
//     if (!match) {
//         return res.status(401).json({ message: "Invalid credentials" });
//     }

//     const token = createToken(
//         user._id.toString(),
//         user.role
//     );

//     res
//         .cookie("token", token, { httpOnly: true })
//         .json({ message: "Logged in" });
// };

// export const logout = (_: Request, res: Response) => {
//     res.clearCookie("token").json({ message: "Logged out" });
// };


// export const login = async (req: Request, res: Response) => {
//     try {
//         const { email, password } = req.body;

//         // Validate input
//         if (!email || !password) {
//             return res.status(400).json({ message: "Email and password are required" });
//         }

//         const user = await User.findOne({ email });
//         if (!user) {
//             return res.status(401).json({ message: "Invalid credentials" });
//         }

//         // ADD THIS CHECK: Ensure user has a password
//         if (!user.password) {
//             return res.status(401).json({ message: "Invalid credentials" });
//         }

//         // Now compare - this should work
//         const match = await bcrypt.compare(password, user.password);
//         if (!match) {
//             return res.status(401).json({ message: "Invalid credentials" });
//         }

//         const token = createToken(
//             user._id.toString(),
//             user.role
//         );

//         res
//             .cookie("token", token, { httpOnly: true })
//             .json({ message: "Logged in" });

//     } catch (error) {
//         console.error('Login error:', error);
//         return res.status(500).json({ message: "Internal server error" });
//     }
// };


export const login = async (req: Request, res: Response) => {
    try {
        const { email, password } = req.body;

        // Validate input
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required"
            });
        }

        const user = await User.findOne({ email });
        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Invalid credentials"
            });
        }

        // Ensure user has a password
        if (!user.password) {
            return res.status(401).json({
                success: false,
                message: "Invalid credentials"
            });
        }

        // Compare password
        const match = await bcrypt.compare(password, user.password);
        if (!match) {
            return res.status(401).json({
                success: false,
                message: "Invalid credentials"
            });
        }

        // Create token
        const token = jwt.sign(
            {
                id: user._id.toString(),
                role: user.role,
                email: user.email
            },
            process.env.JWT_SECRET as string,
            { expiresIn: "7d" }
        );

        // Prepare user response (without sensitive data)
        const userResponse = {
            _id: user._id,
            email: user.email,
            firstName: user.firstName,
            lastName: user.lastName,
            name: `${user.firstName || ''} ${user.lastName || ''}`.trim() || user.email,
            role: user.role,
            isActive: user.isActive,
            emailVerified: user.emailVerified,
            phone: user.phone,
            products: user.products || [],
            signedUpViaForm: user.signedUpViaForm
        };

        // Set HTTP-only cookie for browser
        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
        });

        // Also return token and user data in response body for frontend storage
        res.json({
            success: true,
            message: "Logged in successfully",
            token: token, // For frontend to store in localStorage
            user: userResponse // User data for frontend
        });

    } catch (error) {
        console.error('Login error:', error);
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};



export const logout = (req: any, res: any) => {
    res.clearCookie("token", {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
    });

    return res.status(200).json({ message: "Logged out successfully" });
};



export const registerWithInvite = async (
    req: Request,
    res: Response
) => {
    console.log("REGISTER INVITE BODY:", req.body);
    const { token, password } = req.body;
    console.log("TOKEN RECEIVED:", token);
    const invite = await Invite.findOne({ token, used: false });
    console.log("INVITE FOUND:", invite);
    if (!invite || invite.expiresAt < new Date()) {
        return res.status(400).json({ message: "Invalid or expired invite" });
    }

    const existing = await User.findOne({ email: invite.email });
    if (existing) {
        return res.status(400).json({ message: "User already exists" });
    }

    const hashed = await bcrypt.hash(password, 10);

    const user = await User.create({
        email: invite.email,
        password: hashed,
        role: invite.role
    });

    invite.used = true;
    await invite.save();

    const tokenJwt = createToken(
        user._id.toString(),
        user.role
    );

    res
        .cookie("token", tokenJwt, { httpOnly: true })
        .json({ message: "Registered via invite" });
};
