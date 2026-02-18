







// import mongoose, { Schema, Document } from 'mongoose';

// export interface IUser extends Document {
//     // Core required fields
//     email: string;
//     password: string;
//     role: 'ADMIN' | 'MANAGER' | 'TRAINER' | 'MEMBER';

//     // Optional personal info fields
//     firstName?: string;
//     lastName?: string;
//     phone?: string;

//     // Status fields
//     isActive: boolean;
//     emailVerified: boolean;

//     // Additional fields for your system
//     membership?: mongoose.Types.ObjectId; // Reference to active membership
//     products: mongoose.Types.ObjectId[]; // Array of purchased products
//     checkoutSessionId?: string; // For payment tracking


//     // NEW FIELDS FOR SIGNUP FORMS:
//     waiverAgreed?: boolean; // Did they agree to waiver?
//     waiverAgreedAt?: Date; // When did they agree?
//     signedUpViaForm?: mongoose.Types.ObjectId; // Which form did they use?
//     waiverText?: string; // Store the waiver text they agreed to

//     // Timestamps (added automatically)
//     createdAt: Date;
//     updatedAt: Date;
// }

// const UserSchema = new Schema<IUser>({
//     // Core required fields
//     email: {
//         type: String,
//         required: [true, 'Email is required'],
//         unique: true,
//         lowercase: true,
//         trim: true,
//         match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email']
//     },

//     password: {
//         type: String,
//         required: [true, 'Password is required'],
//         minlength: [6, 'Password must be at least 6 characters']
//     },

//     role: {
//         type: String,
//         enum: ['ADMIN', 'MANAGER', 'TRAINER', 'MEMBER'],
//         default: 'MEMBER'
//     },

//     // Optional personal info
//     firstName: {
//         type: String,
//         trim: true
//     },

//     lastName: {
//         type: String,
//         trim: true
//     },

//     phone: {
//         type: String,
//         trim: true
//     },

//     // Status fields
//     isActive: {
//         type: Boolean,
//         default: true
//     },

//     emailVerified: {
//         type: Boolean,
//         default: false
//     },

//     // Additional fields for your system
//     membership: {
//         type: Schema.Types.ObjectId,
//         ref: 'Membership',
//         default: null
//     },

//     products: [{
//         type: Schema.Types.ObjectId,
//         ref: 'Product',
//         default: []
//     }],

//     checkoutSessionId: {
//         type: String,
//         default: null
//     }

// }, {
//     timestamps: true // This automatically adds createdAt and updatedAt
// });

// // Optional: Add index for faster queries
// UserSchema.index({ email: 1 });

// export const User = mongoose.model<IUser>('User', UserSchema);




import mongoose, { Schema, Document } from 'mongoose';

export interface IUser extends Document {
    // Core required fields
    email: string;
    password: string;
    role: 'ADMIN' | 'MANAGER' | 'TRAINER' | 'MEMBER';

    // Optional personal info fields
    firstName?: string;
    lastName?: string;
    phone?: string;

    // Status fields
    isActive: boolean;
    emailVerified: boolean;

    // Additional fields for your system
    membership?: mongoose.Types.ObjectId; // Reference to active membership
    products: mongoose.Types.ObjectId[]; // Array of purchased products
    checkoutSessionId?: string; // For payment tracking

    // NEW FIELDS FOR SIGNUP FORMS:
    waiverAgreed?: boolean; // Did they agree to waiver?
    waiverAgreedAt?: Date; // When did they agree?
    signedUpViaForm?: mongoose.Types.ObjectId; // Which form did they use?
    waiverText?: string; // Store the waiver text they agreed to

    // Timestamps (added automatically)
    createdAt: Date;
    updatedAt: Date;
}

const UserSchema = new Schema<IUser>({
    // Core required fields
    email: {
        type: String,
        required: [true, 'Email is required'],
        unique: true,
        lowercase: true,
        trim: true,
        match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email']
    },

    password: {
        type: String,
        required: [true, 'Password is required'],
        minlength: [6, 'Password must be at least 6 characters']
    },

    role: {
        type: String,
        enum: ['ADMIN', 'MANAGER', 'TRAINER', 'MEMBER'],
        default: 'MEMBER'
    },

    // Optional personal info
    firstName: {
        type: String,
        trim: true
    },

    lastName: {
        type: String,
        trim: true
    },

    phone: {
        type: String,
        trim: true
    },

    // Status fields
    isActive: {
        type: Boolean,
        default: true
    },

    emailVerified: {
        type: Boolean,
        default: false
    },

    // Additional fields for your system
    membership: {
        type: Schema.Types.ObjectId,
        ref: 'Membership',
        default: null
    },

    products: [{
        type: Schema.Types.ObjectId,
        ref: 'Product',
        default: []
    }],

    checkoutSessionId: {
        type: String,
        default: null
    },

    // NEW FIELDS ADDED HERE:
    waiverAgreed: {
        type: Boolean,
        default: false
    },

    waiverAgreedAt: {
        type: Date,
        default: null
    },

    signedUpViaForm: {
        type: Schema.Types.ObjectId,
        ref: 'SignupForm',
        default: null
    },

    waiverText: {
        type: String,
        default: ''
    }

}, {
    timestamps: true // This automatically adds createdAt and updatedAt
});

// Optional: Add index for faster queries
UserSchema.index({ email: 1 });
UserSchema.index({ signedUpViaForm: 1 }); // New index for form lookups

export const User = mongoose.model<IUser>('User', UserSchema);