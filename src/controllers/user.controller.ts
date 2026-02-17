import { NextFunction, Request, Response } from "express";
import { createUser, fetchAllUser, fetchUserByRole } from "../services/user.service";

interface RoleParams {
    role: string;
}

export const _createUser = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const user = await createUser({
            name: req.body.name,
            role: req.body.role,
        });

        res.status(201).json({
            success: true,
            data: user,
        });
    } catch (error) {
        next(error);
    }
}


export const _fetchAllUser = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const users = await fetchAllUser();

        return res.status(200).json({
            success: true,
            message: "Users retrieved successfully.",
            length: users.length,
            data: users,
        });
    } catch (error) {
        next(error);
    }
};


export const _fetchUserByRole = async (
    req: Request<RoleParams>,
    res: Response,
    next: NextFunction
) => {
    try {
        const users = await fetchUserByRole(req.params.role);

        return res.status(200).json({
            success: true,
            message: "Users by Role retrieved successfully.",
            length: users.length,
            data: users,
        });
    } catch (error) {
        next(error);
    }
};
