import { Router } from "express";
import {
    manualCheckin,
    qrCheckin,
    getTodayCheckins,
    getMyCheckins
} from "../controllers/checkin.controller";
import { protect } from "../middleware/auth.middleware";
import { requireRole } from "../middleware/role.middleware";

const router = Router();

router.use(protect);

// Admin routes
router.post('/manual/:memberId', requireRole(['ADMIN', 'MANAGER']), manualCheckin);
router.get('/today', requireRole(['ADMIN', 'MANAGER']), getTodayCheckins);

// Member routes
router.post('/qr', requireRole(['MEMBER']), qrCheckin);
router.get('/my', requireRole(['MEMBER']), getMyCheckins);

export default router;