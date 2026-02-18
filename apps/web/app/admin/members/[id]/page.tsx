'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Mail, Phone, Calendar, CreditCard, Package, User, Pencil, XCircle, RefreshCw, Plus, Clock } from 'lucide-react';
import { toast } from 'sonner';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAuth } from "@/context/AuthContext";


interface Member {
    _id: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    role: string;
    createdAt: string;
    products?: any[];
}

export default function MemberProfilePage() {
    const params = useParams();
    const router = useRouter();
    const [member, setMember] = useState<Member | null>(null);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('active');
    const [checkins, setCheckins] = useState<any[]>([]);
    const { user } = useAuth();
    const role = user?.role;
    const isAdmin = role === "ADMIN";

    const fetchMember = async () => {
        try {
            const response = await fetch(
                `${process.env.NEXT_PUBLIC_API_URL}/api/members/${params.id}`,
                { credentials: 'include' }
            );

            if (!response.ok) throw new Error('Failed to fetch');

            const data = await response.json();
            setMember(data.member);
        } catch (error) {
            toast.error('Failed to load member details');
            router.push('/admin/members');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchMember();
    }, [params.id]);


    useEffect(() => {
        fetchCheckins();
    }, [params.id]);

    const fetchCheckins = async () => {
        try {
            const response = await fetch(
                `${process.env.NEXT_PUBLIC_API_URL}/api/checkins/member/${params.id}`,
                {
                    credentials: 'include',
                    headers: {
                        'Authorization': `Bearer ${localStorage.getItem('token')}`
                    }
                }
            );
            const data = await response.json();
            setCheckins(data.checkins || []);
        } catch (error) {
            console.error('Failed to fetch checkins:', error);
        }
    };

    if (loading) {
        return (
            <div className="min-h-[60vh] flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
            </div>
        );
    }

    if (!member) {
        return (
            <div className="min-h-[60vh] flex flex-col items-center justify-center">
                <User className="h-16 w-16 text-gray-600 mb-4" />
                <h2 className="text-2xl font-bold text-white mb-2">Member not found</h2>
                <Button onClick={() => router.push('/admin/members')}>
                    Back to Members
                </Button>
            </div>
        );
    }

    const handleRefund = async (product: any) => {
        if (!confirm(`Refund ${product.name} for ${member?.firstName} ${member?.lastName}?`)) return;

        try {
            toast.info('Processing refund...');

            const response = await fetch(
                `${process.env.NEXT_PUBLIC_API_URL}/api/members/${params.id}/products/${product._id}`,
                {
                    method: 'DELETE',
                    credentials: 'include'
                }
            );

            if (response.ok) {
                toast.success('Product refunded successfully');
                // Refresh member data
                fetchMember();
            } else {
                throw new Error('Refund failed');
            }
        } catch (error) {
            toast.error('Failed to process refund');
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 p-6">
            <div className="max-w-7xl mx-auto">
                {/* Back button */}
                <Button
                    variant="ghost"
                    onClick={() => router.push('/admin/members')}
                    className="mb-6 text-gray-400 hover:text-white"
                >
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    Back to Members
                </Button>

                {/* Member Header */}
                <div className="bg-gray-800/30 border border-gray-700 rounded-lg p-6 mb-6">
                    <div className="flex items-start justify-between">
                        <div className="flex items-center gap-4">
                            <div className="p-4 bg-blue-600/20 rounded-full">
                                <User className="h-8 w-8 text-blue-400" />
                            </div>
                            <div>
                                <h1 className="text-3xl font-bold text-white">
                                    {member.firstName} {member.lastName}
                                </h1>
                                <div className="flex items-center gap-4 mt-2">
                                    <Badge className="bg-green-600/20 text-green-400 border-green-700">
                                        {member.role}
                                    </Badge>
                                    <span className="text-sm text-gray-400">
                                        Member since {new Date(member.createdAt).toLocaleDateString()}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-2">
                    {isAdmin && (<Button
                        onClick={() => router.push(`/admin/members/${member._id}/edit`)}
                        className="bg-blue-600 hover:bg-blue-700"
                    >
                        <Pencil className="h-4 w-4 mr-2" />
                        Edit Member
                    </Button>)}
                </div>

                {/* Contact Info */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <Card className="bg-gray-800/30 border-gray-700">
                        <CardHeader>
                            <CardTitle className="text-white">Contact Information</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center text-gray-300">
                                <Mail className="h-5 w-5 mr-3 text-gray-500" />
                                <span>{member.email}</span>
                            </div>
                            <div className="flex items-center text-gray-300">
                                <Phone className="h-5 w-5 mr-3 text-gray-500" />
                                <span>{member.phone || 'No phone number'}</span>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="bg-gray-800/30 border-gray-700">
                        <CardHeader>
                            <CardTitle className="text-white">Account Summary</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center justify-between">
                                <span className="text-gray-400">Status</span>
                                <Badge className="bg-green-600/20 text-green-400">
                                    Active
                                </Badge>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-gray-400">Products</span>
                                <span className="text-white font-bold">
                                    {member.products?.length || 0} active
                                </span>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Products Section */}
                {/* <Card className="bg-gray-800/30 border-gray-700">
                    <CardHeader>
                        <CardTitle className="text-white">Products & Memberships</CardTitle>
                    </CardHeader>
                    <CardContent>
                        {!member.products || member.products.length === 0 ? (
                            <div className="text-center py-8">
                                <Package className="h-12 w-12 mx-auto text-gray-500 mb-4" />
                                <p className="text-gray-400">No active products</p>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {member.products.map((product: any, index: number) => (
                                    <div key={index} className="flex items-center justify-between p-4 bg-gray-900/50 rounded-lg">
                                        <div>
                                            <p className="font-medium text-white">{product.name}</p>
                                            <p className="text-sm text-gray-400">Purchased: {new Date().toLocaleDateString()}</p>
                                        </div>
                                        <Badge className="bg-blue-600/20 text-blue-400">
                                            Active
                                        </Badge>
                                    </div>
                                ))}
                            </div>
                        )}
                    </CardContent>
                </Card> */}

                {/* new product section */}
                <Card className="bg-gray-800/30 border-gray-700">
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <CardTitle className="text-white">Products & Memberships</CardTitle>
                            {isAdmin && (<Button
                                onClick={() => router.push(`/admin/members/${member._id}/add-product`)}
                                className="bg-blue-600 hover:bg-blue-700"
                                size="sm"
                            >
                                <Plus className="h-4 w-4 mr-2" />
                                Add Product
                            </Button>)}
                        </div>
                    </CardHeader>
                    <CardContent>
                        <Tabs defaultValue="active" className="w-full" onValueChange={setActiveTab}>
                            <TabsList className="bg-gray-900/50 border border-gray-700">
                                <TabsTrigger value="active" className="data-[state=active]:bg-blue-600 text-gray-300">
                                    Active Products
                                </TabsTrigger>
                                <TabsTrigger value="past" className="data-[state=active]:bg-gray-700 text-gray-300">
                                    Past Products
                                </TabsTrigger>
                            </TabsList>

                            {/* Active Products Tab */}
                            <TabsContent value="active" className="mt-4">
                                {!member.products || member.products.length === 0 ? (
                                    <div className="text-center py-8">
                                        <Package className="h-12 w-12 mx-auto text-gray-500 mb-4" />
                                        <p className="text-gray-400">No active products</p>
                                        <Button
                                            variant="link"
                                            onClick={() => router.push(`/admin/members/${member._id}/add-product`)}
                                            className="mt-2 text-blue-400"
                                        >
                                            Add a product
                                        </Button>
                                    </div>
                                ) : (
                                    <div className="space-y-4">
                                        {member.products.map((product: any, index: number) => (
                                            <div key={index} className="p-4 bg-gray-900/50 rounded-lg border border-gray-700">
                                                <div className="flex items-start justify-between">
                                                    <div>
                                                        <div className="flex items-center gap-2">
                                                            <Package className="h-4 w-4 text-blue-400" />
                                                            <h4 className="font-medium text-white">{product.name}</h4>
                                                            <Badge className="bg-green-600/20 text-green-400 border-green-700">
                                                                Active
                                                            </Badge>
                                                        </div>
                                                        <div className="mt-2 grid grid-cols-2 gap-4 text-sm">
                                                            <div>
                                                                <span className="text-gray-500">Purchased:</span>
                                                                <span className="ml-2 text-gray-300">
                                                                    {new Date().toLocaleDateString()}
                                                                </span>
                                                            </div>
                                                            <div>
                                                                <span className="text-gray-500">Amount:</span>
                                                                <span className="ml-2 text-white font-bold">
                                                                    ${product.price || '0.00'}
                                                                </span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="flex gap-2">
                                                        {isAdmin && (<><Button
                                                            size="sm"
                                                            variant="ghost"
                                                            onClick={() => handleRefund(product)}
                                                            className="text-red-400 hover:text-red-300 hover:bg-red-900/20"
                                                        >
                                                            <XCircle className="h-4 w-4 mr-1" />
                                                            Cancel
                                                        </Button>
                                                            <Button
                                                                size="sm"
                                                                variant="ghost"
                                                                onClick={() => handleRefund(product)}
                                                                className="text-yellow-400 hover:text-yellow-300 hover:bg-yellow-900/20"
                                                            >
                                                                <RefreshCw className="h-4 w-4 mr-1" />
                                                                Refund
                                                            </Button> </>)}
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </TabsContent>

                            {/* Past Products Tab */}
                            <TabsContent value="past" className="mt-4">
                                <div className="text-center py-8">
                                    <Clock className="h-12 w-12 mx-auto text-gray-500 mb-4" />
                                    <p className="text-gray-400">No past products</p>
                                    <p className="text-sm text-gray-600 mt-1">
                                        Cancelled or expired products will appear here
                                    </p>
                                </div>
                            </TabsContent>
                        </Tabs>
                    </CardContent>
                </Card>

                {/* // Add this section after products */}
                <Card className="bg-gray-800/30 border-gray-700 mt-6">
                    <CardHeader>
                        <CardTitle className="text-white">Recent Check-ins</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-3">
                            {checkins.map((checkin) => (
                                <div key={checkin._id} className="flex justify-between p-3 bg-gray-900/50 rounded-lg">
                                    <div>
                                        <p className="text-white">{new Date(checkin.checkinTime).toLocaleDateString()}</p>
                                        <p className="text-sm text-gray-400">{new Date(checkin.checkinTime).toLocaleTimeString()}</p>
                                    </div>
                                    <Badge className="bg-green-600/20 text-green-400">
                                        {checkin.method}
                                    </Badge>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}