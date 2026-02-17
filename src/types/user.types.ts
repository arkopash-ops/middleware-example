import { Types } from "mongoose";

export interface IUser {
    _id?: Types.ObjectId;
    name: string;
    role: Types.ObjectId;
}
