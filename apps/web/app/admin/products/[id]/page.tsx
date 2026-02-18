'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Edit, Package, CheckCircle, XCircle, Trash2, AlertCircle } from 'lucide-react';
import { toast } from 'sonner';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useAuth } from '@/context/AuthContext';

interface Product {
    _id: string;
    name: string;
    description?: string;
    price: number;
    type: string;
    duration: string;
    billingType: string;
    billingInterval?: string;
    isActive: boolean;
    createdAt: string;
    createdBy: { name: string; email: string };
}

export default function ProductDetailsPage() {
    const { id } = useParams() as { id: string };
    const router = useRouter();
    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);
    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
    const [deleting, setDeleting] = useState(false);
    const { user } = useAuth();
    const role = user?.role;

    useEffect(() => {
        fetchProduct();
    }, [id]);

    const fetchProduct = async () => {
        try {
            setLoading(true);
            const response = await fetch(
                `${process.env.NEXT_PUBLIC_API_URL}/api/products/${id}`,
                { credentials: 'include' }
            );

            if (response.status === 401) {
                router.push('/login');
                return;
            }

            const data = await response.json();
            if (data.success) {
                setProduct(data.data);
            } else {
                toast.error("Product not found");
                router.push('/admin/products');
            }
        } catch (error) {
            console.error('Fetch product error:', error);
            toast.error("Failed to load product");
            router.push('/admin/products');
        } finally {
            setLoading(false);
        }
    };

    //delete function
    const handleDeleteProduct = async () => {
        try {
            setDeleting(true);
            const response = await fetch(
                `${process.env.NEXT_PUBLIC_API_URL}/api/products/${id}`,
                {
                    method: 'DELETE',
                    credentials: 'include',
                }
            );

            const data = await response.json();
            if (data.success) {
                toast.success('Product deleted successfully');
                router.push('/admin/products');
            } else {
                toast.error(data.message || 'Failed to delete product');
            }
        } catch (error) {
            console.error('Delete error:', error);
            toast.error('Failed to delete product');
        } finally {
            setDeleting(false);
            setDeleteDialogOpen(false);
        }
    };


    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
        }).format(amount);
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        });
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-linear-to-br from-gray-900 via-gray-800 to-gray-900 flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
            </div>
        );
    }

    if (!product) {
        return (
            <div className="min-h-screen bg-linear-to-br from-gray-900 via-gray-800 to-gray-900 flex items-center justify-center">
                <Card className="bg-gray-800/30 border-gray-700">
                    <CardContent className="pt-6">
                        <p className="text-white">Product not found</p>
                    </CardContent>
                </Card>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-linear-to-br from-gray-900 via-gray-800 to-gray-900">
            {/* Header */}
            <div className="border-b border-gray-700/50 bg-linear-to-r from-blue-900/20 via-purple-900/20 to-pink-900/20">
                <div className="container mx-auto px-6 py-8">
                    <div className="flex items-center justify-between">
                        <div>
                            <Button
                                variant="ghost"
                                className="text-gray-300 hover:text-white mb-4"
                                onClick={() => router.push('/admin/products')}
                            >
                                <ArrowLeft className="mr-2 h-4 w-4" />
                                Back to Products
                            </Button>
                            <h1 className="text-3xl font-bold text-white">
                                <Package className="inline-block mr-3 h-8 w-8 text-blue-400" />
                                Product Details
                            </h1>
                            <p className="text-gray-400">
                                View product information
                            </p>
                        </div>
                        {role === 'ADMIN' && (<Button
                            className="bg-linear-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 border-0"
                            onClick={() => router.push(`/admin/products/${id}/edit`)}
                        >
                            <Edit className="mr-2 h-4 w-4" />
                            Edit Product
                        </Button>)}
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="container mx-auto px-6 py-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Product Info Card */}
                    <Card className="bg-gray-800/30 border-gray-700 lg:col-span-2">
                        <CardHeader>
                            <CardTitle className="text-white">{product.name}</CardTitle>
                            <CardDescription className="text-gray-400">
                                Product ID: {product._id}
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            {/* Status & Price */}
                            <div className="flex items-center justify-between">
                                <Badge className={
                                    product.isActive
                                        ? "bg-green-500/20 text-green-400 border-green-500/30"
                                        : "bg-red-500/20 text-red-400 border-red-500/30"
                                }>
                                    {product.isActive ? (
                                        <>
                                            <CheckCircle className="h-3 w-3 mr-1" /> Active
                                        </>
                                    ) : (
                                        <>
                                            <XCircle className="h-3 w-3 mr-1" /> Inactive
                                        </>
                                    )}
                                </Badge>
                                <div className="text-2xl font-bold text-white">
                                    {formatCurrency(product.price)}
                                </div>
                            </div>

                            {/* Description */}
                            <div>
                                <h3 className="text-sm font-medium text-gray-400 mb-2">Description</h3>
                                <p className="text-white">
                                    {product.description || "No description provided"}
                                </p>
                            </div>

                            {/* Details Grid */}
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <h3 className="text-sm font-medium text-gray-400 mb-1">Type</h3>
                                    <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30 capitalize">
                                        {product.type}
                                    </Badge>
                                </div>
                                <div>
                                    <h3 className="text-sm font-medium text-gray-400 mb-1">Duration</h3>
                                    <Badge className="bg-purple-500/20 text-purple-400 border-purple-500/30 capitalize">
                                        {product.duration.replace('_', ' ')}
                                    </Badge>
                                </div>
                                <div>
                                    <h3 className="text-sm font-medium text-gray-400 mb-1">Billing Type</h3>
                                    <Badge className="bg-green-500/20 text-green-400 border-green-500/30 capitalize">
                                        {product.billingType.replace('_', ' ')}
                                    </Badge>
                                </div>
                                {product.billingInterval && (
                                    <div>
                                        <h3 className="text-sm font-medium text-gray-400 mb-1">Billing Interval</h3>
                                        <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-500/30 capitalize">
                                            {product.billingInterval}
                                        </Badge>
                                    </div>
                                )}
                            </div>

                            {/* Created Info */}
                            <div className="border-t border-gray-700 pt-4">
                                <h3 className="text-sm font-medium text-gray-400 mb-2">Created Information</h3>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <p className="text-sm text-gray-400">Created By</p>
                                        <p className="text-white">
                                            {product.createdBy?.name || 'Unknown'} ({product.createdBy?.email || 'No email'})
                                        </p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-400">Created Date</p>
                                        <p className="text-white">{formatDate(product.createdAt)}</p>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Actions Card */}
                    {role === 'ADMIN' && (<Card className="bg-gray-800/30 border-gray-700">
                        <CardHeader>
                            <CardTitle className="text-white">Actions</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <Button
                                className="w-full bg-linear-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 border-0"
                                onClick={() => router.push(`/admin/products/${id}/edit`)}
                            >
                                <Edit className="mr-2 h-4 w-4" />
                                Edit Product
                            </Button>
                            <Button
                                variant="outline"
                                className="w-full border-gray-600 text-gray-300 hover:bg-gray-700"
                                onClick={() => router.push('/admin/products')}
                            >
                                Back to Products List
                            </Button>
                            {/* <Button
                                variant="destructive"
                                className="w-full"
                                onClick={() => {
                                    if (confirm('Are you sure you want to delete this product?')) {
                                        fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/products/${id}`, {
                                            method: 'DELETE',
                                            credentials: 'include',
                                        })
                                            .then(() => {
                                                toast.success('Product deleted');
                                                router.push('/admin/products');
                                            })
                                            .catch(() => toast.error('Failed to delete'));
                                    }
                                }}
                            >
                                Delete Product
                            </Button> */}

                            {/* //new delte btn */}
                            <Button
                                variant="destructive"
                                className="w-full bg-linear-to-r from-red-600/80 to-pink-600/80 hover:from-red-700 hover:to-pink-700 border-red-500/30"
                                onClick={() => setDeleteDialogOpen(true)}
                            >
                                <Trash2 className="mr-2 h-4 w-4" />
                                Delete Product
                            </Button>
                        </CardContent>
                    </Card>)}


                    {/* DELETE CONFIRMATION DIALOG - ADD THIS AT THE END */}
                    <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
                        <DialogContent className="bg-gray-800 border-gray-700 text-white sm:max-w-125">
                            <DialogHeader>
                                <DialogTitle className="flex items-center text-xl text-white">
                                    <AlertCircle className="mr-2 h-5 w-5 text-red-400" />
                                    Delete Product
                                </DialogTitle>
                                <DialogDescription className="text-gray-400">
                                    This action cannot be undone. This will permanently delete the product and remove all associated data.
                                </DialogDescription>
                            </DialogHeader>

                            <div className="py-4">
                                <div className="bg-red-900/20 border border-red-500/30 rounded-lg p-4 mb-4">
                                    <div className="flex items-start">
                                        <AlertCircle className="h-5 w-5 text-red-400 mr-3 shrink-0 mt-0.5" />
                                        <div>
                                            <h4 className="font-medium text-red-300 mb-1">
                                                You are about to delete:
                                            </h4>
                                            <p className="text-white font-semibold">{product?.name}</p>
                                            {product?.description && (
                                                <p className="text-gray-400 text-sm mt-1">
                                                    {product.description}
                                                </p>
                                            )}
                                            <div className="flex items-center gap-3 mt-3">
                                                <Badge className="bg-gray-700 text-gray-300">
                                                    Type: {product?.type}
                                                </Badge>
                                                <Badge className="bg-gray-700 text-gray-300">
                                                    Price: ${product?.price}
                                                </Badge>
                                                <Badge className={
                                                    product?.isActive
                                                        ? "bg-green-500/20 text-green-400"
                                                        : "bg-red-500/20 text-red-400"
                                                }>
                                                    {product?.isActive ? 'Active' : 'Inactive'}
                                                </Badge>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="bg-gray-900/50 rounded-lg p-4">
                                    <h4 className="font-medium text-gray-300 mb-2">Please confirm:</h4>
                                    <div className="space-y-2">
                                        <div className="flex items-center">
                                            <input
                                                type="checkbox"
                                                id="confirm-delete"
                                                className="mr-2 rounded bg-gray-700 border-gray-600 text-red-500 focus:ring-red-500"
                                            />
                                            <label htmlFor="confirm-delete" className="text-gray-300 text-sm">
                                                I understand this action is permanent
                                            </label>
                                        </div>
                                        <div className="flex items-center">
                                            <input
                                                type="checkbox"
                                                id="confirm-backup"
                                                className="mr-2 rounded bg-gray-700 border-gray-600 text-red-500 focus:ring-red-500"
                                            />
                                            <label htmlFor="confirm-backup" className="text-gray-300 text-sm">
                                                I have backed up any important data
                                            </label>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <DialogFooter className="flex-col sm:flex-row gap-3">
                                <Button
                                    variant="outline"
                                    className="border-gray-600 text-gray-300 hover:bg-gray-700 sm:flex-1"
                                    onClick={() => setDeleteDialogOpen(false)}
                                    disabled={deleting}
                                >
                                    Cancel
                                </Button>
                                <Button
                                    variant="destructive"
                                    className="bg-linear-to-r from-red-600 to-pink-600 hover:from-red-700 hover:to-pink-700 border-0 sm:flex-1"
                                    onClick={handleDeleteProduct}
                                    disabled={deleting}
                                >
                                    {deleting ? (
                                        <>
                                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                                            Deleting...
                                        </>
                                    ) : (
                                        <>
                                            <Trash2 className="mr-2 h-4 w-4" />
                                            Delete Permanently
                                        </>
                                    )}
                                </Button>
                            </DialogFooter>
                        </DialogContent>
                    </Dialog>
                </div>
            </div>
        </div>
    );
}