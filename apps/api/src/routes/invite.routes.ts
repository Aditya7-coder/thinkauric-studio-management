import { Router } from "express";
import { protect } from "../middleware/auth.middleware";
import { requireRole } from "../middleware/role.middleware";
import { createInvite } from "../controllers/invite.controller";

const router = Router();

router.post(
    "/",
    protect,
    requireRole(["ADMIN"]),
    createInvite
);

export default router;
