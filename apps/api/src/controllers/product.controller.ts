




//new simple file 

import { Request, Response } from 'express';
import Product from '../models/product.model';
import { AuthRequest } from '../middleware/auth.middleware';
import {
    ProductType,
    DurationType,
    BillingType,
    BillingInterval,
} from '../models/product.enums';

class ProductController {
    // SIMPLE: Get all products
    async getProducts(req: Request, res: Response) {
        try {
            const { type, isActive, search, page = 1, limit = 20 } = req.query;

            // Simple query
            const query: any = {};
            if (type) query.type = type;
            if (isActive !== undefined) query.isActive = isActive === 'true';

            // Simple search
            if (search) {
                query.$or = [
                    { name: { $regex: search, $options: 'i' } },
                    { description: { $regex: search, $options: 'i' } },
                ];
            }

            // Simple pagination
            const skip = (Number(page) - 1) * Number(limit);

            const [products, total] = await Promise.all([
                Product.find(query)
                    .populate('createdBy', 'name email')
                    .populate('updatedBy', 'name email')
                    .sort({ createdAt: -1 })
                    .skip(skip)
                    .limit(Number(limit)),
                Product.countDocuments(query),
            ]);

            res.status(200).json({
                success: true,
                data: products,
                pagination: {
                    total,
                    page: Number(page),
                    limit: Number(limit),
                    pages: Math.ceil(total / Number(limit)),
                },
            });
        } catch (error: any) {
            console.error('Get products error:', error);
            res.status(500).json({
                success: false,
                message: 'Error fetching products',
            });
        }
    }

    // SIMPLE: Create product (5 fields only!)
    async createProduct(req: AuthRequest, res: Response) {
        try {
            // Validate authentication
            if (!req.user?.id) {
                return res.status(401).json({
                    success: false,
                    message: 'Authentication required',
                });
            }

            const {
                name,
                description,
                price,
                type,
                duration,
                billingType,
                billingInterval,
                isActive = true,
            } = req.body;

            // SIMPLE VALIDATION (5 fields only!)
            const errors: string[] = [];

            if (!name?.trim()) errors.push('Product name is required');
            if (!price || isNaN(Number(price)) || Number(price) <= 0) {
                errors.push('Valid price is required');
            }
            if (!type?.trim()) errors.push('Product type is required');
            if (!duration?.trim()) errors.push('Duration is required');
            if (!billingType?.trim()) errors.push('Billing type is required');

            // Validate against SIMPLE enums
            if (!Object.values(ProductType).includes(type as ProductType)) {
                errors.push(`Type must be: ${Object.values(ProductType).join(', ')}`);
            }
            if (!Object.values(DurationType).includes(duration as DurationType)) {
                errors.push(`Duration must be: ${Object.values(DurationType).join(', ')}`);
            }
            if (!Object.values(BillingType).includes(billingType as BillingType)) {
                errors.push(`Billing must be: ${Object.values(BillingType).join(', ')}`);
            }

            // Validate billing interval for recurring
            if (billingType === 'recurring' && !billingInterval) {
                errors.push('Billing interval is required for recurring billing');
            }
            if (billingType === 'recurring' && billingInterval &&
                !Object.values(BillingInterval).includes(billingInterval as BillingInterval)) {
                errors.push(`Billing interval must be: ${Object.values(BillingInterval).join(', ')}`);
            }

            if (errors.length > 0) {
                return res.status(400).json({
                    success: false,
                    message: 'Validation failed',
                    errors,
                });
            }

            // SIMPLE PRODUCT DATA (8 fields max!)
            const productData: any = {
                name: name.trim(),
                description: description?.trim() || '',
                price: Number(price),
                type,
                duration,
                billingType,
                isActive: Boolean(isActive),
                createdBy: req.user.id,
                updatedBy: req.user.id,
            };

            // Only add billingInterval if recurring
            if (billingType === 'recurring') {
                productData.billingInterval = billingInterval;
            }

            console.log('Creating product:', productData);

            // Create and save
            const product = new Product(productData);
            await product.save();

            // Simple populate
            const populatedProduct = await Product.findById(product._id)
                .populate('createdBy', 'name email')
                .populate('updatedBy', 'name email');

            res.status(201).json({
                success: true,
                data: populatedProduct,
                message: 'Product created successfully',
            });

        } catch (error: any) {
            console.error('Create product error:', error);

            // Simple error handling
            let statusCode = 500;
            let errorMessage = 'Failed to create product';

            if (error.name === 'ValidationError') {
                statusCode = 400;
                errorMessage = 'Validation failed';
            } else if (error.code === 11000) {
                statusCode = 409;
                errorMessage = 'Product with this name already exists';
            }

            res.status(statusCode).json({
                success: false,
                message: errorMessage,
                error: process.env.NODE_ENV === 'development' ? error.message : undefined,
            });
        }
    }

