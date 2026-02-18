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
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import {
    Plus,
    Search,
    Trash2,
    RefreshCw,
    FileText,
    CheckCircle,
    XCircle,
    Copy,
    MoreVertical,
} from 'lucide-react';
import { toast } from 'sonner';

interface Product {
    _id: string;
    name: string;
    price: number;
    type: string;
    isActive: boolean;
}

interface SignupForm {
    _id: string;
    name: string;
    description?: string;
    products: Product[];
    waiverText?: string;
    isActive: boolean;
    createdAt: string;
    createdBy: { name: string; email: string };
}

export default function SignupFormsPage() {
    const router = useRouter();
    const [forms, setForms] = useState<SignupForm[]>([]);
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    // Create Dialog
    const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
    const [newForm, setNewForm] = useState({
        name: '',
        description: '',
        products: [] as string[],
        waiverText: '',
        isActive: true,
    });

    // Fetch forms and products
    const fetchData = async () => {
        try {
            setLoading(true);

            const [formsRes, productsRes] = await Promise.all([
                fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/signup-forms`, {
                    credentials: 'include'
                }),
                fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/products`, {
                    credentials: 'include'
                })
            ]);

            const formsData = await formsRes.json();
            const productsData = await productsRes.json();
            console.log('Products API response:', productsData); // Debug


            if (formsData.success) setForms(formsData.data);
            // if (productsData.success) setProducts(productsData.data.filter((p: Product) => p.isActive));
            if (productsData.success) {
                const activeProducts = productsData.data.filter((p: Product) => p.isActive);
                console.log('Active products:', activeProducts.length); // Debug
                setProducts(activeProducts);
            }

        } catch (error) {
            console.error('Fetch error:', error);
            toast.error("Failed to load data");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    // Create Form
    const handleCreateForm = async () => {
        try {
            if (!newForm.name.trim()) {
                toast.error("Form name is required");
                return;
            }

            const response = await fetch(
                `${process.env.NEXT_PUBLIC_API_URL}/api/signup-forms`,
                {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    credentials: 'include',
                    body: JSON.stringify(newForm),
                }
            );

            const data = await response.json();
            if (data.success) {
                toast.success("Signup form created successfully");
                setIsCreateDialogOpen(false);
                setNewForm({
                    name: '',
                    description: '',
                    products: [],
                    waiverText: '',
                    isActive: true,
                });
                fetchData();
            } else {
                toast.error(data.message || "Failed to create form");
            }
        } catch (error: any) {
            console.error('Create error:', error);
            toast.error("Failed to create form");
        }
    };

    // Delete Form
    const handleDeleteForm = async (formId: string, formName: string) => {
        if (!confirm(`Are you sure you want to delete "${formName}"?`)) return;

        try {
            const response = await fetch(
                `${process.env.NEXT_PUBLIC_API_URL}/api/signup-forms/${formId}`,
                { method: 'DELETE', credentials: 'include' }
            );

            const data = await response.json();
            if (data.success) {
                toast.success("Form deleted successfully");
                fetchData();
            } else {
                toast.error("Failed to delete form");
            }
        } catch (error) {
            console.error('Delete error:', error);
            toast.error("Failed to delete form");
        }
    };

    // Filter forms
    const filteredForms = forms.filter(form =>
        form.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (form.description && form.description.toLowerCase().includes(searchTerm.toLowerCase()))
    );

    // Format currency
    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
        }).format(amount);
    };

    // Get status badge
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

    // Get product type badge color
    const getTypeBadge = (type: string) => {
        const colors: Record<string, string> = {
            membership: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
            class: 'bg-green-500/20 text-green-400 border-green-500/30',
            product: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
        };
        return colors[type] || 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
            {/* Header - Matching Products page */}
            <div className="border-b border-gray-700/50 bg-gradient-to-r from-blue-900/20 via-purple-900/20 to-pink-900/20">
                <div className="container mx-auto px-6 py-8">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-3xl font-bold text-white mb-2">
                                <FileText className="inline-block mr-3 h-8 w-8 text-blue-400" />
                                Signup Forms
                            </h1>
                            <p className="text-gray-400">
                                Create and manage member signup forms
                            </p>
                        </div>

                        <Button
                            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 border-0"
                            onClick={() => setIsCreateDialogOpen(true)}
                        >
                            <Plus className="mr-2 h-4 w-4" />
                            Create Form
                        </Button>

                        {/* Create Dialog Trigger */}






                    </div>
                </div>
            </div>


            <Dialog open={isCreateDialogOpen} onOpenChange={(open) => {
                console.log('Dialog open state:', open);
                setIsCreateDialogOpen(open);
            }}>
                <DialogContent className="bg-gray-800 border-gray-700 text-white sm:max-w-[600px] max-h-[85vh] flex flex-col">
                    <DialogHeader>
                        <DialogTitle className="text-xl text-white">
                            <Plus className="inline-block mr-2 h-5 w-5 text-blue-400" />
                            Create Signup Form
                        </DialogTitle>
                        <DialogDescription className="text-gray-400">
                            Create a form for new members to sign up
                        </DialogDescription>
                    </DialogHeader>

                    {/* Make this div scrollable */}
                    <div className="flex-1 overflow-y-auto py-4 px-1">
                        <div className="grid gap-4">
                            {/* Form Name */}
                            <div className="space-y-2">
                                <Label className="text-gray-300">Form Name *</Label>
                                <Input
                                    value={newForm.name}
                                    onChange={(e) => setNewForm({ ...newForm, name: e.target.value })}
                                    className="bg-gray-900/50 border-gray-600 text-white"
                                    placeholder="e.g., New Member Signup"
                                />
                            </div>

                            {/* Description */}
                            <div className="space-y-2">
                                <Label className="text-gray-300">Description</Label>
                                <Input
                                    value={newForm.description}
                                    onChange={(e) => setNewForm({ ...newForm, description: e.target.value })}
                                    className="bg-gray-900/50 border-gray-600 text-white"
                                    placeholder="Brief description"
                                />
                            </div>

                            {/* Products Selection - Make this container scrollable */}
                            <div className="space-y-2">
                                <Label className="text-gray-300">Select Products *</Label>
                                <div className="border border-gray-600 rounded-lg bg-gray-900/30 max-h-48 overflow-y-auto">
                                    <div className="p-3">
                                        {products.length === 0 ? (
                                            <p className="text-gray-500 text-sm py-4 text-center">
                                                No active products available. Create products first.
                                            </p>
                                        ) : (
                                            products.map((product) => (
                                                <div key={product._id} className="flex items-center justify-between mb-2 p-2 hover:bg-gray-800/50 rounded last:mb-0">
                                                    <div className="flex items-center">
                                                        <input
                                                            type="checkbox"
                                                            id={`product-${product._id}`}
                                                            checked={newForm.products.includes(product._id)}
                                                            onChange={(e) => {
                                                                if (e.target.checked) {
                                                                    setNewForm({
                                                                        ...newForm,
                                                                        products: [...newForm.products, product._id]
                                                                    });
                                                                } else {
                                                                    setNewForm({
                                                                        ...newForm,
                                                                        products: newForm.products.filter(id => id !== product._id)
                                                                    });
                                                                }
                                                            }}
                                                            className="mr-3 rounded bg-gray-700 border-gray-600 text-blue-500 focus:ring-blue-500"
                                                        />
                                                        <div>
                                                            <label htmlFor={`product-${product._id}`} className="text-gray-300 font-medium">
                                                                {product.name}
                                                            </label>
                                                            <p className="text-sm text-gray-400">
                                                                {formatCurrency(product.price)} • {product.type}
                                                            </p>
                                                        </div>
                                                    </div>
                                                    <Badge className={`${getTypeBadge(product.type)} text-xs`}>
                                                        {product.type}
                                                    </Badge>
                                                </div>
                                            ))
                                        )}
                                    </div>
                                </div>
                                <p className="text-gray-400 text-sm">
                                    Selected: {newForm.products.length} product(s)
                                </p>
                            </div>

                            {/* Waiver Text */}
                            <div className="space-y-2">
                                <Label className="text-gray-300">Waiver Text (Optional)</Label>
                                <Textarea
                                    value={newForm.waiverText}
                                    onChange={(e) => setNewForm({ ...newForm, waiverText: e.target.value })}
                                    className="bg-gray-900/50 border-gray-600 text-white min-h-[120px]"
                                    placeholder="Paste waiver text here. Use {{first_name}}, {{last_name}}, {{date}} as variables."
                                />
                                <p className="text-gray-500 text-xs">
                                    Use variables: {'{{first_name}}'}, {'{{last_name}}'}, {'{{date}}'}
                                </p>
                            </div>

                            {/* Active Status */}
                            <div className="flex items-center space-x-2 pt-2">
                                <Switch
                                    checked={newForm.isActive}
                                    onCheckedChange={(checked) =>
                                        setNewForm({ ...newForm, isActive: checked })
                                    }
                                    className="data-[state=checked]:bg-green-500"
                                />
                                <Label className="text-gray-300">Active Form</Label>
                            </div>
                        </div>
                    </div>

                    <DialogFooter className="pt-4 border-t border-gray-700">
                        <Button
                            variant="outline"
                            className="border-gray-600 text-gray-300 hover:bg-gray-700"
                            onClick={() => setIsCreateDialogOpen(false)}
                        >
                            Cancel
                        </Button>

                        

                        {/* Validation error message - Outside the button */}
                        {/* {(!newForm.name || newForm.products.length === 0) && (
                            <div className="text-sm text-red-400 bg-red-900/20 p-2 rounded mr-4">
                                {!newForm.name ? 'Form name is required' : ''}
                                {!newForm.name && newForm.products.length === 0 ? ' and ' : ''}
                                {newForm.products.length === 0 ? 'Select at least one product' : ''}
                            </div>
                        )} */}
                        {/* {(!newForm.name || newForm.products.length === 0) ? 'Fill Required Fields' : 'Create Form'} */}


                        {/* CREATE BUTTON - Fixed */}
                        <Button
                            className={`bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 border-0 ${(!newForm.name || newForm.products.length === 0) ? 'opacity-50 cursor-not-allowed' : ''
                                }`}
                            onClick={handleCreateForm}
                            disabled={!newForm.name || newForm.products.length === 0}
                        >
                            Create Form
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            {/* Main Content */}
            <div className="container mx-auto px-6 py-8">
                {/* Search Bar */}
                <Card className="bg-gray-800/30 border-gray-700 mb-6">
                    <CardContent className="pt-6">
                        <div className="flex gap-4 items-center">
                            <div className="relative flex-1">
                                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                                <Input
                                    placeholder="Search forms by name or description..."
                                    className="pl-10 bg-gray-900/50 border-gray-600 text-white"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
                            </div>
                            <Button
                                variant="outline"
                                className="border-gray-600 text-gray-700 hover:bg-gray-700 hover:text-gray-300"
                                onClick={fetchData}
                            >
                                <RefreshCw className="h-4 w-4" />
                            </Button>
                        </div>
                    </CardContent>
                </Card>

                {/* Forms Table */}
                <Card className="bg-gray-800/30 border-gray-700">
                    <CardHeader>
                        <CardTitle className="text-white">Signup Forms</CardTitle>
                        <CardDescription className="text-gray-400">
                            {forms.length} form{forms.length !== 1 ? 's' : ''} • {filteredForms.length} filtered
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        {loading ? (
                            <div className="flex justify-center items-center h-64">
                                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
                            </div>
                        ) : filteredForms.length === 0 ? (
                            <div className="text-center py-12">
                                <FileText className="h-12 w-12 text-gray-600 mx-auto mb-4" />
                                <h3 className="text-white text-lg font-medium mb-2">No signup forms found</h3>
                                <p className="text-gray-400 mb-6">Create your first signup form to get started</p>
                                <Button
                                    className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 border-0"
                                    onClick={() => setIsCreateDialogOpen(true)}
                                >
                                    <Plus className="mr-2 h-4 w-4" />
                                    Create First Form
                                </Button>
                            </div>
                        ) : (
                            <div className="rounded-lg overflow-hidden border border-gray-700">
                                <Table>
                                    <TableHeader className="bg-gray-900/50">
                                        <TableRow className="border-gray-700">
                                            <TableHead className="text-gray-300">Form Name</TableHead>
                                            <TableHead className="text-gray-300">Products</TableHead>
                                            <TableHead className="text-gray-300">Created</TableHead>
                                            <TableHead className="text-gray-300">Status</TableHead>
                                            <TableHead className="text-gray-300 text-right">Actions</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {filteredForms.map((form) => (
                                            <TableRow key={form._id} className="border-gray-700 hover:bg-gray-900/30">
                                                <TableCell>
                                                    <div>
                                                        <p className="font-medium text-white">{form.name}</p>
                                                        {form.description && (
                                                            <p className="text-sm text-gray-400 truncate max-w-xs">
                                                                {form.description}
                                                            </p>
                                                        )}
                                                    </div>
                                                </TableCell>
                                                <TableCell>
                                                    <div className="flex flex-wrap gap-1">
                                                        {form.products.slice(0, 2).map((product) => (
                                                            <Badge
                                                                key={product._id}
                                                                className={`${getTypeBadge(product.type)} text-xs`}
                                                            >
                                                                {product.name}
                                                            </Badge>
                                                        ))}
                                                        {form.products.length > 2 && (
                                                            <Badge className="bg-gray-800 text-gray-400 border-gray-700 text-xs">
                                                                +{form.products.length - 2} more
                                                            </Badge>
                                                        )}
                                                    </div>
                                                </TableCell>
                                                <TableCell className="text-gray-400">
                                                    {new Date(form.createdAt).toLocaleDateString()}
                                                </TableCell>
                                                <TableCell>
                                                    {getStatusBadge(form.isActive)}
                                                </TableCell>
                                                <TableCell className="text-right">
                                                    <div className="flex justify-end gap-2">
                                                        <Button
                                                            variant="outline"
                                                            size="sm"
                                                            className="border-gray-600 text-gray-700 hover:bg-gray-700 hover:text-gray-300"
                                                            onClick={() => {
                                                                const link = `${window.location.origin}/signup/${form._id}`;
                                                                navigator.clipboard.writeText(link);
                                                                toast.success('Signup link copied to clipboard!');
                                                            }}
                                                        >
                                                            <Copy className="h-3 w-3 mr-1" />
                                                            Copy Link
                                                        </Button>
                                                        <Button
                                                            variant="destructive"
                                                            size="sm"
                                                            className="bg-gradient-to-r from-red-600/80 to-pink-600/80 hover:from-red-700 hover:to-pink-700 border-red-500/30"
                                                            onClick={() => handleDeleteForm(form._id, form.name)}
                                                        >
                                                            <Trash2 className="h-4 w-4" />
                                                        </Button>
                                                    </div>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}