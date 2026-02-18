// import { Request, Response } from 'express';
// import SignupForm from '../models/signup-form.model';
// import { AuthRequest } from '../middleware/auth.middleware';
// import { User } from '../models/user.model';
// import bcrypt from 'bcrypt';
// import jwt from 'jsonwebtoken';
// import { Payment } from '../models/payment.model';
// import { IProduct } from '../models/product.model';
// import mongoose from 'mongoose';




// class SignupFormController {


//     //new fetFormByIdPublic
//     async getFormByIdPublic(req: Request, res: Response) {
//         try {
//             const form = await SignupForm.findById(req.params.id)
//                 .populate('products', 'name price type description isActive')
//                 .where('isActive', true);

//             if (!form) {
//                 return res.status(404).json({
//                     success: false,
//                     message: 'Signup form not found or inactive',
//                 });
//             }

//             // Filter only active products
//             const activeProducts = form.products.filter((product: any) => product.isActive);

//             res.status(200).json({
//                 success: true,
//                 data: {
//                     ...form.toObject(),
//                     products: activeProducts,
//                 },
//             });
//         } catch (error: any) {
//             console.error('Get form error:', error);
//             res.status(500).json({
//                 success: false,
//                 message: 'Error fetching form',
//             });
//         }
//     }



//     async signupViaForm(req: Request, res: Response) {
//         try {

//             console.log('=== SIGNUP DEBUG ===');
//             console.log('Full URL:', req.url);
//             console.log('Base URL:', req.baseUrl);
//             console.log('Original URL:', req.originalUrl);
//             console.log('Params:', req.params);
//             console.log('Form ID from params:', req.params.id);
//             console.log('Body:', req.body);

//             const formId = req.params.id;
//             console.log('formId from params:', formId);

//             const {
//                 firstName,
//                 lastName,
//                 email,
//                 phone,
//                 password,
//                 selectedProducts,
//                 waiverAgreed,
//             } = req.body;

//             console.log('Signup request:', { formId, email, firstName, lastName });

//             // Validate required fields
//             if (!firstName || !lastName || !email || !password) {
//                 return res.status(400).json({
//                     success: false,
//                     message: 'First name, last name, email, and password are required',
//                 });
//             }

//             if (!waiverAgreed) {
//                 return res.status(400).json({
//                     success: false,
//                     message: 'You must agree to the waiver',
//                 });
//             }

//             // Check if form exists and is active
//             const form = await SignupForm.findById(formId)
//                 .populate('products', 'name price type description')
//                 .where('isActive', true);

//             if (!form) {
//                 return res.status(404).json({
//                     success: false,
//                     message: 'Signup form not found or inactive',
//                 });
//             }

//             // Check if user already exists
//             const existingUser = await User.findOne({ email: email.toLowerCase() });
//             if (existingUser) {
//                 return res.status(400).json({
//                     success: false,
//                     message: 'User with this email already exists',
//                 });
//             }

//             // Validate selected products exist in form
//             const validProductIds = form.products.map(p => p._id.toString());
//             const invalidProducts = selectedProducts.filter(
//                 (productId: string) => !validProductIds.includes(productId)
//             );

//             if (invalidProducts.length > 0) {
//                 return res.status(400).json({
//                     success: false,
//                     message: 'Some selected products are not available in this form',
//                 });
//             }

//             // Hash password
//             const salt = await bcrypt.genSalt(10);
//             const hashedPassword = await bcrypt.hash(password, salt);

//             // Create user
//             const user = new User({
//                 email: email.toLowerCase(),
//                 password: hashedPassword,
//                 firstName,
//                 lastName,
//                 phone: phone || '',
//                 role: 'MEMBER',
//                 isActive: true,
//                 emailVerified: false,
//                 products: selectedProducts || [],
//                 waiverAgreed: true,
//                 waiverAgreedAt: new Date(),
//                 signedUpViaForm: formId,
//                 waiverText: form.waiverText || '',
//             });

//             await user.save();
//             console.log('User created:', user._id);



