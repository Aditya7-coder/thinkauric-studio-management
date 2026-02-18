import mongoose, { Schema, Document } from 'mongoose';

export interface ISignupForm extends Document {
    name: string;
    description?: string;
    products: mongoose.Types.ObjectId[];
    waiverText?: string;
    isActive: boolean;
    createdBy: mongoose.Types.ObjectId;
    createdAt: Date;
    updatedAt: Date;
}

const SignupFormSchema = new Schema<ISignupForm>(
    {
        name: {
            type: String,
            required: [true, 'Form name is required'],
            trim: true,
        },
        description: {
            type: String,
            default: '',
        },
        products: [{
            type: Schema.Types.ObjectId,
            ref: 'Product',
            required: true,
        }],
        waiverText: {
            type: String,
            default: '',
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
    },
    {
        timestamps: true,
    }
);

export default mongoose.model<ISignupForm>('SignupForm', SignupFormSchema);