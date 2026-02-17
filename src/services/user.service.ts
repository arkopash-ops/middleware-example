import Role from "../models/role.model";
import User from "../models/user.model";
import { IUser } from "../types/user.types";

export const createUser = async (data: { name: string; role: string }) => {

    const role = await Role.findOne({ name: data.role });

    if (!role) {
        throw {
            statusCode: 400,
            message: "Role does not exist",
        };
    }

    if (role.name === "DIRECTOR") {
        const onlyOneDirector = await User.findOne({ role: role._id });

        if (onlyOneDirector) {
            throw {
                statusCode: 400,
                message: "DIRECTOR already exists.",
            };
        }
    }

    const newUser = await User.create({
        name: data.name,
        role: role._id,
    });

    return newUser;
};


export const fetchAllUser = async (): Promise<IUser[]> => {
    const users = await User.find().populate("role");

    if (!users || users.length === 0) {
        throw {
            statusCode: 400,
            message: "List is empty. No user found.",
        }
    }

    return users;
};


export const fetchUserByRole = async (roleName: string): Promise<IUser[]> => {
    const role = await Role.findOne({ name: roleName });

    if (!role) {
        throw {
            statusCode: 404,
            message: "Role not found",
        };
    }

    const users = await User.find({ role: role._id }).populate("role");

    if (!users || users.length === 0) {
        throw {
            statusCode: 400,
            message: `No User in Role ${role.name}`,
        }
    }

    return users;
};
