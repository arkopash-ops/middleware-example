import { Router } from "express";
import {
    _createUser,
    _fetchAllUser,
    _fetchUserByRole,
} from "../controllers/user.controller";

const router = Router();

router.get("/", _fetchAllUser);
router.get("/role/:role", _fetchUserByRole);
router.post("/", _createUser);

export default router;
