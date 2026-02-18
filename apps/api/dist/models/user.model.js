// import mongoose, { Schema, Document } from 'mongoose';
// export interface IUser extends Document {
//   email: string;
//   password?: string;
//   role: 'ADMIN' | 'MANAGER' | 'TRAINER' | 'MEMBER';
//   createdAt: Date;
//   updatedAt: Date;
// }
// const UserSchema: Schema = new Schema({
//   email: { 
//     type: String, 
//     required: true, 
//     unique: true,
//     trim: true,
//     lowercase: true
//   },
//   password: { 
//     type: String, 
//     required: true 
//   },
//   role: { 
//     type: String, 
//     enum: ['ADMIN', 'MANAGER', 'TRAINER', 'MEMBER'], 
//     default: 'MEMBER' 
//   },
// }, {
//   timestamps: true
// });
// export default mongoose.model<IUser>('User', UserSchema);
import { Schema, model } from "mongoose";
const UserSchema = new Schema({
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: {
        type: String,
        enum: ["ADMIN", "MANAGER", "TRAINER", "MEMBER"],
        default: "ADMIN"
    }
}, { timestamps: true });
export const User = model("User", UserSchema);
//# sourceMappingURL=user.model.js.map