    // SIMPLE: Get single product
    async getProductById(req: Request, res: Response) {
        try {
            const product = await Product.findById(req.params.id)
                .populate('createdBy', 'name email')
                .populate('updatedBy', 'name email');

            if (!product) {
                return res.status(404).json({
                    success: false,
                    message: 'Product not found',
                });
            }

            res.status(200).json({
                success: true,
                data: product,
            });
        } catch (error: any) {
            console.error('Get product error:', error);
            res.status(500).json({
                success: false,
                message: 'Error fetching product',
            });
        }
    }

    // SIMPLE: Update product
    async updateProduct(req: AuthRequest, res: Response) {
        try {
            const product = await Product.findById(req.params.id);

            if (!product) {
                return res.status(404).json({
                    success: false,
                    message: 'Product not found',
                });
            }

            // Simple update
            const updateData = { ...req.body };

            // Add updatedBy
            if (req.user?.id) {
                updateData.updatedBy = req.user.id;
            }

            // Update
            Object.assign(product, updateData);
            await product.save();

            res.status(200).json({
                success: true,
                data: product,
                message: 'Product updated successfully',
            });
        } catch (error: any) {
            console.error('Update product error:', error);
            res.status(500).json({
                success: false,
                message: 'Error updating product',
            });
        }
    }

    // SIMPLE: Delete product (soft delete)
    async deleteProduct(req: AuthRequest, res: Response) {
        try {
            const product = await Product.findById(req.params.id);

            if (!product) {
                return res.status(404).json({
                    success: false,
                    message: 'Product not found',
                });
            }

            // Simple soft delete
            product.isActive = false;
            if (req.user?.id) {
                product.updatedBy = req.user.id;
            }
            await product.save();

            res.status(200).json({
                success: true,
                message: 'Product deactivated successfully',
            });
        } catch (error: any) {
            console.error('Delete product error:', error);
            res.status(500).json({
                success: false,
                message: 'Error deleting product',
            });
        }
    }

    // SIMPLE: Toggle status
    async toggleProductStatus(req: AuthRequest, res: Response) {
        try {
            const product = await Product.findById(req.params.id);

            if (!product) {
                return res.status(404).json({
                    success: false,
                    message: 'Product not found',
                });
            }

            product.isActive = !product.isActive;
            if (req.user?.id) {
                product.updatedBy = req.user.id;
            }
            await product.save();

            res.status(200).json({
                success: true,
                data: product,
                message: `Product ${product.isActive ? 'activated' : 'deactivated'}`,
            });
        } catch (error: any) {
            console.error('Toggle status error:', error);
            res.status(500).json({
                success: false,
                message: 'Error toggling status',
            });
        }
    }

    // SIMPLE: Get stats (optional - can remove if not needed)
    async getProductStats(req: AuthRequest, res: Response) {
        try {
            const [total, active, byType] = await Promise.all([
                Product.countDocuments(),
                Product.countDocuments({ isActive: true }),
                Product.aggregate([
                    { $group: { _id: '$type', count: { $sum: 1 } } }
                ]),
            ]);

            res.status(200).json({
                success: true,
                data: {
                    total,
                    active,
                    byType,
                },
            });
        } catch (error: any) {
            console.error('Get stats error:', error);
            res.status(500).json({
                success: false,
                message: 'Error fetching stats',
            });
        }
    }
}

export default new ProductController();