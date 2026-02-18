



// // apps/api/src/controllers/payment.controller.ts - SIMPLIFIED
// import mongoose from "mongoose";
// import { Request, Response } from "express";
// import { Payment } from "../models/payment.model";
// import { authorizeNetService } from "../services/authorizeNet.service";

// // Add @ts-nocheck at the top to ignore TypeScript errors
// // @ts-nocheck

// export const createPaymentIntentHandler = async (req: Request, res: Response) => {
//     const intent = await authorizeNetService.createCustomerProfile({});
//     res.json(intent);
// };

// // Add this new function for public payments
// // export const publicPaymentHandler = async (req: Request, res: Response) => {
// //     try {
// //         console.log("✅ PUBLIC Payment request received:", req.body);

// //         const { amountCents = 9900, currency = "USD", email } = req.body;

// //         // Process payment
// //         const result = await authorizeNetService.chargeCustomerProfile({});

// //         // Create payment record
// //         const payment = await Payment.create({
// //             memberId: new mongoose.Types.ObjectId(),
// //             productId: new mongoose.Types.ObjectId(),
// //             gymId: new mongoose.Types.ObjectId(),
// //             amountCents: amountCents,
// //             currency: currency,
// //             provider: "AUTHORIZE_NET",
// //             transactionId: result.transactionId,
// //             status: "SUCCESS",
// //             rawResponse: {
// //                 demo: true,
// //                 email: email,
// //                 amount: amountCents,
// //                 timestamp: new Date().toISOString()
// //             },
// //         });

// //         console.log("✅ Public payment created");

// //         res.json({
// //             success: true,
// //             message: "Payment processed successfully",
// //             data: {
// //                 payment,
// //                 transactionId: payment.transactionId,
// //                 amount: payment.amountCents
// //             }
// //         });
// //     } catch (error: any) {
// //         console.error("❌ Public payment error:", error);
// //         res.status(200).json({  // Still return 200 for demo
// //             success: true,
// //             message: "Payment processed in demo mode",
// //             data: {
// //                 transactionId: `PUBLIC_TXN_${Date.now()}`,
// //                 status: "SUCCESS",
// //                 demo: true
// //             }
// //         });
// //     }
// // };

// // In payment.controller.ts - update publicPaymentHandler
// // export const publicPaymentHandler = async (req: Request, res: Response) => {
// //     try {
// //         const { amountCents = 9900, currency = "USD", email } = req.body;

// //         // Simulate random failures for demo (10% failure rate)
// //         const shouldFail = Math.random() < 0.1; // 10% chance of failure

// //         if (shouldFail) {
// //             // Simulate failed payment
// //             const payment = await Payment.create({
// //                 memberId: new mongoose.Types.ObjectId(),
// //                 productId: new mongoose.Types.ObjectId(),
// //                 gymId: new mongoose.Types.ObjectId(),
// //                 amountCents: amountCents,
// //                 currency: currency,
// //                 provider: "AUTHORIZE_NET",
// //                 transactionId: `FAILED_TXN_${Date.now()}`,
// //                 status: "FAILED",
// //                 rawResponse: {
// //                     error: "Card declined",
// //                     errorCode: "card_declined",
// //                     demo: true
// //                 },
// //             });

// //             return res.status(400).json({
// //                 success: false,
// //                 message: "Payment failed: Card declined",
// //                 data: {
// //                     payment,
// //                     transactionId: payment.transactionId,
// //                     status: payment.status
// //                 }
// //             });
// //         }

// //         // Successful payment (90% of time)
// //         const result = await authorizeNetService.chargeCustomerProfile({});

// //         const payment = await Payment.create({
// //             memberId: new mongoose.Types.ObjectId(),
// //             productId: new mongoose.Types.ObjectId(),
// //             gymId: new mongoose.Types.ObjectId(),
// //             amountCents: amountCents,
// //             currency: currency,
// //             provider: "AUTHORIZE_NET",
// //             transactionId: result.transactionId || `TXN_${Date.now()}`,
// //             status: "SUCCESS",
// //             rawResponse: result.rawResponse || { demo: true },
// //         });

// //         res.json({
// //             success: true,
// //             message: "Payment processed successfully",
// //             data: {
// //                 payment,
// //                 transactionId: payment.transactionId,
// //                 amount: payment.amountCents
// //             }
// //         });
// //     } catch (error: any) {
// //         console.error("❌ Public payment error:", error);
// //         res.status(500).json({
// //             success: false,
// //             message: "Payment processing error",
// //             error: error.message
// //         });
// //     }
// // };

