import mongoose, { Schema, Types } from "mongoose";

export interface UserDoc {
    _id?: Types.ObjectId;
    name: string;
    role: Types.ObjectId;
}

const userSchema = new Schema<UserDoc>({
    name: {
        type: String,
        required: true
    },
    role: {
        type: Schema.Types.ObjectId,
        ref: "Role",
        required: true,
    },
})

const User = mongoose.model<UserDoc>("User", userSchema);

export default User;