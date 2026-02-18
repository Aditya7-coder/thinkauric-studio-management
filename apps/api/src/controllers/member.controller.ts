import { Request, Response } from "express";
import { User } from "../models/user.model";
import { populate } from "dotenv";

export const getMembers = async (req: Request, res: Response) => {
    try {
        const members = await User.find({ role: 'MEMBER' })
            .select('-password')
            .sort({ createdAt: -1 });

        res.json({
            success: true,
            members: members
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to fetch members'
        });
    }
};

export const getMemberById = async (req: Request, res: Response) => {
    try {
        const member = await User.findOne({
            _id: req.params.id,
            role: 'MEMBER'
        })
            .select('-password')
            .populate('products', 'name price type description'); // 🔥 ADD THIS LINE


        if (!member) {
            return res.status(404).json({
                success: false,
                message: 'Member not found'
            });
        }

        res.json({
            success: true,
            member
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to fetch member'
        });
    }
};



export const updateMember = async (req: Request, res: Response) => {
    try {
        const { firstName, lastName, email, phone } = req.body;

        const member = await User.findOneAndUpdate(
            { _id: req.params.id, role: 'MEMBER' },
            { firstName, lastName, email, phone },
            { new: true, runValidators: true }
        ).select('-password');

        if (!member) {
            return res.status(404).json({
                success: false,
                message: 'Member not found'
            });
        }

        res.json({
            success: true,
            member
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to update member'
        });
    }
};


export const addProductToMember = async (req: Request, res: Response) => {
    try {
        const { productId } = req.body;

        const member = await User.findOneAndUpdate(
            { _id: req.params.id, role: 'MEMBER' },
            { $push: { products: productId } },
            { new: true }
        ).select('-password');

        res.json({
            success: true,
            member
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to add product'
        });
    }
};

export const cancelProduct = async (req: Request, res: Response) => {
    try {
        const { productId } = req.params;

        const member = await User.findOneAndUpdate(
            { _id: req.params.id, role: 'MEMBER' },
            { $pull: { products: productId } },
            { new: true }
        ).select('-password');

        res.json({
            success: true,
            message: 'Product cancelled successfully'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to cancel product'
        });
    }
};