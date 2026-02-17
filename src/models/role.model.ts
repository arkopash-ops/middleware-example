import mongoose, { Schema, Types } from "mongoose";

export interface IRole {
  _id?: Types.ObjectId;
  name: string;
}

const RoleSchema = new Schema<IRole>({
  name: {
    type: String,
    required: true,
    unique: true,
  },
});
const Role = mongoose.model<IRole>("Role", RoleSchema);

export default Role;
