'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { QRCodeSVG } from 'qrcode.react';
import {
    User,
    Package,
    QrCode,
    Calendar,
    CreditCard,
    Settings,
    CheckCircle,
    Clock
} from 'lucide-react';
import { useRouter } from 'next/navigation';

interface MemberDashboardProps {
    user: any;
}

export default function MemberDashboard({ user }: MemberDashboardProps) {
    const router = useRouter();

    // Mock data for demo
    const mockProducts = [
        {
            _id: '1',
            name: 'Monthly Gym Membership',
            price: 49.99,
            type: 'membership',
            purchasedAt: new Date().toISOString(),
            expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
            isActive: true
        }
    ];

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
        });
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
            {/* Header */}
            <div className="border-b border-gray-700/50 bg-gradient-to-r from-blue-900/20 via-purple-900/20 to-pink-900/20">
                <div className="container mx-auto px-6 py-8">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-3xl font-bold text-white mb-2">
                                <User className="inline-block mr-3 h-8 w-8 text-blue-400" />
                                Member Dashboard
                            </h1>
                            <p className="text-gray-400">
                                Welcome back, {user.name || user.firstName || 'Member'}!
                            </p>
                        </div>
                        <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
                            <CheckCircle className="h-3 w-3 mr-1" /> Active Member
                        </Badge>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="container mx-auto px-6 py-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Left Column - Quick Actions */}
                    <div className="space-y-6">
                        {/* QR Code */}
                        <Card className="bg-gray-800/30 border-gray-700">
                            <CardHeader>
                                <CardTitle className="text-white flex items-center">
                                    <QrCode className="mr-2 h-5 w-5 text-blue-400" />
                                    Check-in QR Code
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="flex flex-col items-center">
                                <div className="bg-white p-4 rounded-lg mb-4">
                                    <QRCodeSVG
                                        value={user._id || 'member-id-123'}
                                        size={180}
                                        level="H"
                                    />
                                </div>
                                <p className="text-gray-400 text-sm text-center">
                                    Show this code at the front desk for quick check-in
                                </p>
                            </CardContent>
                        </Card>

                        {/* Quick Actions */}
                        <Card className="bg-gray-800/30 border-gray-700">
                            <CardHeader>
                                <CardTitle className="text-white">Quick Actions</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-3">
                                <Button
                                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 border-0"
                                    onClick={() => router.push('/dashboard/book-class')}
                                >
                                    <Calendar className="mr-2 h-4 w-4" />
                                    Book a Class
                                </Button>
                                <Button
                                    variant="outline"
                                    className="w-full border-gray-600 text-gray-300 hover:bg-gray-700"
                                    onClick={() => router.push('/dashboard/my-billing')}
                                >
                                    <CreditCard className="mr-2 h-4 w-4" />
                                    Manage Billing
                                </Button>
                                <Button
                                    variant="outline"
                                    className="w-full border-gray-600 text-gray-300 hover:bg-gray-700"
                                    onClick={() => router.push('/settings')}
                                >
                                    <Settings className="mr-2 h-4 w-4" />
                                    Account Settings
                                </Button>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Right Column - Main Content */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Active Membership */}
                        <Card className="bg-gray-800/30 border-gray-700">
                            <CardHeader>
                                <CardTitle className="text-white flex items-center">
                                    <Package className="mr-2 h-5 w-5 text-blue-400" />
                                    My Membership
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="p-4 bg-gray-900/50 rounded-lg border border-gray-700">
                                    <div className="flex items-center justify-between mb-3">
                                        <h3 className="font-medium text-white">Monthly Gym Membership</h3>
                                        <Badge className="bg-green-500/20 text-green-400">
                                            Active
                                        </Badge>
                                    </div>
                                    <div className="grid grid-cols-2 gap-4 text-sm">
                                        <div>
                                            <p className="text-gray-400">Price</p>
                                            <p className="text-white">$49.99/month</p>
                                        </div>
                                        <div>
                                            <p className="text-gray-400">Type</p>
                                            <Badge className="bg-blue-500/20 text-blue-400">
                                                Membership
                                            </Badge>
                                        </div>
                                        <div>
                                            <p className="text-gray-400">Renewal Date</p>
                                            <p className="text-white flex items-center">
                                                <Clock className="h-3 w-3 mr-1" />
                                                {formatDate(new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString())}
                                            </p>
                                        </div>
                                        <div>
                                            <p className="text-gray-400">Member Since</p>
                                            <p className="text-white">
                                                {user.createdAt ? formatDate(user.createdAt) : 'Recent'}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Account Info */}
                        <Card className="bg-gray-800/30 border-gray-700">
                            <CardHeader>
                                <CardTitle className="text-white">Account Information</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <h4 className="text-gray-400 text-sm mb-2">Personal Details</h4>
                                        <div className="space-y-2">
                                            <p className="text-white">
                                                <span className="text-gray-400">Name: </span>
                                                {user.name || `${user.firstName || ''} ${user.lastName || ''}`.trim() || 'Not set'}
                                            </p>
                                            <p className="text-white">
                                                <span className="text-gray-400">Email: </span>
                                                {user.email || 'Not set'}
                                            </p>
                                            <p className="text-white">
                                                <span className="text-gray-400">Phone: </span>
                                                {user.phone || 'Not set'}
                                            </p>
                                        </div>
                                    </div>
                                    <div>
                                        <h4 className="text-gray-400 text-sm mb-2">Membership Status</h4>
                                        <div className="space-y-2">
                                            <p className="text-white">
                                                <span className="text-gray-400">Member ID: </span>
                                                {user._id?.substring(0, 8) || 'N/A'}
                                            </p>
                                            <p className="text-white">
                                                <span className="text-gray-400">Role: </span>
                                                <Badge className="bg-purple-500/20 text-purple-400 ml-2">
                                                    {user.role || 'Member'}
                                                </Badge>
                                            </p>
                                            <p className="text-white">
                                                <span className="text-gray-400">Status: </span>
                                                <Badge className="bg-green-500/20 text-green-400 ml-2">
                                                    Active
                                                </Badge>
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
}