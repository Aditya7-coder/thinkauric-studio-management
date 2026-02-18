











//new simple page



'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import {
    Plus,
    Search,
    MoreVertical,
    Edit,
    Trash2,
    Eye,
    RefreshCw,
    Package,
    CheckCircle,
    XCircle,
    AlertCircle,
} from 'lucide-react';
import { toast } from 'sonner';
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
}

// SIMPLE FORM - Only 5 required fields!
interface NewProductForm {
    name: string;
    description: string;
    price: string;
    type: string;
    duration: string;
    billingType: string;
    billingInterval: string;
    isActive: boolean;
}

export default function ProductsPage() {
    const router = useRouter();
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [deleteProductId, setDeleteProductId] = useState<string | null>(null);
    const [deleting, setDeleting] = useState(false);
    const { user } = useAuth();
    const role = user?.role;

    // SIMPLE CREATE DIALOG
    const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
    const [newProduct, setNewProduct] = useState<NewProductForm>({
        name: '',
        description: '',
        price: '',
        type: 'membership',  // Simple types
        duration: 'ongoing',
        billingType: 'one_time',
        billingInterval: 'monthly',
        isActive: true,
    });

    // ========== SIMPLE FUNCTIONS ==========

    // Fetch products
    const fetchProducts = async () => {
        try {
            setLoading(true);
            const response = await fetch(
                `${process.env.NEXT_PUBLIC_API_URL}/api/products`,
                { credentials: 'include' }
            );

            if (response.status === 401) {
                router.push('/login');
                return;
            }

            const data = await response.json();
            if (data.success) {
                setProducts(data.data);
            } else {
                toast.error("Failed to fetch products");
            }
        } catch (error: any) {
            console.error('Fetch products error:', error);
            toast.error("Failed to fetch products");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    // SIMPLE CREATE PRODUCT - Only 5 fields!
    const handleCreateProduct = async () => {
        try {
            console.log('Creating product:', newProduct);

            // SIMPLE VALIDATION - 5 fields only
            if (!newProduct.name || !newProduct.price) {
                toast.error("Name and price are required");
                return;
            }

            const price = parseFloat(newProduct.price);
            if (isNaN(price) || price <= 0) {
                toast.error("Please enter a valid price");
                return;
            }

            if (!newProduct.type || !newProduct.duration || !newProduct.billingType) {
                toast.error("Please fill all required fields");
                return;
            }

            // SIMPLE PRODUCT DATA
            const productData: any = {
                name: newProduct.name.trim(),
                description: newProduct.description?.trim() || '',
                price: price,
                type: newProduct.type,
                duration: newProduct.duration,
                billingType: newProduct.billingType,
                isActive: newProduct.isActive,
            };

            // Only add billingInterval if recurring
            if (newProduct.billingType === 'recurring') {
                productData.billingInterval = newProduct.billingInterval;
            }

            console.log('Sending:', productData);

            const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/products`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                credentials: 'include',
                body: JSON.stringify(productData),
            });

            const data = await response.json();
            console.log('Response:', data);

            if (data.success) {
                toast.success("Product created successfully");
                setIsCreateDialogOpen(false);
                // Reset to simple form
                setNewProduct({
                    name: '',
                    description: '',
                    price: '',
                    type: 'membership',
                    duration: 'ongoing',
                    billingType: 'one_time',
                    billingInterval: 'monthly',
                    isActive: true,
                });
                fetchProducts();
            } else {
                toast.error(data.message || "Failed to create product");
            }
        } catch (error: any) {
            console.error('Create product error:', error);
            toast.error("Failed to create product");
        }
    };

    // SIMPLE TOGGLE STATUS
    const handleToggleStatus = async (productId: string, currentStatus: boolean) => {
        try {
            const response = await fetch(
                `${process.env.NEXT_PUBLIC_API_URL}/api/products/${productId}/toggle-status`,
                { method: 'PATCH', credentials: 'include' }
            );

            const data = await response.json();
            if (data.success) {
                toast.success(`Product ${!currentStatus ? 'activated' : 'deactivated'}`);
                fetchProducts();
            } else {
                toast.error("Failed to update status");
            }
        } catch (error) {
            console.error('Toggle status error:', error);
            toast.error("Failed to update status");
        }
    };

    // SIMPLE DELETE
    const handleDeleteProduct = async (productId: string) => {
        if (!confirm('Are you sure you want to delete this product?')) return;

        try {
            const response = await fetch(
                `${process.env.NEXT_PUBLIC_API_URL}/api/products/${productId}`,
                { method: 'DELETE', credentials: 'include' }
            );

            const data = await response.json();
            if (data.success) {
                toast.success("Product deleted");
                fetchProducts();
            } else {
                toast.error("Failed to delete product");
            }
        } catch (error) {
            console.error('Delete error:', error);
            toast.error("Failed to delete product");
        }
    };

    // const handleDeleteProduct = async (
    //     productId: string,
    //     options?: {
    //         redirectTo?: string;
    //         onSuccess?: () => void;
    //     }
    // ) => {
    //     const confirmed = confirm("Are you sure you want to delete this product?");
    //     if (!confirmed) return;

    //     try {
    //         setDeleting(true);

    //         const response = await fetch(
    //             `${process.env.NEXT_PUBLIC_API_URL}/api/products/${productId}`,
    //             {
    //                 method: "DELETE",
    //                 credentials: "include",
    //             }
    //         );

    //         const data = await response.json();

    //         if (data.success) {
    //             toast.success(data.message || "Product deleted successfully");

    //             // Option 1: Redirect if provided
    //             if (options?.redirectTo) {
    //                 router.push(options.redirectTo);
    //             }

    //             // Option 2: Run callback (e.g. refresh list)
    //             if (options?.onSuccess) {
    //                 options.onSuccess();
    //             }
    //         } else {
    //             toast.error(data.message || "Failed to delete product");
    //         }
    //     } catch (error) {
    //         console.error("Delete error:", error);
    //         toast.error("Something went wrong while deleting");
    //     } finally {
    //         setDeleting(false);
    //         setDeleteDialogOpen?.(false); // Optional if dialog exists
    //     }
    // };


    const handleConfirmDelete = async () => {
        if (!deleteProductId) return;

        try {
            setDeleting(true);
            const response = await fetch(
                `${process.env.NEXT_PUBLIC_API_URL}/api/products/${deleteProductId}`,
                { method: 'DELETE', credentials: 'include' }
            );

            const data = await response.json();
            if (data.success) {
                toast.success("Product deleted");
                fetchProducts();
            } else {
                toast.error("Failed to delete product");
            }
        } catch (error) {
            console.error('Delete error:', error);
            toast.error("Failed to delete product");
        } finally {
            setDeleting(false);
            setDeleteProductId(null);
        }
    };


    // SIMPLE FILTER
    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (product.description && product.description.toLowerCase().includes(searchTerm.toLowerCase()))
    );

    // ========== HELPER FUNCTIONS ==========

    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
        }).format(amount);
    };

    const getStatusBadge = (isActive: boolean) => {
        return isActive ? (
            <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
                <CheckCircle className="h-3 w-3 mr-1" /> Active
            </Badge>
        ) : (
            <Badge className="bg-red-500/20 text-red-400 border-red-500/30">
                <XCircle className="h-3 w-3 mr-1" /> Inactive
            </Badge>
        );
    };

    const getTypeBadge = (type: string) => {
        const colors: Record<string, string> = {
            membership: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
            class: 'bg-green-500/20 text-green-400 border-green-500/30',
            product: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
        };
        return colors[type] || 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    };

    // const handleDeleteProduct = async () => {
    //     try {
    //         setDeleting(true);
    //         const response = await fetch(
    //             `${process.env.NEXT_PUBLIC_API_URL}/api/products/${id}`,
    //             {
    //                 method: 'DELETE',
    //                 credentials: 'include',
    //             }
    //         );

    //         const data = await response.json();
    //         if (data.success) {
    //             toast.success('Product deleted successfully');
    //             router.push('/admin/products');
    //         } else {
    //             toast.error(data.message || 'Failed to delete product');
    //         }
    //     } catch (error) {
    //         console.error('Delete error:', error);
    //         toast.error('Failed to delete product');
    //     } finally {
    //         setDeleting(false);
    //         setDeleteDialogOpen(false);
    //     }
    // };

    // ========== RENDER ==========

    return (
        <div className="min-h-screen bg-linear-to-br from-gray-900 via-gray-800 to-gray-900">
            {/* Header */}
            <div className="border-b border-gray-700/50 bg-linear-to-r from-blue-900/20 via-purple-900/20 to-pink-900/20">
                <div className="container mx-auto px-6 py-8">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-3xl font-bold text-white mb-2">
                                <Package className="inline-block mr-3 h-8 w-8 text-blue-400" />
                                Products Management
                            </h1>
                            <p className="text-gray-400">
                                Manage your studio products
                            </p>
                        </div>

                        {/* SIMPLE CREATE DIALOG */}
                        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
                            <DialogTrigger asChild>
                                {role === 'ADMIN' && (<Button className="bg-linear-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 border-0">
                                    <Plus className="mr-2 h-4 w-4" />
                                    Create Product
                                </Button>)}
                            </DialogTrigger>
                            <DialogContent className="bg-gray-800 border-gray-700 text-white sm:max-w-125">
                                <DialogHeader>
                                    <DialogTitle className="text-xl text-white">
                                        <Plus className="inline-block mr-2 h-5 w-5 text-blue-400" />
                                        Create New Product
                                    </DialogTitle>
                                    <DialogDescription className="text-gray-400">
                                        Add a new product with basic details
                                    </DialogDescription>
                                </DialogHeader>

                                <div className="grid gap-4 py-4">
                                    {/* SIMPLE FORM - 5 FIELDS */}
                                    <div className="space-y-2">
                                        <Label className="text-gray-300">Product Name *</Label>
                                        <Input
                                            value={newProduct.name}
                                            onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                                            className="bg-gray-900/50 border-gray-600 text-white"
                                            placeholder="e.g., Monthly Membership"
                                        />
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <Label className="text-gray-300">Price ($) *</Label>
                                            <Input
                                                type="number"
                                                value={newProduct.price}
                                                onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                                                className="bg-gray-900/50 border-gray-600 text-white"
                                                placeholder="29.99"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <Label className="text-gray-300">Product Type *</Label>
                                            <Select
                                                value={newProduct.type}
                                                onValueChange={(value) => setNewProduct({ ...newProduct, type: value })}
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

                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <Label className="text-gray-300">Duration *</Label>
                                            <Select
                                                value={newProduct.duration}
                                                onValueChange={(value) => setNewProduct({ ...newProduct, duration: value })}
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
                                                value={newProduct.billingType}
                                                onValueChange={(value) => setNewProduct({ ...newProduct, billingType: value })}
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

                                    {newProduct.billingType === 'recurring' && (
                                        <div className="space-y-2">
                                            <Label className="text-gray-300">Billing Interval *</Label>
                                            <Select
                                                value={newProduct.billingInterval}
                                                onValueChange={(value) => setNewProduct({ ...newProduct, billingInterval: value })}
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

                                    <div className="space-y-2">
                                        <Label className="text-gray-300">Description</Label>
                                        <Input
                                            value={newProduct.description}
                                            onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                                            className="bg-gray-900/50 border-gray-600 text-white"
                                            placeholder="Brief description"
                                        />
                                    </div>

                                    <div className="flex items-center space-x-2">
                                        <Switch
                                            checked={newProduct.isActive}
                                            onCheckedChange={(checked) =>
                                                setNewProduct({ ...newProduct, isActive: checked })
                                            }
                                            className="data-[state=checked]:bg-green-500"
                                        />
                                        <Label className="text-gray-300">Active Product</Label>
                                    </div>
                                </div>

                                <DialogFooter>
                                    <Button
                                        variant="outline"
                                        className="border-gray-600 text-gray-300 hover:bg-gray-700"
                                        onClick={() => setIsCreateDialogOpen(false)}
                                    >
                                        Cancel
                                    </Button>
                                    <Button
                                        className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 border-0"
                                        onClick={handleCreateProduct}
                                        disabled={!newProduct.name || !newProduct.price}
                                    >
                                        Create Product
                                    </Button>
                                </DialogFooter>
                            </DialogContent>
                        </Dialog>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="container mx-auto px-6 py-8">
                {/* Search */}
                <Card className="bg-gray-800/30 border-gray-700 mb-6">
                    <CardContent className="pt-6">
                        <div className="flex gap-4 items-center">
                            <div className="relative flex-1">
                                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                                <Input
                                    placeholder="Search products..."
                                    className="pl-10 bg-gray-900/50 border-gray-600 text-white"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
                            </div>
                            <Button
                                variant="outline"
                                className="border-gray-600 text-gray-300 hover:bg-gray-700"
                                onClick={fetchProducts}
                            >
                                <RefreshCw className="h-4 w-4" />
                            </Button>
                        </div>
                    </CardContent>
                </Card>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <Card className="bg-gradient-to-r from-blue-900/20 to-blue-700/20 border-blue-500/30">
                        <CardContent className="pt-6">
                            <div className="text-3xl font-bold text-white">
                                {products.length}
                            </div>
                            <p className="text-gray-400 text-sm">Total Products</p>
                        </CardContent>
                    </Card>
                    <Card className="bg-gradient-to-r from-green-900/20 to-green-700/20 border-green-500/30">
                        <CardContent className="pt-6">
                            <div className="text-3xl font-bold text-white">
                                {products.filter(p => p.isActive).length}
                            </div>
                            <p className="text-gray-400 text-sm">Active Products</p>
                        </CardContent>
                    </Card>
                    <Card className="bg-gradient-to-r from-purple-900/20 to-purple-700/20 border-purple-500/30">
                        <CardContent className="pt-6">
                            <div className="text-3xl font-bold text-white">
                                ${products.reduce((sum, p) => sum + p.price, 0).toFixed(2)}
                            </div>
                            <p className="text-gray-400 text-sm">Total Value</p>
                        </CardContent>
                    </Card>
                </div>

                {/* Products Table */}
                <Card className="bg-gray-800/30 border-gray-700">
                    <CardHeader>
                        <CardTitle className="text-white">Products List</CardTitle>
                        <CardDescription className="text-gray-400">
                            {products.length} product{products.length !== 1 ? 's' : ''} found
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        {loading ? (
                            <div className="flex justify-center items-center h-64">
                                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
                            </div>
                        ) : (
                            <div className="rounded-lg overflow-hidden border border-gray-700">
                                <Table>
                                    <TableHeader className="bg-gray-900/50">
                                        <TableRow className="border-gray-700">
                                            <TableHead className="text-gray-300">Product</TableHead>
                                            <TableHead className="text-gray-300">Type</TableHead>
                                            <TableHead className="text-gray-300">Price</TableHead>
                                            <TableHead className="text-gray-300">Billing</TableHead>
                                            <TableHead className="text-gray-300">Status</TableHead>
                                            <TableHead className="text-gray-300 text-right">Actions</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {filteredProducts.length === 0 ? (
                                            <TableRow>
                                                <TableCell colSpan={6} className="text-center py-8 text-gray-400">
                                                    No products found
                                                </TableCell>
                                            </TableRow>
                                        ) : (
                                            filteredProducts.map((product) => (
                                                <TableRow key={product._id} className="border-gray-700 hover:bg-gray-900/30">
                                                    <TableCell>
                                                        <div>
                                                            <p className="font-medium text-white">{product.name}</p>
                                                            {product.description && (
                                                                <p className="text-sm text-gray-400 truncate max-w-xs">
                                                                    {product.description}
                                                                </p>
                                                            )}
                                                        </div>
                                                    </TableCell>
                                                    <TableCell>
                                                        <Badge className={`${getTypeBadge(product.type)}`}>
                                                            {product.type}
                                                        </Badge>
                                                    </TableCell>
                                                    <TableCell className="text-white font-semibold">
                                                        {formatCurrency(product.price)}
                                                    </TableCell>
                                                    <TableCell>
                                                        <Badge className="bg-gray-700/50 text-gray-300 border-gray-600">
                                                            {product.billingType === 'recurring'
                                                                ? `${product.billingInterval}`
                                                                : 'One-time'
                                                            }
                                                        </Badge>
                                                    </TableCell>
                                                    <TableCell>
                                                        <div className="flex items-center gap-2">
                                                            {role === 'ADMIN' && (<Switch
                                                                checked={product.isActive}
                                                                onCheckedChange={() => handleToggleStatus(product._id, product.isActive)}
                                                                className="data-[state=checked]:bg-green-500"
                                                            />)}
                                                            {getStatusBadge(product.isActive)}
                                                        </div>
                                                    </TableCell>
                                                    <TableCell className="text-right">
                                                        <DropdownMenu>
                                                            <DropdownMenuTrigger asChild>
                                                                <Button
                                                                    variant="ghost"
                                                                    size="icon"
                                                                    className="text-gray-400 hover:text-white hover:bg-gray-700"
                                                                >
                                                                    <MoreVertical className="h-4 w-4" />
                                                                </Button>
                                                            </DropdownMenuTrigger>
                                                            <DropdownMenuContent
                                                                align="end"
                                                                className="bg-gray-800 border-gray-700 text-white"
                                                            >
                                                                <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                                                <DropdownMenuSeparator className="bg-gray-700" />
                                                                <DropdownMenuItem
                                                                    className="hover:bg-gray-700 cursor-pointer"
                                                                    onClick={() => router.push(`/admin/products/${product._id}`)}
                                                                >
                                                                    <Eye className="mr-2 h-4 w-4" />
                                                                    View
                                                                </DropdownMenuItem>
                                                                {role === 'ADMIN' && (<><DropdownMenuItem
                                                                    className="hover:bg-gray-700 cursor-pointer"
                                                                    onClick={() => router.push(`/admin/products/${product._id}/edit`)}
                                                                >
                                                                    <Edit className="mr-2 h-4 w-4" />
                                                                    Edit
                                                                </DropdownMenuItem>
                                                                    <DropdownMenuSeparator className="bg-gray-700" />
                                                                    <DropdownMenuItem
                                                                        className="hover:bg-red-900/30 cursor-pointer text-red-400"
                                                                        onClick={() => setDeleteProductId(product._id)}
                                                                    // handeDeleteProduct
                                                                    >
                                                                        <Trash2 className="mr-2 h-4 w-4" />
                                                                        Delete
                                                                    </DropdownMenuItem></>)}
                                                            </DropdownMenuContent>
                                                        </DropdownMenu>
                                                    </TableCell>
                                                </TableRow>
                                            ))
                                        )}
                                    </TableBody>
                                </Table>
                            </div>
                        )}
                    </CardContent>
                </Card>

                {/* // Add this modal at the end of your ProductsPage component: */}
                <Dialog open={!!deleteProductId} onOpenChange={(open) => !open && setDeleteProductId(null)}>
                    <DialogContent className="bg-gray-800 border-gray-700 text-white sm:max-w-125">
                        <DialogHeader>
                            <DialogTitle className="flex items-center text-xl text-white">
                                <AlertCircle className="mr-2 h-5 w-5 text-red-400" />
                                Delete Product
                            </DialogTitle>
                            <DialogDescription className="text-gray-400">
                                This action cannot be undone.
                            </DialogDescription>
                        </DialogHeader>

                        <div className="py-4">
                            <p className="text-gray-300">
                                Are you sure you want to delete this product?
                            </p>
                        </div>

                        <DialogFooter>
                            <Button
                                variant="outline"
                                className="border-gray-600 text-gray-300 hover:bg-gray-700"
                                onClick={() => setDeleteProductId(null)}
                                disabled={deleting}
                            >
                                Cancel
                            </Button>
                            <Button
                                variant="destructive"
                                className="bg-linear-to-r from-red-600 to-pink-600 hover:from-red-700 hover:to-pink-700 border-0"
                                onClick={handleConfirmDelete}
                                disabled={deleting}
                            >
                                {deleting ? 'Deleting...' : 'Delete'}
                            </Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            </div>
        </div>
    );
}