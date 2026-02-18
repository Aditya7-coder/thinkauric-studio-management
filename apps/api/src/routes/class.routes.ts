import { Router } from "express";
import {
    createClass,
    getClasses,
    bookClass,
    getMyTrainerClasses,
    getMyBookings
} from "../controllers/class.controller";
import { protect } from "../middleware/auth.middleware";
import { requireRole } from "../middleware/role.middleware";

const router = Router();

router.use(protect);

// Admin only
router.post('/', requireRole(['ADMIN']), createClass);
router.get('/', getClasses);

// Member
router.post('/:classId/book', requireRole(['MEMBER']), bookClass);
router.get('/my/bookings', requireRole(['MEMBER']), getMyBookings);

// Trainer
router.get('/trainer/my-classes', requireRole(['TRAINER']), getMyTrainerClasses);

export default router;