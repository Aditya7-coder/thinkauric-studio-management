'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
    Users,
    DollarSign,
    TrendingUp,
    TrendingDown,
    Calendar,
    Activity,
    CreditCard,
    UserPlus,
    UserMinus,
    Loader2
} from 'lucide-react';
import AppLayout from '@/components/AppLayout';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';

export default function SuperAdminAnalytics() {
    const { user, logout } = useAuth();
    const router = useRouter();
    const [loading, setLoading] = useState(true);
    const [analytics, setAnalytics] = useState({
        totalRevenue: 45250,
        monthlyRevenue: 12500,
        activeMembers: 187,
        newMembers: 23,
        churnRate: 2.4,
        avgRevenuePerUser: 67.50,
        totalStudios: 3,
        totalClasses: 156,
        bookingsThisWeek: 89
    });

    useEffect(() => {
        // Simulate loading
        setTimeout(() => setLoading(false), 1000);
    }, []);

    const handleLogout = async () => {
        await logout();
        router.push('/login');
    };

    if (loading) {
        return (
            <AppLayout title="Analytics" userEmail={user?.email || ''} role="SUPER_ADMIN" onLogout={handleLogout}>
                <div className="flex justify-center items-center min-h-[60vh]">
                    <Loader2 className="h-8 w-8 animate-spin text-blue-500" />
                </div>
            </AppLayout>
        );
    }

    return (
        <AppLayout title="Platform Analytics" userEmail={user?.email || ''} role="SUPER_ADMIN" onLogout={handleLogout}>
            <div className="space-y-6 p-6">
                {/* Key Metrics Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <Card className="bg-gradient-to-br from-blue-600/20 to-blue-800/20 border-blue-700">
                        <CardContent className="pt-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-blue-300">Total Revenue</p>
                                    <p className="text-3xl font-bold text-white">
                                        ${analytics.totalRevenue.toLocaleString()}
                                    </p>
                                </div>
                                <DollarSign className="h-8 w-8 text-blue-400" />
                            </div>
                            <div className="mt-4 flex items-center text-sm text-green-400">
                                <TrendingUp className="h-4 w-4 mr-1" />
                                <span>+12.5% vs last month</span>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="bg-gradient-to-br from-purple-600/20 to-purple-800/20 border-purple-700">
                        <CardContent className="pt-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-purple-300">Active Members</p>
                                    <p className="text-3xl font-bold text-white">
                                        {analytics.activeMembers}
                                    </p>
                                </div>
                                <Users className="h-8 w-8 text-purple-400" />
                            </div>
                            <div className="mt-4 flex items-center text-sm text-green-400">
                                <UserPlus className="h-4 w-4 mr-1" />
                                <span>+{analytics.newMembers} this month</span>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="bg-gradient-to-br from-green-600/20 to-green-800/20 border-green-700">
                        <CardContent className="pt-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-green-300">Monthly Revenue</p>
                                    <p className="text-3xl font-bold text-white">
                                        ${analytics.monthlyRevenue.toLocaleString()}
                                    </p>
                                </div>
                                <TrendingUp className="h-8 w-8 text-green-400" />
                            </div>
                            <div className="mt-4 flex items-center text-sm text-gray-400">
                                <Calendar className="h-4 w-4 mr-1" />
                                <span>February 2026</span>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="bg-gradient-to-br from-amber-600/20 to-amber-800/20 border-amber-700">
                        <CardContent className="pt-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-amber-300">Churn Rate</p>
                                    <p className="text-3xl font-bold text-white">
                                        {analytics.churnRate}%
                                    </p>
                                </div>
                                <TrendingDown className="h-8 w-8 text-amber-400" />
                            </div>
                            <div className="mt-4 flex items-center text-sm text-gray-400">
                                <UserMinus className="h-4 w-4 mr-1" />
                                <span>-2.1% from last month</span>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Second Row - Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Card className="bg-gray-800/30 border-gray-700">
                        <CardHeader>
                            <CardTitle className="text-white text-lg">Platform Overview</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                            <div className="flex justify-between items-center">
                                <span className="text-gray-400">Total Studios</span>
                                <span className="text-white font-bold">{analytics.totalStudios}</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-gray-400">Total Classes</span>
                                <span className="text-white font-bold">{analytics.totalClasses}</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-gray-400">Bookings This Week</span>
                                <span className="text-white font-bold">{analytics.bookingsThisWeek}</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-gray-400">Avg Revenue/User</span>
                                <span className="text-white font-bold">${analytics.avgRevenuePerUser}</span>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="bg-gray-800/30 border-gray-700 md:col-span-2">
                        <CardHeader>
                            <CardTitle className="text-white text-lg">Quick Actions</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="grid grid-cols-2 gap-3">
                                <button
                                    onClick={() => router.push('/admin/reports')}
                                    className="p-3 bg-gray-900/50 rounded-lg border border-gray-700 hover:border-blue-500 text-left"
                                >
                                    <Activity className="h-5 w-5 text-blue-400 mb-2" />
                                    <p className="text-white font-medium">Generate Report</p>
                                    <p className="text-xs text-gray-400">PDF/CSV export</p>
                                </button>
                                <button
                                    onClick={() => router.push('/admin/users')}
                                    className="p-3 bg-gray-900/50 rounded-lg border border-gray-700 hover:border-blue-500 text-left"
                                >
                                    <Users className="h-5 w-5 text-purple-400 mb-2" />
                                    <p className="text-white font-medium">User Analysis</p>
                                    <p className="text-xs text-gray-400">View user metrics</p>
                                </button>
                                <button
                                    onClick={() => router.push('/admin/payments')}
                                    className="p-3 bg-gray-900/50 rounded-lg border border-gray-700 hover:border-blue-500 text-left"
                                >
                                    <CreditCard className="h-5 w-5 text-green-400 mb-2" />
                                    <p className="text-white font-medium">Revenue Report</p>
                                    <p className="text-xs text-gray-400">Payment analytics</p>
                                </button>
                                <button
                                    onClick={() => router.push('/admin/calendar')}
                                    className="p-3 bg-gray-900/50 rounded-lg border border-gray-700 hover:border-blue-500 text-left"
                                >
                                    <Calendar className="h-5 w-5 text-amber-400 mb-2" />
                                    <p className="text-white font-medium">Class Analytics</p>
                                    <p className="text-xs text-gray-400">Booking trends</p>
                                </button>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Recent Activity */}
                <Card className="bg-gray-800/30 border-gray-700">
                    <CardHeader>
                        <CardTitle className="text-white">Recent Platform Activity</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-3">
                            {[
                                { action: 'New studio registered', studio: 'Elite Fitness', time: '2 hours ago' },
                                { action: 'Payment received', studio: 'Yoga Studio', amount: '$1,299', time: '5 hours ago' },
                                { action: 'New member joined', studio: 'CrossFit Box', member: 'John Doe', time: '1 day ago' },
                                { action: 'Class created', studio: 'Elite Fitness', class: 'HIIT Training', time: '1 day ago' },
                            ].map((item, i) => (
                                <div key={i} className="flex items-center justify-between p-3 bg-gray-900/50 rounded-lg">
                                    <div>
                                        <p className="text-white font-medium">{item.action}</p>
                                        <p className="text-sm text-gray-400">
                                            {item.studio} {item.amount && `• ${item.amount}`} {item.member && `• ${item.member}`}
                                        </p>
                                    </div>
                                    <span className="text-xs text-gray-500">{item.time}</span>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}