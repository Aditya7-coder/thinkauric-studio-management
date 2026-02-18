import { Router } from "express";
import { getMembers, getMemberById, updateMember, addProductToMember, cancelProduct } from "../controllers/member.controller";
import { protect } from "../middleware/auth.middleware";
import { requireRole } from "../middleware/role.middleware";

const router = Router();

// All routes require authentication and admin/manager role
router.use(protect);
router.use(requireRole(['ADMIN', 'MANAGER']));

router.get('/', getMembers);
router.get('/:id', getMemberById);
router.put('/:id', updateMember);
router.post('/:id/products', addProductToMember);
router.delete('/:id/products/:productId', cancelProduct);
export default router;