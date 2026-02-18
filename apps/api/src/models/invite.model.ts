import { Schema, model } from "mongoose";

const InviteSchema = new Schema(
    {
        email: { type: String, required: true },
        role: {
            type: String,
            enum: ["ADMIN", "MANAGER", "TRAINER", "MEMBER"],
            required: true
        },
        token: { type: String, required: true, unique: true },
        expiresAt: { type: Date, required: true },
        used: { type: Boolean, default: false }
    },
    { timestamps: true }
);

export const Invite = model("Invite", InviteSchema);
