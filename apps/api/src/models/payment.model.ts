import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema(
    {
        memberId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Member",
            required: true,
        },

        membershipId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Membership",
        },

        productId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Product",
            required: true,
        },

        gymId: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
        },

        amountCents: {
            type: Number,
            required: true,
        },

        currency: {
            type: String,
            enum: ["USD", "INR"],
            required: true,
        },

        provider: {
            type: String,
            enum: ["AUTHORIZE_NET"],
            required: true,
        },

        transactionId: {
            type: String,
            required: true,
            unique: true,
        },

        status: {
            type: String,
            enum: ["PENDING", "SUCCESS", "FAILED", "REFUNDED"],
            required: true,
        },

        rawResponse: {
            type: Object,
        },
    },
    { timestamps: true }
);

export const Payment = mongoose.model("Payment", paymentSchema);
