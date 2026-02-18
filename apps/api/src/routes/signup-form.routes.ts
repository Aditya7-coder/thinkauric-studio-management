// import express from 'express';
// import signupFormController from '../controllers/signup-form.controller';
// import { protect } from '../middleware/auth.middleware';

// const router = express.Router();

// // Public route to get active forms
// router.get('/public', async (req, res) => {
//     try {
//         const forms = await signupFormController.getForms(req, res);
//     } catch (error) {
//         res.status(500).json({ success: false, message: 'Server error' });
//     }
// });

// // Protected routes
// router.use(protect);

// // Admin routes
// router.get('/', signupFormController.getForms);
// router.post('/', signupFormController.createForm);
// router.delete('/:id', signupFormController.deleteForm);

// export default router;



import express from 'express';
import signupFormController from '../controllers/signup-form.controller';
import { protect } from '../middleware/auth.middleware';

const router = express.Router();

// PUBLIC ROUTES
// Get form by ID (public)
router.get('/:id/public', signupFormController.getFormByIdPublic);

// Signup via form (public)
router.post('/:id/signup', signupFormController.signupViaForm);

// PROTECTED ROUTES
router.use(protect);

// Admin routes
router.get('/', signupFormController.getForms);
router.post('/', signupFormController.createForm);
router.delete('/:id', signupFormController.deleteForm);

export default router;