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
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { ArrowLeft, Save, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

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
}

export default function EditProductPage() {
    const { id } = useParams() as { id: string };
    const router = useRouter();
    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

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
                toast.error("Failed to fetch product");
                router.push('/admin/products');
            }
        } catch (error) {
            console.error('Fetch product error:', error);
            toast.error("Failed to fetch product");
            router.push('/admin/products');
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!product) return;

        try {
            setSaving(true);
            const response = await fetch(
                `${process.env.NEXT_PUBLIC_API_URL}/api/products/${id}`,
                {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    credentials: 'include',
                    body: JSON.stringify(product),
                }
            );

            const data = await response.json();
            if (data.success) {
                toast.success("Product updated successfully");
                router.push('/admin/products');
            } else {
                toast.error(data.message || "Failed to update product");
            }
        } catch (error: any) {
            console.error('Update error:', error);
            toast.error("Failed to update product");
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
            </div>
        );
    }

    if (!product) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex items-center justify-center">
                <Card className="bg-gray-800/30 border-gray-700">
                    <CardContent className="pt-6">
                        <p className="text-white">Product not found</p>
                    </CardContent>
                </Card>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
            {/* Header */}
            <div className="border-b border-gray-700/50 bg-gradient-to-r from-blue-900/20 via-purple-900/20 to-pink-900/20">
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
                                Edit Product
                            </h1>
                            <p className="text-gray-400">
                                Update product details
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="container mx-auto px-6 py-8">
                <Card className="bg-gray-800/30 border-gray-700 max-w-2xl mx-auto">
                    <CardHeader>
                        <CardTitle className="text-white">Product Details</CardTitle>
                        <CardDescription className="text-gray-400">
                            Update the product information
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* Product Name */}
                            <div className="space-y-2">
                                <Label className="text-gray-300">Product Name *</Label>
                                <Input
                                    value={product.name}
                                    onChange={(e) => setProduct({ ...product, name: e.target.value })}
                                    className="bg-gray-900/50 border-gray-600 text-white"
                                    placeholder="e.g., Monthly Membership"
                                    required
                                />
                            </div>

                            {/* Price & Type */}
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label className="text-gray-300">Price ($) *</Label>
                                    <Input
                                        type="number"
                                        value={product.price}
                                        onChange={(e) => setProduct({ ...product, price: parseFloat(e.target.value) || 0 })}
                                        className="bg-gray-900/50 border-gray-600 text-white"
                                        placeholder="29.99"
                                        required
                                        min="0"
                                        step="0.01"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label className="text-gray-300">Product Type *</Label>
                                    <Select
                                        value={product.type}
                                        onValueChange={(value) => setProduct({ ...product, type: value })}
                                    >
                                        <SelectTrigger className="bg-gray-900/50 border-gray-600 text-white">
                                            <SelectValue placeholder="Select type" />
                                        </SelectTrigger>
                                        <SelectContent className="bg-gray-800 border-gray-700 text-white">
                                            <SelectItem value="membership" className="hover:bg-gray-700">
                                                Membership
                                            </SelectItem>
                                            <SelectItem value="class" className="hover:bg-gray-700">
                                                Class
                                            </SelectItem>
                                            <SelectItem value="product" className="hover:bg-gray-700">
                                                Product
                                            </SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>

                            {/* Duration & Billing */}
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label className="text-gray-300">Duration *</Label>
                                    <Select
                                        value={product.duration}
                                        onValueChange={(value) => setProduct({ ...product, duration: value })}
                                    >
                                        <SelectTrigger className="bg-gray-900/50 border-gray-600 text-white">
                                            <SelectValue placeholder="Select duration" />
                                        </SelectTrigger>
                                        <SelectContent className="bg-gray-800 border-gray-700 text-white">
                                            <SelectItem value="ongoing" className="hover:bg-gray-700">
                                                Ongoing
                                            </SelectItem>
                                            <SelectItem value="limited_time" className="hover:bg-gray-700">
                                                Limited Time
                                            </SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="space-y-2">
                                    <Label className="text-gray-300">Billing Type *</Label>
                                    <Select
                                        value={product.billingType}
                                        onValueChange={(value) => setProduct({ ...product, billingType: value })}
                                    >
                                        <SelectTrigger className="bg-gray-900/50 border-gray-600 text-white">
                                            <SelectValue placeholder="Select billing" />
                                        </SelectTrigger>
                                        <SelectContent className="bg-gray-800 border-gray-700 text-white">
                                            <SelectItem value="one_time" className="hover:bg-gray-700">
                                                One Time
                                            </SelectItem>
                                            <SelectItem value="recurring" className="hover:bg-gray-700">
                                                Recurring
                                            </SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>

                            {/* Billing Interval (if recurring) */}
                            {product.billingType === 'recurring' && (
                                <div className="space-y-2">
                                    <Label className="text-gray-300">Billing Interval *</Label>
                                    <Select
                                        value={product.billingInterval || 'monthly'}
                                        onValueChange={(value) => setProduct({ ...product, billingInterval: value })}
                                    >
                                        <SelectTrigger className="bg-gray-900/50 border-gray-600 text-white">
                                            <SelectValue placeholder="Select interval" />
                                        </SelectTrigger>
                                        <SelectContent className="bg-gray-800 border-gray-700 text-white">
                                            <SelectItem value="monthly" className="hover:bg-gray-700">
                                                Monthly
                                            </SelectItem>
                                            <SelectItem value="yearly" className="hover:bg-gray-700">
                                                Yearly
                                            </SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            )}

                            {/* Description */}
                            <div className="space-y-2">
                                <Label className="text-gray-300">Description</Label>
                                <Input
                                    value={product.description || ''}
                                    onChange={(e) => setProduct({ ...product, description: e.target.value })}
                                    className="bg-gray-900/50 border-gray-600 text-white"
                                    placeholder="Brief description"
                                />
                            </div>

                            {/* Active Status */}
                            <div className="flex items-center space-x-2">
                                <Switch
                                    checked={product.isActive}
                                    onCheckedChange={(checked) =>
                                        setProduct({ ...product, isActive: checked })
                                    }
                                    className="data-[state=checked]:bg-green-500"
                                />
                                <Label className="text-gray-300">Active Product</Label>
                            </div>

                            {/* Buttons */}
                            <div className="flex gap-4 pt-4">
                                <Button
                                    type="button"
                                    variant="outline"
                                    className="border-gray-600 text-gray-300 hover:bg-gray-700 flex-1"
                                    onClick={() => router.push('/admin/products')}
                                    disabled={saving}
                                >
                                    Cancel
                                </Button>
                                <Button
                                    type="submit"
                                    className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 border-0 flex-1"
                                    disabled={saving}
                                >
                                    {saving ? (
                                        <>
                                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                            Saving...
                                        </>
                                    ) : (
                                        <>
                                            <Save className="mr-2 h-4 w-4" />
                                            Update Product
                                        </>
                                    )}
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}