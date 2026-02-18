// import express from 'express';
// import productController from '../controllers/product.controller';
// import { protect } from '../middleware/auth.middleware';
// const router = express.Router();

// // Public routes (for signup forms)
// router.get('/', productController.getProducts);
// router.get('/:id', productController.getProductById);

// // Protected admin routes
// router.post(
//     '/',
//     protect,
//     protect,
//     productController.createProduct
// );

// router.put(
//     '/:id',
//     protect, // CHANGED
//     protect,
//     productController.updateProduct
// );

// router.delete(
//     '/:id',
//     protect, // CHANGED
//     protect,
//     productController.deleteProduct
// );

// router.patch(
//     '/:id/toggle-status',
//     protect, // CHANGED
//     protect,
//     productController.toggleProductStatus
// );

// export default router;






// import express from 'express';
// import productController from '../controllers/product.controller';
// import { protect } from '../middleware/auth.middleware';
// const router = express.Router();

// // ==================== PUBLIC ROUTES ====================
// // These can be accessed without authentication (for storefront, signup forms, etc.)
// router.get('/', productController.getProducts);           // List products with filters
// router.get('/:id', productController.getProductById);     // Get single product details
// router.get('/options/types', productController.getProductTypeOptions); // Get enums for forms

// // ==================== PROTECTED ROUTES ====================
// // All routes below require authentication
// router.use(protect); // Apply protection to all routes below

// // ==================== ADMIN-ONLY ROUTES ====================
// // These routes require admin privileges

// // Product creation (admin only)
// router.post(
//     '/',
//     (req, res, next) => {
//         // Check if user is admin
//         if (req.user?.role !== 'ADMIN') {
//             return res.status(403).json({
//                 success: false,
//                 message: 'Access denied. Admin privileges required.',
//             });
//         }
//         next();
//     },
//     productController.createProduct
// );

// // Product statistics (admin only)
// router.get(
//     '/stats/overview',
//     (req, res, next) => {
//         if (req.user?.role !== 'ADMIN') {
//             return res.status(403).json({
//                 success: false,
//                 message: 'Access denied. Admin privileges required.',
//             });
//         }
//         next();
//     },
//     productController.getProductStats
// );

// // Product update (admin only)
// router.put(
//     '/:id',
//     (req, res, next) => {
//         if (req.user?.role !== 'ADMIN') {
//             return res.status(403).json({
//                 success: false,
//                 message: 'Access denied. Admin privileges required.',
//             });
//         }
//         next();
//     },
//     productController.updateProduct
// );

// // Product soft delete/archive (admin only)
// router.delete(
//     '/:id',
//     (req, res, next) => {
//         if (req.user?.role !== 'ADMIN') {
//             return res.status(403).json({
//                 success: false,
//                 message: 'Access denied. Admin privileges required.',
//             });
//         }
//         next();
//     },
//     productController.deleteProduct
// );

// // Toggle product status (admin only)
// router.patch(
//     '/:id/toggle-status',
//     (req, res, next) => {
//         if (req.user?.role !== 'ADMIN') {
//             return res.status(403).json({
//                 success: false,
//                 message: 'Access denied. Admin privileges required.',
//             });
//         }
//         next();
//     },
//     productController.toggleProductStatus
// );

// // ==================== TRAINER-ACCESSIBLE ROUTES ====================
// // These routes can be accessed by trainers and admins

// // Get trainer's assigned classes/products
// router.get(
//     '/trainer/assigned',
//     (req, res, next) => {
//         if (req.user?.role !== 'TRAINER' && req.user?.role !== 'ADMIN') {
//             return res.status(403).json({
//                 success: false,
//                 message: 'Access denied. Trainer or admin privileges required.',
//             });
//         }
//         next();
//     },
//     async (req, res) => {
//         // This would be a separate controller method
//         // For now, filter products by trainer ID
//         try {
//             const products = await productController.getProducts(req, res);
//             // Filter by trainer ID
//         } catch (error) {
//             res.status(500).json({
//                 success: false,
//                 message: 'Error fetching trainer products',
//             });
//         }
//     }
// );

// // ==================== REGISTERED USER ROUTES ====================
// // These require any authenticated user (member, trainer, admin)

// // Get available products for purchase (excludes archived/inactive)
// router.get(
//     '/available/all',
//     (req, res, next) => {
//         // Any authenticated user can access
//         next();
//     },
//     (req, res) => {
//         // Add query params for availability
//         req.query.availableOnly = 'true';
//         req.query.isActive = 'true';
//         productController.getProducts(req, res);
//     }
// );

// // Get featured products
// router.get(
//     '/featured/all',
//     (req, res, next) => {
//         next();
//     },
//     (req, res) => {
//         req.query.isFeatured = 'true';
//         req.query.isActive = 'true';
//         req.query.availableOnly = 'true';
//         productController.getProducts(req, res);
//     }
// );

// // Get products by type (for member portal)
// router.get(
//     '/type/:type',
//     (req, res, next) => {
//         next();
//     },
//     (req, res) => {
//         req.query.type = req.params.type;
//         req.query.isActive = 'true';
//         req.query.availableOnly = 'true';
//         productController.getProducts(req, res);
//     }
// );

// export default router;







//new simple file 


import express from 'express';
import productController from '../controllers/product.controller';
import { protect } from '../middleware/auth.middleware';
import { requireRole } from '../middleware/role.middleware';

const router = express.Router();

// ==================== PUBLIC ROUTES ====================
// Anyone can view products
// router.get('/', productController.getProducts);           // List all products
router.get(
    '/',
    protect,
    requireRole(['ADMIN', 'MANAGER']),
    productController.getProducts
);
    
router.get('/:id', productController.getProductById);     // Get single product

// ==================== PROTECTED ROUTES ====================
// All routes below require authentication
router.use(protect);

// ==================== ADMIN-ONLY ROUTES ====================
// Simple admin check middleware
const requireAdmin = (req: any, res: any, next: any) => {
    if (req.user?.role !== 'ADMIN') {
        return res.status(403).json({
            success: false,
            message: 'Admin access required',
        });
    }
    next();
};

// Product management (Admin only)
router.post('/', requireAdmin, productController.createProduct);
router.put('/:id', requireAdmin, productController.updateProduct);
router.delete('/:id', requireAdmin, productController.deleteProduct);
router.patch('/:id/toggle-status', requireAdmin, productController.toggleProductStatus);

// Product stats (Admin only - optional)
router.get('/stats/overview', requireAdmin, productController.getProductStats);

export default router;