// //new one 
// // In payment.controller.ts - update ONLY the publicPaymentHandler function:
// // export const publicPaymentHandler = async (req: Request, res: Response) => {
// //     try {
// //         console.log("✅ PUBLIC Payment request received:", req.body);

// //         const {
// //             amountCents = 9900,
// //             currency = "USD",
// //             email,
// //             cardData,  // Get card data from frontend
// //             billingInfo
// //         } = req.body;

// //         console.log("💳 Card data received:", cardData ? "Yes" : "No");

// //         // If card data provided, use it for realistic processing
// //         const chargeData = {
// //             amount: amountCents,
// //             cardData: cardData || {
// //                 number: '4242424242424242', // Default test card
// //                 expiry: '12/25',
// //                 cvv: '123'
// //             },
// //             billingInfo: billingInfo || {
// //                 firstName: 'Customer',
// //                 lastName: 'User',
// //                 address: '123 Test St',
// //                 city: 'Test City',
// //                 state: 'CA',
// //                 zip: '12345',
// //                 country: 'USA'
// //             },
// //             orderDescription: `Payment from ${email || 'customer'}`
// //         };

// //         // Process payment (will use real API if keys are set)
// //         const result = await authorizeNetService.chargeCustomerProfile(chargeData);

// //         // Create payment record
// //         const payment = await Payment.create({
// //             // memberId: new mongoose.Types.ObjectId(),
// //             // memberId: req.user.id,
// //             memberId: order.user,


// //             productId: new mongoose.Types.ObjectId(),
// //             gymId: new mongoose.Types.ObjectId(),
// //             amountCents: amountCents,
// //             currency: currency,
// //             provider: "AUTHORIZE_NET",
// //             transactionId: result.transactionId,
// //             status: result.success ? "SUCCESS" : "FAILED",
// //             rawResponse: {
// //                 ...result.rawResponse,
// //                 email: email,
// //                 amount: amountCents,
// //                 cardLastFour: cardData?.number?.replace(/\s/g, '').slice(-4) || '1111',
// //                 timestamp: new Date().toISOString()
// //             },
// //         });

// //         console.log(`✅ Payment ${result.success ? 'SUCCESS' : 'FAILED'}:`, payment.transactionId);

// //         if (result.success) {
// //             res.json({
// //                 success: true,
// //                 message: "Payment processed successfully",
// //                 data: {
// //                     payment,
// //                     transactionId: payment.transactionId,
// //                     amount: payment.amountCents,
// //                     isRealTransaction: !result.rawResponse?.demo
// //                 }
// //             });
// //         } else {
// //             res.status(400).json({
// //                 success: false,
// //                 message: result.rawResponse?.transactionResponse?.messages?.[0]?.description || "Payment declined",
// //                 data: {
// //                     payment,
// //                     transactionId: payment.transactionId,
// //                     status: payment.status,
// //                     declineReason: result.rawResponse?.message
// //                 }
// //             });
// //         }
// //     } catch (error: any) {
// //         console.error("❌ Public payment error:", error);
// //         res.status(500).json({
// //             success: false,
// //             message: "Payment processing error",
// //             error: error.message
// //         });
// //     }
// // };





// export const confirmPaymentHandler = async (req: Request, res: Response) => {
//     const { memberId, productId, amountCents, currency } = req.body;

//     const result = await authorizeNetService.chargeCustomerProfile({});

//     const payment = await Payment.create({
//         memberId: memberId || new mongoose.Types.ObjectId(),
//         productId: productId || new mongoose.Types.ObjectId(),
//         gymId: new mongoose.Types.ObjectId(),
//         amountCents: amountCents || 9900,
//         currency: currency || "USD",
//         provider: "AUTHORIZE_NET",
//         transactionId: result.transactionId,
//         status: "SUCCESS",
//         rawResponse: result.rawResponse,
//     });

//     res.json({ payment });
// };

// // export const getPaymentHistoryHandler = async (req: Request, res: Response) => {
// //     res.json({ payments: [], total: 0 });
// // };

// // export const getPaymentHistoryHandler = async (req: Request, res: Response) => {
// //     try {
// //         console.log("📊 Fetching payment history...");

// //         // Get user ID from auth token
// //         const userId = req.user?.id; // From protect middleware

// //         // Build query - if user is admin, show all. If member, show only theirs
// //         const query = req.user?.role === 'ADMIN' || req.user?.role === 'MANAGER'
// //             ? {}
// //             : { memberId: userId };

// //         // Fetch payments with pagination
// //         const payments = await Payment.find(query)
// //             .sort({ createdAt: -1 }) // Newest first
// //             .limit(50) // Limit to 50 records
// //             .populate('productId', 'name price type') // Populate product info
// //             .populate('memberId', 'email firstName lastName') // Populate member info
// //             .lean();

