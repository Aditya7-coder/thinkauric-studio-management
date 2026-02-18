'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Package, Check, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { Badge } from '@/components/ui/badge';

interface Product {
    _id: string;
    name: string;
    price: number;
    type: string;
    description?: string;
}

export default function AddProductPage() {
    const params = useParams();
    const router = useRouter();
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedProduct, setSelectedProduct] = useState<string | null>(null);
    const [adding, setAdding] = useState(false);

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            console.log('📦 Fetching products...');
            const response = await fetch(
                `${process.env.NEXT_PUBLIC_API_URL}/api/products`,
                {
                    credentials: 'include',
                    headers: {
                        'Content-Type': 'application/json'
                    }
                }
            );

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();
            console.log('✅ Products fetched:', data);

            // Handle different response structures
            const productsList = data.products || data.data || data || [];
            setProducts(productsList);

            if (productsList.length === 0) {
                toast.info('No products available. Create one first.');
            }
        } catch (error) {
            console.error('❌ Failed to fetch products:', error);
            toast.error('Failed to load products');
        } finally {
            setLoading(false);
        }
    };

    const handleAddProduct = async () => {
        if (!selectedProduct) {
            toast.error('Please select a product');
            return;
        }

        setAdding(true);
        try {
            console.log('📦 Adding product:', selectedProduct, 'to member:', params.id);

            const response = await fetch(
                `${process.env.NEXT_PUBLIC_API_URL}/api/members/${params.id}/products`,
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    credentials: 'include',
                    body: JSON.stringify({
                        productId: selectedProduct
                    })
                }
            );

            const data = await response.json();
            console.log('✅ Add product response:', data);

            if (response.ok) {
                toast.success('Product added successfully');
                router.push(`/admin/members/${params.id}`);
            } else {
                throw new Error(data.message || 'Failed to add product');
            }
        } catch (error: any) {
            console.error('❌ Failed to add product:', error);
            toast.error(error.message || 'Failed to add product');
        } finally {
            setAdding(false);
        }
    };

    // Format price from cents to dollars
    const formatPrice = (price: number) => {
        if (!price) return '$0.00';
        return `$${(price / 100).toFixed(2)}`;
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 p-6">
            <div className="max-w-3xl mx-auto">
                <Button
                    variant="ghost"
                    onClick={() => router.back()}
                    className="mb-6 text-gray-400 hover:text-white"
                >
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    Back to Member
                </Button>

                <Card className="bg-gray-800/30 border-gray-700">
                    <CardHeader>
                        <CardTitle className="text-white">Add Product to Member</CardTitle>
                        <p className="text-sm text-gray-400">
                            Select a product to assign to this member
                        </p>
                    </CardHeader>
                    <CardContent>
                        {loading ? (
                            <div className="text-center py-12">
                                <Loader2 className="h-8 w-8 animate-spin text-blue-500 mx-auto mb-4" />
                                <p className="text-gray-400">Loading products...</p>
                            </div>
                        ) : products.length === 0 ? (
                            <div className="text-center py-12">
                                <Package className="h-12 w-12 mx-auto text-gray-500 mb-4" />
                                <h3 className="text-lg font-medium text-white mb-2">No Products Found</h3>
                                <p className="text-gray-400 mb-6">
                                    Create a product first before assigning to members.
                                </p>
                                <Button
                                    onClick={() => router.push('/admin/products')}
                                    className="bg-blue-600 hover:bg-blue-700"
                                >
                                    Go to Products
                                </Button>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {products.map((product) => (
                                    <div
                                        key={product._id}
                                        onClick={() => setSelectedProduct(product._id)}
                                        className={`p-4 rounded-lg border cursor-pointer transition-all ${selectedProduct === product._id
                                                ? 'bg-blue-600/20 border-blue-500'
                                                : 'bg-gray-900/50 border-gray-700 hover:border-gray-600'
                                            }`}
                                    >
                                        <div className="flex items-start justify-between">
                                            <div className="flex items-start gap-3">
                                                <Package className={`h-5 w-5 mt-1 ${selectedProduct === product._id
                                                        ? 'text-blue-400'
                                                        : 'text-gray-500'
                                                    }`} />
                                                <div>
                                                    <div className="flex items-center gap-2">
                                                        <h3 className="font-medium text-white">
                                                            {product.name || 'Unnamed Product'}
                                                        </h3>
                                                        <Badge className="bg-gray-700 text-gray-300">
                                                            {product.type || 'Standard'}
                                                        </Badge>
                                                    </div>
                                                    <p className="text-sm text-gray-400 mt-1">
                                                        {product.description || 'No description available'}
                                                    </p>
                                                    <p className="text-lg font-bold text-white mt-2">
                                                        {formatPrice(product.price)}
                                                    </p>
                                                </div>
                                            </div>
                                            {selectedProduct === product._id && (
                                                <Check className="h-5 w-5 text-blue-400" />
                                            )}
                                        </div>
                                    </div>
                                ))}

                                <div className="flex gap-3 pt-6">
                                    <Button
                                        onClick={handleAddProduct}
                                        disabled={!selectedProduct || adding}
                                        className="bg-blue-600 hover:bg-blue-700 flex-1"
                                    >
                                        {adding ? (
                                            <>
                                                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                                                Adding...
                                            </>
                                        ) : (
                                            'Add Product'
                                        )}
                                    </Button>
                                    <Button
                                        variant="outline"
                                        onClick={() => router.back()}
                                        className="flex-1"
                                    >
                                        Cancel
                                    </Button>
                                </div>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}