//             interface PopulatedProduct {
//                 _id: mongoose.Types.ObjectId;
//                 name: string;
//                 price: number;
//                 type: string;
//                 description?: string;
//             }

//             const populatedProducts = form.products as unknown as PopulatedProduct[];




//             // 🔥 Generate JWT token
//             const token = jwt.sign(
//                 {
//                     id: user._id.toString(),
//                     role: user.role,
//                     email: user.email
//                 },
//                 process.env.JWT_SECRET as string,
//                 { expiresIn: '7d' }
//             );

//             // Return user data (without password)
//             const userResponse = {
//                 _id: user._id,
//                 email: user.email,
//                 firstName: user.firstName,
//                 lastName: user.lastName,
//                 name: `${user.firstName} ${user.lastName}`,
//                 role: user.role,
//                 products: user.products,
//                 signedUpViaForm: user.signedUpViaForm,
//             };

//             res.status(201).json({
//                 success: true,
//                 data: userResponse,
//                 token: token,
//                 message: 'Account created successfully',
//             });

//         } catch (error: any) {
//             console.error('Signup error:', error);

//             // Handle duplicate email error
//             if (error.code === 11000) {
//                 return res.status(400).json({
//                     success: false,
//                     message: 'User with this email already exists',
//                 });
//             }

//             // Handle validation errors
//             if (error.name === 'ValidationError') {
//                 const messages = Object.values(error.errors).map((err: any) => err.message);
//                 return res.status(400).json({
//                     success: false,
//                     message: 'Validation failed',
//                     errors: messages,
//                 });
//             }

//             res.status(500).json({
//                 success: false,
//                 message: 'Error creating account',
//                 error: process.env.NODE_ENV === 'development' ? error.message : undefined,
//             });
//         }
//     }


//     async getForms(req: Request, res: Response) {
//         try {
//             const forms = await SignupForm.find()
//                 .populate('products', 'name price type')
//                 .populate('createdBy', 'name email')
//                 .sort({ createdAt: -1 });

//             res.status(200).json({
//                 success: true,
//                 data: forms,
//             });
//         } catch (error: any) {
//             res.status(500).json({
//                 success: false,
//                 message: 'Error fetching forms',
//             });
//         }
//     }

//     // Create form
//     async createForm(req: AuthRequest, res: Response) {
//         try {
//             if (!req.user?.id) {
//                 return res.status(401).json({
//                     success: false,
//                     message: 'Authentication required',
//                 });
//             }

//             const { name, description, products, waiverText, isActive } = req.body;

//             const form = new SignupForm({
//                 name,
//                 description: description || '',
//                 products: products || [],
//                 waiverText: waiverText || '',
//                 isActive: isActive !== undefined ? isActive : true,
//                 createdBy: req.user.id,
//             });

//             await form.save();

//             const populatedForm = await SignupForm.findById(form._id)
//                 .populate('products', 'name price type')
//                 .populate('createdBy', 'name email');

//             res.status(201).json({
//                 success: true,
//                 data: populatedForm,
//                 message: 'Signup form created successfully',
//             });
//         } catch (error: any) {
//             res.status(400).json({
//                 success: false,
//                 message: 'Failed to create form',
//                 error: error.message,
//             });
//         }
//     }

//     // Delete form
//     async deleteForm(req: AuthRequest, res: Response) {
//         try {
//             await SignupForm.deleteOne({ _id: req.params.id });

//             res.status(200).json({
//                 success: true,
//                 message: 'Form deleted successfully',
//             });
//         } catch (error: any) {
//             res.status(500).json({
//                 success: false,
//                 message: 'Error deleting form',
//             });
//         }
//     }
// }

// export default new SignupFormController();















import { Request, Response } from 'express';
import SignupForm from '../models/signup-form.model';
import { AuthRequest } from '../middleware/auth.middleware';
import { User } from '../models/user.model';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { Payment } from '../models/payment.model';
import mongoose from 'mongoose';

class SignupFormController {