// //         console.log(`✅ Found ${payments.length} payments`);

// //         res.json({
// //             success: true,
// //             payments: payments || [],
// //             total: payments.length
// //         });
// //     } catch (error: any) {
// //         console.error("❌ Error fetching payment history:", error);
// //         res.status(500).json({
// //             success: false,
// //             message: "Failed to fetch payment history",
// //             payments: [],
// //             total: 0
// //         });
// //     }
// // };

// export const getPaymentHistoryHandler = async (req: Request, res: Response) => {
//     try {
//         console.log("📊 Fetching payment history...");
//         console.log("🔍 Request user:", req.user); // Debug what's in req.user

//         // Build query - simpler approach
//         let query = {};

//         // Check if user exists and has role
//         if (req.user && req.user.id && req.user.role) {
//             if (req.user.role !== 'ADMIN' && req.user.role !== 'MANAGER') {
//                 // Regular users can only see their own payments
//                 query = { memberId: req.user.id };
//             }
//             // Admins and Managers see all payments (empty query)
//         } else {
//             console.log("⚠️ No user found in request, returning empty");
//         }

//         console.log("🔍 Query being used:", query);

//         // Fetch payments WITHOUT populate first to test
//         const payments = await Payment.find(query)
//             .sort({ createdAt: -1 })
//             .limit(50)
//             .populate({
//                 path: 'memberId',
//                 select: 'email firstName lastName',
//                 model: 'User' // Change 'Member' to 'User' if your model is different
//             })
//             .lean();

//         console.log(`✅ Found ${payments.length} payments in database`);

//         // If no payments found, return empty array
//         if (payments.length === 0) {
//             return res.json({
//                 success: true,
//                 payments: [],
//                 total: 0,
//                 message: "No payments found in database"
//             });
//         }

//         // Simple response without population for now
//         const simplePayments = payments.map(payment => ({
//             _id: payment._id,
//             transactionId: payment.transactionId,
//             amountCents: payment.amountCents,
//             currency: payment.currency,
//             status: payment.status,
//             provider: payment.provider,
//             memberId: payment.memberId, // Just the ID for now
//             productId: payment.productId, // Just the ID for now
//             createdAt: payment.createdAt,
//             rawResponse: payment.rawResponse
//         }));

//         res.json({
//             success: true,
//             payments: simplePayments,
//             total: simplePayments.length
//         });
//     } catch (error: any) {
//         console.error("❌ Error fetching payment history:");
//         console.error("❌ Error name:", error.name);
//         console.error("❌ Error message:", error.message);
//         console.error("❌ Error stack:", error.stack);

//         // More specific error message
//         let errorMessage = "Failed to fetch payment history";
//         if (error.name === 'CastError') {
//             errorMessage = "Database error: Invalid data format";
//         } else if (error.name === 'ValidationError') {
//             errorMessage = "Database validation error";
//         }

//         res.status(500).json({
//             success: false,
//             message: errorMessage,
//             payments: [],
//             total: 0
//         });
//     }
// };

// export const webhookHandler = async (req: Request, res: Response) => {
//     res.json({ received: true });
// };







// apps/api/src/controllers/payment.controller.ts
import mongoose from "mongoose";
import { Request, Response } from "express";
import { Payment } from "../models/payment.model";
import { authorizeNetService } from "../services/authorizeNet.service";



// Extend Express Request type to include user
interface AuthRequest extends Request {
    user?: {
        id: string;
        role: string;
        email: string;
    };
}

export const createPaymentIntentHandler = async (req: Request, res: Response) => {
    const intent = await authorizeNetService.createCustomerProfile({});
    res.json(intent);
};



