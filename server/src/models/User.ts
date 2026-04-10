import mongoose, { Schema, Document } from 'mongoose';
import bcrypt from 'bcryptjs';
// This interface helps TypeScript understand our User object
export interface IUser extends Document {
    email: string;
    password: string;
    createdAt: Date;
    comparePassword(password: string): Promise<boolean>;
}

const UserSchema: Schema = new Schema({
    email: {
        type: String,
        required: true, unique: true, trim: true, lowercase: true
    },
    password: {
        type: String,
        required: true
    },
}, {
    timestamps: true, // Automatically creates 'createdAt' and 'updatedAt'
});
UserSchema.pre<IUser>('save', async function (next) {
    if (!this.isModified('password')) return ;
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
});

// Method to check password during login
UserSchema.methods.comparePassword = async function (password: string) {
    return await bcrypt.compare(password, this.password);
};

export default mongoose.model<IUser>('User', UserSchema);