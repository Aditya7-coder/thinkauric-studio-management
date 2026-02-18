

//new updated one 

import mongoose, { Schema, Document } from 'mongoose';
import {
    ProductType,
    DurationType,
    BillingType,
    BillingInterval,
} from './product.enums';

export interface IProduct extends Document {
    name: string;
    description?: string;
    price: number;
    type: ProductType;
    duration: DurationType;
    billingType: BillingType;
    billingInterval?: BillingInterval;
    isActive: boolean;
    createdBy: mongoose.Types.ObjectId;
    updatedBy: mongoose.Types.ObjectId;
    createdAt: Date;
    updatedAt: Date;
}

const ProductSchema = new Schema<IProduct>(
    {
        name: {
            type: String,
            required: [true, 'Product name is required'],
            trim: true,
        },
        description: {
            type: String,
            default: '',
        },
        price: {
            type: Number,
            required: [true, 'Price is required'],
            min: [0, 'Price cannot be negative'],
        },
        type: {
            type: String,
            required: [true, 'Product type is required'],
            enum: {
                values: Object.values(ProductType),
                message: `Type must be: ${Object.values(ProductType).join(', ')}`,
            },
        },
        duration: {
            type: String,
            required: [true, 'Duration is required'],
            enum: {
                values: Object.values(DurationType),
                message: `Duration must be: ${Object.values(DurationType).join(', ')}`,
            },
            default: 'ongoing',
        },
        billingType: {
            type: String,
            required: [true, 'Billing type is required'],
            enum: {
                values: Object.values(BillingType),
                message: `Billing must be: ${Object.values(BillingType).join(', ')}`,
            },
        },
        billingInterval: {
            type: String,
            enum: Object.values(BillingInterval),
            required: function () {
                return this.billingType === BillingType.RECURRING;
            },
        },
        isActive: {
            type: Boolean,
            default: true,
        },
        createdBy: {
            type: Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        updatedBy: {
            type: Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
    },
    {
        timestamps: true,
    }
);

// Simple indexes
ProductSchema.index({ name: 1 });
ProductSchema.index({ type: 1, isActive: 1 });
ProductSchema.index({ createdBy: 1 });

// FIXED pre-save middleware (or remove it completely)
// ProductSchema.pre('save', function (next: Function) {
//     // Set updatedBy to createdBy if not set
//     if (!this.updatedBy && this.createdBy) {
//         this.updatedBy = this.createdBy;
//     }
//     next();
// });

export default mongoose.model<IProduct>('Product', ProductSchema);