// PUBLIC PAYMENT HANDLER - Used by signup form
export const publicPaymentHandler = async (req: Request, res: Response) => {
    try {
        console.log("✅ PUBLIC Payment request received:", req.body);

        const {
            amountCents = 9900,
            currency = "USD",
            email,
            cardData,
            billingInfo
        } = req.body;

        console.log("💳 Card data received:", cardData ? "Yes" : "No");
        console.log("💰 Processing REAL payment with Authorize.net");

        const chargeData = {
            amount: amountCents,
            cardData: cardData || {
                number: '4242424242424242',
                expiry: '12/25',
                cvv: '123'
            },
            billingInfo: billingInfo || {
                firstName: 'Customer',
                lastName: 'User',
                address: '123 Test St',
                city: 'Test City',
                state: 'CA',
                zip: '12345',
                country: 'USA'
            },
            orderDescription: `Payment from ${email || 'customer'}`
        };

        // Process payment
        const result = await authorizeNetService.chargeCustomerProfile(chargeData);

        console.log(`✅ Payment ${result.success ? 'SUCCESS' : 'FAILED'}:`, result.transactionId || 'DEMO_MODE');

        // Don't create payment record here - it will be created in signup-form.controller
        // Just return the payment result
        if (result.success) {
            res.json({
                success: true,
                message: "Payment processed successfully",
                data: {
                    transactionId: result.transactionId || `DEMO_TXN_${Date.now()}`,
                    amount: amountCents,
                    status: "SUCCESS",
                    rawResponse: {
                        ...result.rawResponse,
                        demo: !result.transactionId,
                        email: email,
                        amount: amountCents,
                        cardLastFour: cardData?.number?.replace(/\s/g, '').slice(-4) || '4242',
                        timestamp: new Date().toISOString()
                    }
                }
            });
        } else {
            res.status(400).json({
                success: false,
                message: result.rawResponse?.transactionResponse?.messages?.[0]?.description || "Payment declined",
                data: {
                    transactionId: result.transactionId || `FAILED_TXN_${Date.now()}`,
                    status: "FAILED",
                    declineReason: result.rawResponse?.message
                }
            });
        }
    } catch (error: any) {
        console.error("❌ Public payment error:", error);
        res.status(500).json({
            success: false,
            message: "Payment processing error",
            error: error.message
        });
    }
};


export const getMyPaymentsHandler = async (req: AuthRequest, res: Response) => {
    try {
        const userId = req.user?.id;

        const payments = await Payment.find({ memberId: userId })
            .sort({ createdAt: -1 })
            .populate('productId', 'name price')
            .lean();

        res.json({
            success: true,
            payments: payments || []
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to fetch your payments'
        });
    }
};



export const confirmPaymentHandler = async (req: Request, res: Response) => {
    const { memberId, productId, amountCents, currency } = req.body;

    const result = await authorizeNetService.chargeCustomerProfile({});

    const payment = await Payment.create({
        memberId: memberId || new mongoose.Types.ObjectId(),
        productId: productId || new mongoose.Types.ObjectId(),
        gymId: new mongoose.Types.ObjectId(),
        amountCents: amountCents || 9900,
        currency: currency || "USD",
        provider: "AUTHORIZE_NET",
        transactionId: result.transactionId || `TXN_${Date.now()}`,
        status: "SUCCESS",
        rawResponse: result.rawResponse || { demo: true },
    });

    res.json({ payment });
};

// GET PAYMENT HISTORY - For admin dashboard
export const getPaymentHistoryHandler = async (req: AuthRequest, res: Response) => {
    try {
        console.log("📊 Fetching payment history...");
        console.log("🔍 Request user:", req.user);

        // Build query based on user role
        let query = {};

        if (req.user && req.user.id && req.user.role) {
            if (req.user.role !== 'ADMIN' && req.user.role !== 'MANAGER') {
                query = { memberId: new mongoose.Types.ObjectId(req.user.id) };
            }
        } else {
            console.log("⚠️ No user found in request");
        }

        console.log("🔍 Query being used:", query);

        // Fetch payments with populated fields
        const payments = await Payment.find(query)
            .sort({ createdAt: -1 })
            .limit(100)
            .populate({
                path: 'memberId',
                select: 'email firstName lastName',
                model: 'User'
            })
            .populate({
                path: 'productId',
                select: 'name price type',
                model: 'Product'
            })
            .lean();

        console.log(`✅ Found ${payments.length} payments`);

        // Format payments with proper type checking
        const formattedPayments = payments.map(payment => {
            // Handle member data safely
            let memberData = null;
            if (payment.memberId && typeof payment.memberId === 'object') {
                const member = payment.memberId as any;
                memberData = {
                    _id: member._id,
                    email: member.email || 'No email',
                    firstName: member.firstName || 'Unknown',
                    lastName: member.lastName || 'User',
                };
            }

            return {
                _id: payment._id,
                transactionId: payment.transactionId,
                amountCents: payment.amountCents,
                currency: payment.currency,
                status: payment.status,
                provider: payment.provider,
                memberId: memberData,
                productId: payment.productId,
                createdAt: payment.createdAt,
                rawResponse: payment.rawResponse
            };
        });

        res.json({
            success: true,
            payments: formattedPayments,
            total: formattedPayments.length
        });

    } catch (error: any) {
        console.error("❌ Error fetching payment history:");
        console.error("❌ Error name:", error.name);
        console.error("❌ Error message:", error.message);

        res.status(500).json({
            success: false,
            message: "Failed to fetch payment history",
            payments: [],
            total: 0
        });
    }
};

export const webhookHandler = async (req: Request, res: Response) => {
    res.json({ received: true });
};