import { Router } from "express";
import { getMyWaivers, getCurrentUser, updateUser, getUsersByRole } from "../controllers/user.controller";
import { protect } from "../middleware/auth.middleware";
import { requireRole } from "../middleware/role.middleware";

const router = Router();

// All routes require authentication
router.use(protect);

// router.get('/', requireRole(['ADMIN', 'MANAGER']), getUsersByRole); // ✅ ADD THIS
router.get('/', protect, requireRole(['ADMIN', 'MANAGER']), getUsersByRole);
router.get('/me', getCurrentUser);
router.get('/me/waivers', getMyWaivers);
router.put('/me', updateUser);

export default router;