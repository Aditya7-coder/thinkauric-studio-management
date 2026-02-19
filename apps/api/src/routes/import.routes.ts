import { Router } from "express";
import { importMembers, validateImport } from "../controllers/import.controller";
import { protect } from "../middleware/auth.middleware";
import { requireRole } from "../middleware/role.middleware";
import { upload } from "../middleware/upload.middleware";

const router = Router();

router.use(protect);
router.use(requireRole(['ADMIN', 'SUPER_ADMIN']));

// Upload and import
router.post('/members', upload.single('file'), importMembers);

// Validate only (preview)
router.post('/members/validate', upload.single('file'), validateImport);

export default router;