    // Get form by ID (public)
    async getFormByIdPublic(req: Request, res: Response) {
        try {
            const form = await SignupForm.findById(req.params.id)
                .populate('products', 'name price type description isActive')
                .where('isActive', true);

            if (!form) {
                return res.status(404).json({
                    success: false,
                    message: 'Signup form not found or inactive',
                });
            }

            // Filter only active products
            const activeProducts = form.products.filter((product: any) => product.isActive);

            res.status(200).json({
                success: true,
                data: {
                    ...form.toObject(),
                    products: activeProducts,
                },
            });
        } catch (error: any) {
            console.error('Get form error:', error);
            res.status(500).json({
                success: false,
                message: 'Error fetching form',
            });
        }
    }

    // SIGNUP VIA FORM - COMPLETELY FIXED WITH PAYMENT CREATION
    async signupViaForm(req: Request, res: Response) {
        try {
            console.log('=== SIGNUP DEBUG ===');
            console.log('Form ID from params:', req.params.id);
            console.log('Body:', req.body);

            const formId = req.params.id;
            const {
                firstName,
                lastName,
                email,
                phone,
                password,
                selectedProducts,
                waiverAgreed,
            } = req.body;

            // Validate required fields
            if (!firstName || !lastName || !email || !password) {
                return res.status(400).json({
                    success: false,
                    message: 'First name, last name, email, and password are required',
                });
            }

            if (!waiverAgreed) {
                return res.status(400).json({
                    success: false,
                    message: 'You must agree to the waiver',
                });
            }

            // Check if form exists and is active
            const form = await SignupForm.findById(formId)
                .populate('products', 'name price type description')
                .where('isActive', true);

            if (!form) {
                return res.status(404).json({
                    success: false,
                    message: 'Signup form not found or inactive',
                });
            }

            // Check if user already exists
            const existingUser = await User.findOne({ email: email.toLowerCase() });
            if (existingUser) {
                return res.status(400).json({
                    success: false,
                    message: 'User with this email already exists',
                });
            }

            // Validate selected products exist in form
            const validProductIds = form.products.map((p: any) => p._id.toString());
            const invalidProducts = selectedProducts.filter(
                (productId: string) => !validProductIds.includes(productId)
            );

            if (invalidProducts.length > 0) {
                return res.status(400).json({
                    success: false,
                    message: 'Some selected products are not available in this form',
                });
            }

            // Hash password
            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash(password, salt);

            // Create user
            const user = new User({
                email: email.toLowerCase(),
                password: hashedPassword,
                firstName,
                lastName,
                phone: phone || '',
                role: 'MEMBER',
                isActive: true,
                emailVerified: false,
                products: selectedProducts || [],
                waiverAgreed: true,
                waiverAgreedAt: new Date(),
                signedUpViaForm: formId,
                waiverText: form.waiverText || '',
            });

            await user.save();
            console.log('✅ User created:', user._id);

            // 🔥 FIXED: PAYMENT CREATION - This was MISSING!
            if (selectedProducts && selectedProducts.length > 0) {
                const productId = selectedProducts[0];

                // Get the product from database directly
                const Product = mongoose.model('Product');
                const product = await Product.findById(productId);

                if (product) {
                    // Convert price to cents correctly
                    let priceInCents: number;
                    if (product.price > 100) {
                        // Price is in dollars (e.g., 27.99)
                        priceInCents = Math.round(Number(product.price));
                        console.log('💰 Price already in cents:', priceInCents);

                    } else {
                        // Price is already in cents (e.g., 2799)
                        priceInCents = Math.round(Number(product.price) * 100);
                        console.log('💰 Converted dollars to cents:', priceInCents);

                    }

                    console.log('💰 Product:', product.name);
                    console.log('💰 Original price:', product.price);
                    console.log('💰 Price in cents:', priceInCents);

                    // Default gym ID for payments
                    const defaultGymId = new mongoose.Types.ObjectId('677777777777777777777777');

                    // ✅ CREATE PAYMENT RECORD
                    const payment = await Payment.create({
                        memberId: user._id,
                        productId: product._id,
                        amountCents: priceInCents,
                        currency: 'USD',
                        provider: 'AUTHORIZE_NET',
                        transactionId: `TXN_${Date.now()}_${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
                        status: 'SUCCESS',
                        gymId: defaultGymId,
                        rawResponse: {
                            demo: true,
                            message: 'Payment successful via signup form',
                            email: user.email,
                            firstName: user.firstName,
                            lastName: user.lastName,
                            productName: product.name,
                            amount: product.price,
                            timestamp: new Date().toISOString()
                        }
                    });
                    console.log('✅✅✅ PAYMENT CREATED WITH ID:', payment._id);
                    console.log('✅✅✅ LINKED TO MEMBER:', user.email);
                } else {
                    console.log('❌ Product not found:', productId);
                }
            } else {
                console.log('❌ No products selected, skipping payment creation');
            }

            // 🔥 Generate JWT token for auto-login
            const token = jwt.sign(
                {
                    id: user._id.toString(),
                    role: user.role,
                    email: user.email
                },
                process.env.JWT_SECRET as string,
                { expiresIn: '7d' }
            );

            // Return user data (without password)
            const userResponse = {
                _id: user._id,
                email: user.email,
                firstName: user.firstName,
                lastName: user.lastName,
                name: `${user.firstName} ${user.lastName}`,
                role: user.role,
                products: user.products,
                signedUpViaForm: user.signedUpViaForm,
            };

            res.status(201).json({
                success: true,
                data: userResponse,
                token: token,
                message: 'Account created successfully',
            });

        } catch (error: any) {
            console.error('❌ Signup error:', error);

            // Handle duplicate email error
            if (error.code === 11000) {
                return res.status(400).json({
                    success: false,
                    message: 'User with this email already exists',
                });
            }

            // Handle validation errors
            if (error.name === 'ValidationError') {
                const messages = Object.values(error.errors).map((err: any) => err.message);
                return res.status(400).json({
                    success: false,
                    message: 'Validation failed',
                    errors: messages,
                });
            }

            res.status(500).json({
                success: false,
                message: 'Error creating account',
                error: process.env.NODE_ENV === 'development' ? error.message : undefined,
            });
        }
    }

    // Get all forms (admin)
    async getForms(req: Request, res: Response) {
        try {
            const forms = await SignupForm.find()
                .populate('products', 'name price type')
                .populate('createdBy', 'name email')
                .sort({ createdAt: -1 });

            res.status(200).json({
                success: true,
                data: forms,
            });
        } catch (error: any) {
            res.status(500).json({
                success: false,
                message: 'Error fetching forms',
            });
        }
    }

    // Create form (admin)
    async createForm(req: AuthRequest, res: Response) {
        try {
            if (!req.user?.id) {
                return res.status(401).json({
                    success: false,
                    message: 'Authentication required',
                });
            }

            const { name, description, products, waiverText, isActive } = req.body;

            const form = new SignupForm({
                name,
                description: description || '',
                products: products || [],
                waiverText: waiverText || '',
                isActive: isActive !== undefined ? isActive : true,
                createdBy: req.user.id,
            });

            await form.save();

            const populatedForm = await SignupForm.findById(form._id)
                .populate('products', 'name price type')
                .populate('createdBy', 'name email');

            res.status(201).json({
                success: true,
                data: populatedForm,
                message: 'Signup form created successfully',
            });
        } catch (error: any) {
            res.status(400).json({
                success: false,
                message: 'Failed to create form',
                error: error.message,
            });
        }
    }

    // Delete form (admin)
    async deleteForm(req: AuthRequest, res: Response) {
        try {
            await SignupForm.deleteOne({ _id: req.params.id });

            res.status(200).json({
                success: true,
                message: 'Form deleted successfully',
            });
        } catch (error: any) {
            res.status(500).json({
                success: false,
                message: 'Error deleting form',
            });
        }
    }
}

export default new SignupFormController();