// import { Request, Response } from "express";
// import crypto from "crypto";
// import { Invite } from "../models/invite.model";

// export const createInvite = async (req: Request, res: Response) => {
//     const { email, role } = req.body;

//     if (!email || !role) {
//         return res.status(400).json({ message: "Email and role required" });
//     }

//     const token = crypto.randomBytes(32).toString("hex");

//     const invite = await Invite.create({
//         email,
//         role,
//         token,
//         expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 24) // 24h
//     });

//     // For now, just log it (email comes later)
//     console.log(
//         `Invite link: http://localhost:3000/invite/${token}`
//     );

//     res.json({ message: "Invite created" });
// };





// import { Request, Response } from "express";
// import crypto from "crypto";
// import { Invite } from "../models/invite.model";

// export const createInvite = async (req: Request, res: Response) => {
//     const { email, role } = req.body;

//     if (!email || !role) {
//         return res.status(400).json({ message: "Email and role required" });
//     }

//     const token = crypto.randomBytes(32).toString("hex");

//     const invite = await Invite.create({
//         email,
//         role,
//         token,
//         expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 24), // 24h
//     });

//     const inviteUrl = `${process.env.FRONTEND_URL || "http://localhost:3000"}/invite/${token}`;

//     // You can still log it for dev visibility
//     console.log("Invite link:", inviteUrl);

//     return res.status(201).json({
//         message: "Invite created",
//         token,
//         inviteUrl,
//     });
// };





import { Request, Response } from "express";
import crypto from "crypto";
import { Invite } from "../models/invite.model";

export const createInvite = async (req: Request, res: Response) => {
    try {
        const { email, role } = req.body;

        if (!email || !role) {
            return res.status(400).json({ message: "Email and role required" });
        }

        const token = crypto.randomBytes(32).toString("hex");

        const invite = await Invite.create({
            email,
            role,
            token,
            expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 24),
        });

        const inviteUrl = `http://localhost:3000/invite/${token}`;

        console.log("Invite link:", inviteUrl);

        return res.status(201).json({
            message: "Invite created",
            token,
            inviteUrl,
        });
    } catch (err) {
        console.error("Create invite error:", err);
        return res.status(500).json({ message: "Failed to create invite" });
    }
};
