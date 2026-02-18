'use client';
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { User } from "../models/user.model.js";
// import { Invite } from "../models/invite.model.js";

// import { User } from "../models/user.model";
const createToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" });
export const register = async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password)
        return res.status(400).json({ message: "Missing fields" });
    const existing = await User.findOne({ email });
    if (existing)
        return res.status(400).json({ message: "User already exists" });
    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({ email, password: hashed });
    const token = createToken(user._id.toString());
    res
        .cookie("token", token, { httpOnly: true })
        .json({ message: "Registered" });
};
export const login = async (req, res) => {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user)
        return res.status(401).json({ message: "Invalid credentials" });
    const match = await bcrypt.compare(password, user.password);
    if (!match)
        return res.status(401).json({ message: "Invalid credentials" });
    const token = createToken(user._id.toString());
    res
        .cookie("token", token, { httpOnly: true })
        .json({ message: "Logged in" });
};
export const logout = (_, res) => {
    res.clearCookie("token").json({ message: "Logged out" });
};
//# sourceMappingURL=auth.controller.js.map





// export const registerWithInvite = async (
//     req: Request,
//     res: Response
// ) => {
//     const { token, password } = req.body;

//     const invite = await Invite.findOne({ token, used: false });

//     if (!invite || invite.expiresAt < new Date()) {
//         return res.status(400).json({ message: "Invalid or expired invite" });
//     }

//     const existing = await User.findOne({ email: invite.email });
//     if (existing) {
//         return res.status(400).json({ message: "User already exists" });
//     }

//     const hashed = await bcrypt.hash(password, 10);

//     const user = await User.create({
//         email: invite.email,
//         password: hashed,
//         role: invite.role
//     });

//     invite.used = true;
//     await invite.save();

//     const tokenJwt = createToken(
//         user._id.toString(),
//         user.role
//     );

//     res
//         .cookie("token", tokenJwt, { httpOnly: true })
//         .json({ message: "Registered via invite" });    
// };
