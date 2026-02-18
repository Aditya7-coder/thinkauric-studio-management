

// //new code

// // apps/api/src/routes/payment.routes.ts
// import { Router } from "express";
// import {
//     createPaymentIntentHandler,
//     confirmPaymentHandler,
//     webhookHandler,
//     getPaymentHistoryHandler
// } from "../controllers/payment.controller";
// import { protect } from "../middleware/auth.middleware";

// const router = Router();

// // Client routes (protected)
// router.post("/intent", createPaymentIntentHandler);
// router.post("/confirm",protect, confirmPaymentHandler);
// router.get("/history", getPaymentHistoryHandler);

// // Webhook (no auth needed - Authorize.net calls this)
// router.post("/webhook", webhookHandler);

// export default router;




//new one 
// apps/api/src/routes/payment.routes.ts
import { Router } from "express";
import {
    createPaymentIntentHandler,
    confirmPaymentHandler,
    webhookHandler,
    getPaymentHistoryHandler,
    publicPaymentHandler,  // ADD THIS IMPORT
    getMyPaymentsHandler
} from "../controllers/payment.controller";
import { protect } from "../middleware/auth.middleware";
import { requireRole } from "../middleware/role.middleware";

const router = Router();

// Client routes (protected)
router.post("/intent", protect, createPaymentIntentHandler);
router.post("/confirm", protect, confirmPaymentHandler);
// router.get("/history", protect, getPaymentHistoryHandler);
router.get(
    "/history",
    protect,
    requireRole(['ADMIN', 'MANAGER']),
    getPaymentHistoryHandler
);

// PUBLIC route for signup (no auth needed) - ADD THIS
router.post("/public/confirm", publicPaymentHandler);

// Webhook (no auth needed - Authorize.net calls this)
router.post("/webhook", webhookHandler);
router.get('/my-payments', protect, getMyPaymentsHandler);
export default router;