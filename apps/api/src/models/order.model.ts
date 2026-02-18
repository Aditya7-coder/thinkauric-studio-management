// apps/api/src/models/order.model.ts
import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
    {
        orderNumber: {
            type: String,
            required: true,
            unique: true,
            default: () => `ORD-${Date.now()}-${Math.floor(Math.random() * 1000)}`
        },

        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        signupForm: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "SignupForm"
        },

        products: [{
            product: {
                type: mongoose.Schema.Types.ObjectId,
                ref: "Product",
                required: true
            },
            quantity: {
                type: Number,
                default: 1
            },
            priceAtTime: {
                type: Number,
                required: true
            },
            name: String,
            type: String
        }],

        subtotal: {
            type: Number,
            required: true
        },

        tax: {
            type: Number,
            default: 0
        },

        total: {
            type: Number,
            required: true
        },

        currency: {
            type: String,
            enum: ["USD", "INR"],
            default: "USD"
        },

        // Payment information
        paymentMethod: {
            type: String,
            enum: ["CREDIT_CARD", "DEBIT_CARD", "BANK_TRANSFER"],
            default: "CREDIT_CARD"
        },

        authorizeNetCustomerId: {
            type: String
        },

        authorizeNetPaymentProfileId: {
            type: String
        },

        authorizeNetSubscriptionId: {
            type: String
        },

        // Status
        status: {
            type: String,
            enum: ["PENDING", "PROCESSING", "COMPLETED", "FAILED", "REFUNDED", "CANCELLED"],
            default: "PENDING"
        },

        // Billing information
        billingAddress: {
            street: String,
            city: String,
            state: String,
            postalCode: String,
            country: String
        },

        // Shipping information (if different)
        shippingAddress: {
            street: String,
            city: String,
            state: String,
            postalCode: String,
            country: String
        },

        // Timestamps
        paidAt: Date,
        cancelledAt: Date,
        refundedAt: Date,

        // Metadata
        notes: String,
        metadata: {
            type: Map,
            of: String
        }
    },
    {
        timestamps: true,
        toJSON: { virtuals: true },
        toObject: { virtuals: true }
    }
);

// Virtual for formatted total
orderSchema.virtual('formattedTotal').get(function () {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: this.currency
    }).format(this.total / 100);
});

// Indexes
orderSchema.index({ user: 1, status: 1 });
orderSchema.index({ orderNumber: 1 });
orderSchema.index({ 'authorizeNetCustomerId': 1 });
orderSchema.index({ createdAt: -1 });

export const Order = mongoose.model("Order", orderSchema);