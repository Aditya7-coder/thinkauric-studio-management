// // 'use client';

// // import { useState, useEffect } from 'react';
// // import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
// // import { Users, CreditCard, Calendar, DollarSign, TrendingUp, Activity } from 'lucide-react';
// // import { toast } from 'sonner';
// // import AppLayout from '@/components/AppLayout'; // ✅ ADD THIS IMPORT


// // export default function SuperAdminDashboard() {
// //     const [loading, setLoading] = useState(true);
// //     const [stats, setStats] = useState({
// //         totalUsers: 0,
// //         totalStudios: 0,
// //         totalRevenue: 0,
// //         activeMembers: 0
// //     });

// //     useEffect(() => {
// //         fetchDashboardData();
// //     }, []);

// //     const fetchDashboardData = async () => {
// //         try {
// //             // Fetch platform-wide stats
// //             const usersRes = await fetch(
// //                 `${process.env.NEXT_PUBLIC_API_URL}/api/admin/users`,
// //                 { credentials: 'include' }
// //             );
// //             const users = await usersRes.json();

// //             const usersList = Array.isArray(users) ? users : users.users || [];

// //             setStats({
// //                 totalUsers: usersList.length,
// //                 totalStudios: new Set(usersList.map((u: any) => u.gymId)).size || 1,
// //                 totalRevenue: 12500, // Replace with real API
// //                 activeMembers: usersList.filter((u: any) => u.role === 'MEMBER').length
// //             });
// //         } catch (error) {
// //             console.error('Failed to load dashboard:', error);
// //         } finally {
// //             setLoading(false);
// //         }
// //     };

// //     if (loading) {
// //         return (
// //             <AppLayout
// //                 title="Platform Overview"
// //                 userEmail={user?.email || ''}
// //                 role={user?.role || 'SUPER_ADMIN'}
// //                 onLogout={() => { }}
// //             >
// //                 <div className="min-h-[60vh] flex items-center justify-center">
// //                     <div className="text-center">
// //                         <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
// //                         <p className="text-gray-400">Loading platform dashboard...</p>
// //                     </div>
// //                 </div>
// //             </AppLayout>
// //         );
// //     }


// //     return (
// //         <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 p-6">
// //             <div className="max-w-7xl mx-auto">
// //                 <h1 className="text-3xl font-bold text-white mb-2">Platform Overview</h1>
// //                 <p className="text-gray-400 mb-8">Welcome back, Super Admin</p>

// //                 {/* Stats Grid */}
// //                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
// //                     <Card className="bg-gray-800/30 border-gray-700">
// //                         <CardContent className="pt-6">
// //                             <div className="flex items-center justify-between">
// //                                 <div>
// //                                     <p className="text-sm text-gray-400">Total Users</p>
// //                                     <p className="text-3xl font-bold text-white">{stats.totalUsers}</p>
// //                                 </div>
// //                                 <Users className="h-8 w-8 text-blue-500" />
// //                             </div>
// //                         </CardContent>
// //                     </Card>

// //                     <Card className="bg-gray-800/30 border-gray-700">
// //                         <CardContent className="pt-6">
// //                             <div className="flex items-center justify-between">
// //                                 <div>
// //                                     <p className="text-sm text-gray-400">Active Studios</p>
// //                                     <p className="text-3xl font-bold text-white">{stats.totalStudios}</p>
// //                                 </div>
// //                                 <Activity className="h-8 w-8 text-green-500" />
// //                             </div>
// //                         </CardContent>
// //                     </Card>

// //                     <Card className="bg-gray-800/30 border-gray-700">
// //                         <CardContent className="pt-6">
// //                             <div className="flex items-center justify-between">
// //                                 <div>
// //                                     <p className="text-sm text-gray-400">Active Members</p>
// //                                     <p className="text-3xl font-bold text-white">{stats.activeMembers}</p>
// //                                 </div>
// //                                 <Users className="h-8 w-8 text-purple-500" />
// //                             </div>
// //                         </CardContent>
// //                     </Card>

// //                     <Card className="bg-gray-800/30 border-gray-700">
// //                         <CardContent className="pt-6">
// //                             <div className="flex items-center justify-between">
// //                                 <div>
// //                                     <p className="text-sm text-gray-400">Monthly Revenue</p>
// //                                     <p className="text-3xl font-bold text-white">${stats.totalRevenue}</p>
// //                                 </div>
// //                                 <DollarSign className="h-8 w-8 text-yellow-500" />
// //                             </div>
// //                         </CardContent>
// //                     </Card>
// //                 </div>

// //                 {/* Quick Actions */}
// //                 <Card className="bg-gray-800/30 border-gray-700 mb-8">
// //                     <CardHeader>
// //                         <CardTitle className="text-white">Quick Actions</CardTitle>
// //                     </CardHeader>
// //                     <CardContent>
// //                         <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
// //                             <button
// //                                 onClick={() => window.location.href = '/admin/users'}
// //                                 className="p-4 bg-gray-900/50 rounded-lg border border-gray-700 hover:border-blue-500 transition-colors text-left"
// //                             >
// //                                 <Users className="h-6 w-6 text-blue-400 mb-2" />
// //                                 <p className="text-white font-medium">Manage Users</p>
// //                                 <p className="text-sm text-gray-400">View all users and login as</p>
// //                             </button>
// //                             <button
// //                                 onClick={() => window.location.href = '/admin/analytics'}
// //                                 className="p-4 bg-gray-900/50 rounded-lg border border-gray-700 hover:border-blue-500 transition-colors text-left"
// //                             >
// //                                 <TrendingUp className="h-6 w-6 text-green-400 mb-2" />
// //                                 <p className="text-white font-medium">Analytics</p>
// //                                 <p className="text-sm text-gray-400">Platform metrics and reports</p>
// //                             </button>
// //                             <button
// //                                 onClick={() => window.location.href = '/admin/payments'}
// //                                 className="p-4 bg-gray-900/50 rounded-lg border border-gray-700 hover:border-blue-500 transition-colors text-left"
// //                             >
// //                                 <CreditCard className="h-6 w-6 text-purple-400 mb-2" />
// //                                 <p className="text-white font-medium">Payments</p>
// //                                 <p className="text-sm text-gray-400">All transactions</p>
// //                             </button>
// //                         </div>
// //                     </CardContent>
// //                 </Card>

// //                 {/* Recent Activity */}
// //                 <Card className="bg-gray-800/30 border-gray-700">
// //                     <CardHeader>
// //                         <CardTitle className="text-white">Recent Activity</CardTitle>
// //                     </CardHeader>
// //                     <CardContent>
// //                         <div className="space-y-4">
// //                             <div className="flex items-center justify-between p-3 bg-gray-900/50 rounded-lg">
// //                                 <div>
// //                                     <p className="text-white font-medium">New user registered</p>
// //                                     <p className="text-sm text-gray-400">john@example.com • 2 minutes ago</p>
// //                                 </div>
// //                                 <span className="text-xs text-green-400">New</span>
// //                             </div>
// //                             <div className="flex items-center justify-between p-3 bg-gray-900/50 rounded-lg">
// //                                 <div>
// //                                     <p className="text-white font-medium">Payment received</p>
// //                                     <p className="text-sm text-gray-400">$99.00 • Elite Fitness • 1 hour ago</p>
// //                                 </div>
// //                                 <span className="text-xs text-blue-400">Success</span>
// //                             </div>
// //                             <div className="flex items-center justify-between p-3 bg-gray-900/50 rounded-lg">
// //                                 <div>
// //                                     <p className="text-white font-medium">Class created</p>
// //                                     <p className="text-sm text-gray-400">Yoga Flow • Trainer: Sarah • 3 hours ago</p>
// //                                 </div>
// //                                 <span className="text-xs text-gray-400">Completed</span>
// //                             </div>
// //                         </div>
// //                     </CardContent>
// //                 </Card>
// //             </div>
// //         </div>
// //     );
// // }






// 'use client';

// import { useState, useEffect } from 'react';
// import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
// import { Users, CreditCard, Calendar, DollarSign, TrendingUp, Activity } from 'lucide-react';
// import { toast } from 'sonner';
// import AppLayout from '@/components/AppLayout'; // ✅ ADD THIS IMPORT
// import { useAuth } from '@/context/AuthContext';

// export default function SuperAdminDashboard() {
//     const { user } = useAuth();
//     const [loading, setLoading] = useState(true);
//     const [stats, setStats] = useState({
//         totalUsers: 0,
//         totalStudios: 0,
//         totalRevenue: 0,
//         activeMembers: 0
//     });

//     useEffect(() => {
//         fetchDashboardData();
//     }, []);

//     const fetchDashboardData = async () => {
//         try {
//             const usersRes = await fetch(
//                 `${process.env.NEXT_PUBLIC_API_URL}/api/admin/users`,
//                 { credentials: 'include' }
//             );
//             const users = await usersRes.json();

//             const usersList = Array.isArray(users) ? users : users.users || [];

//             setStats({
//                 totalUsers: usersList.length,
//                 totalStudios: new Set(usersList.map((u: any) => u.gymId)).size || 1,
//                 totalRevenue: 12500,
//                 activeMembers: usersList.filter((u: any) => u.role === 'MEMBER').length
//             });
//         } catch (error) {
//             console.error('Failed to load dashboard:', error);
//         } finally {
//             setLoading(false);
//         }
//     };

//     if (loading) {
//         return (
//             <AppLayout
//                 title="Platform Overview"
//                 userEmail={user?.email || ''}
//                 role={user?.role || 'SUPER_ADMIN'}
//                 onLogout={() => { }}
//             >
//                 <div className="min-h-[60vh] flex items-center justify-center">
//                     <div className="text-center">
//                         <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
//                         <p className="text-gray-400">Loading platform dashboard...</p>
//                     </div>
//                 </div>
//             </AppLayout>
//         );
//     }

//     return (
//         <AppLayout
//             title="Platform Overview"
//             userEmail={user?.email || ''}
//             role={user?.role || 'SUPER_ADMIN'}
//             onLogout={() => { }}
//         >
//             <div className="space-y-6">
//                 {/* Header */}
//                 <div>
//                     {/* <h1 className="text-3xl font-bold text-white">Platform Overview</h1> */}
//                     <p className="text-gray-400 mt-2">Welcome back, Super Admin</p>
//                 </div>

//                 {/* Stats Grid */}
//                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
//                     <Card className="bg-gray-800/30 border-gray-700">
//                         <CardContent className="pt-6">
//                             <div className="flex items-center justify-between">
//                                 <div>
//                                     <p className="text-sm text-gray-400">Total Users</p>
//                                     <p className="text-3xl font-bold text-white">{stats.totalUsers}</p>
//                                 </div>
//                                 <Users className="h-8 w-8 text-blue-500" />
//                             </div>
//                         </CardContent>
//                     </Card>

//                     <Card className="bg-gray-800/30 border-gray-700">
//                         <CardContent className="pt-6">
//                             <div className="flex items-center justify-between">
//                                 <div>
//                                     <p className="text-sm text-gray-400">Active Studios</p>
//                                     <p className="text-3xl font-bold text-white">{stats.totalStudios}</p>
//                                 </div>
//                                 <Activity className="h-8 w-8 text-green-500" />
//                             </div>
//                         </CardContent>
//                     </Card>

//                     <Card className="bg-gray-800/30 border-gray-700">
//                         <CardContent className="pt-6">
//                             <div className="flex items-center justify-between">
//                                 <div>
//                                     <p className="text-sm text-gray-400">Active Members</p>
//                                     <p className="text-3xl font-bold text-white">{stats.activeMembers}</p>
//                                 </div>
//                                 <Users className="h-8 w-8 text-purple-500" />
//                             </div>
//                         </CardContent>
//                     </Card>

//                     <Card className="bg-gray-800/30 border-gray-700">
//                         <CardContent className="pt-6">
//                             <div className="flex items-center justify-between">
//                                 <div>
//                                     <p className="text-sm text-gray-400">Monthly Revenue</p>
//                                     <p className="text-3xl font-bold text-white">${stats.totalRevenue}</p>
//                                 </div>
//                                 <DollarSign className="h-8 w-8 text-yellow-500" />
//                             </div>
//                         </CardContent>
//                     </Card>
//                 </div>

//                 {/* Quick Actions */}
//                 <Card className="bg-gray-800/30 border-gray-700">
//                     <CardHeader>
//                         <CardTitle className="text-white">Quick Actions</CardTitle>
//                     </CardHeader>
//                     <CardContent>
//                         <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//                             <button
//                                 onClick={() => window.location.href = '/admin/users'}
//                                 className="p-4 bg-gray-900/50 rounded-lg border border-gray-700 hover:border-blue-500 transition-colors text-left"
//                             >
//                                 <Users className="h-6 w-6 text-blue-400 mb-2" />
//                                 <p className="text-white font-medium">Manage Users</p>
//                                 <p className="text-sm text-gray-400">View all users and login as</p>
//                             </button>
//                             <button
//                                 onClick={() => window.location.href = '/admin/analytics'}
//                                 className="p-4 bg-gray-900/50 rounded-lg border border-gray-700 hover:border-blue-500 transition-colors text-left"
//                             >
//                                 <TrendingUp className="h-6 w-6 text-green-400 mb-2" />
//                                 <p className="text-white font-medium">Analytics</p>
//                                 <p className="text-sm text-gray-400">Platform metrics and reports</p>
//                             </button>
//                             <button
//                                 onClick={() => window.location.href = '/admin/payments'}
//                                 className="p-4 bg-gray-900/50 rounded-lg border border-gray-700 hover:border-blue-500 transition-colors text-left"
//                             >
//                                 <CreditCard className="h-6 w-6 text-purple-400 mb-2" />
//                                 <p className="text-white font-medium">Payments</p>
//                                 <p className="text-sm text-gray-400">All transactions</p>
//                             </button>
//                         </div>
//                     </CardContent>
//                 </Card>

//                 {/* Recent Activity */}
//                 <Card className="bg-gray-800/30 border-gray-700">
//                     <CardHeader>
//                         <CardTitle className="text-white">Recent Activity</CardTitle>
//                     </CardHeader>
//                     <CardContent>
//                         <div className="space-y-4">
//                             <div className="flex items-center justify-between p-3 bg-gray-900/50 rounded-lg">
//                                 <div>
//                                     <p className="text-white font-medium">New user registered</p>
//                                     <p className="text-sm text-gray-400">john@example.com • 2 minutes ago</p>
//                                 </div>
//                                 <span className="text-xs text-green-400">New</span>
//                             </div>
//                             <div className="flex items-center justify-between p-3 bg-gray-900/50 rounded-lg">
//                                 <div>
//                                     <p className="text-white font-medium">Payment received</p>
//                                     <p className="text-sm text-gray-400">$99.00 • Elite Fitness • 1 hour ago</p>
//                                 </div>
//                                 <span className="text-xs text-blue-400">Success</span>
//                             </div>
//                             <div className="flex items-center justify-between p-3 bg-gray-900/50 rounded-lg">
//                                 <div>
//                                     <p className="text-white font-medium">Class created</p>
//                                     <p className="text-sm text-gray-400">Yoga Flow • Trainer: Sarah • 3 hours ago</p>
//                                 </div>
//                                 <span className="text-xs text-gray-400">Completed</span>
//                             </div>
//                         </div>
//                     </CardContent>
//                 </Card>
//             </div>
//         </AppLayout>
//     );
// }










'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, CreditCard, Calendar, DollarSign, TrendingUp, Activity, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import AppLayout from '@/components/AppLayout';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/dist/client/components/navigation';

export default function SuperAdminDashboard() {
    const { user, logout } = useAuth();  // ✅ Add logout from useAuth
    const router = useRouter();
    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState({
        totalUsers: 0,
        totalStudios: 0,
        totalRevenue: 12500,
        activeMembers: 0,
        totalTrainers: 0,
        totalAdmins: 0
    });

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        try {
            setLoading(true);
            console.log('🔍 Fetching super admin data...');

            // Try to fetch real data
            const usersRes = await fetch(
                `${process.env.NEXT_PUBLIC_API_URL}/api/admin/users`,
                {
                    credentials: 'include',
                    headers: { 'Content-Type': 'application/json' }
                }
            );

            if (usersRes.ok) {
                const usersData = await usersRes.json();
                console.log('📦 Users data:', usersData);

                // Handle data format
                const usersList = Array.isArray(usersData) ? usersData :
                    usersData.users || usersData.data || [];

                console.log('✅ Users loaded:', usersList.length);

                // Calculate studios (unique gymIds)
                const uniqueStudios = new Set(
                    usersList
                        .map((u: any) => u.gymId)
                        .filter((id: string | undefined) => id)
                ).size;

                setStats({
                    totalUsers: usersList.length,
                    totalStudios: uniqueStudios || 1,
                    totalRevenue: 12500,
                    activeMembers: usersList.filter((u: any) => u.role === 'MEMBER').length,
                    totalTrainers: usersList.filter((u: any) => u.role === 'TRAINER').length,
                    totalAdmins: usersList.filter((u: any) => u.role === 'ADMIN').length,
                });
            } else {
                // API failed - use mock data
                console.log('⚠️ API failed, using mock data');
                setStats({
                    totalUsers: 34,
                    totalStudios: 3,
                    totalRevenue: 12500,
                    activeMembers: 20,
                    totalTrainers: 8,
                    totalAdmins: 2
                });
            }

        } catch (error) {
            console.error('❌ Failed to load dashboard:', error);
            // Set mock data on error
            setStats({
                totalUsers: 34,
                totalStudios: 3,
                totalRevenue: 12500,
                activeMembers: 20,
                totalTrainers: 8,
                totalAdmins: 2
            });
        } finally {
            setLoading(false);
        }
    };

    // ✅ Add logout handler
    const handleLogout = async () => {
        try {
            await logout();
            router.push('/login');
            toast.success('Logged out successfully');
        } catch (error) {
            toast.error('Failed to logout');
        }
    };


    // const handleLogout = async () => {
    //     try {
    //         await api("/api/auth/logout", "POST");
    //     } finally {
    //         router.replace("/login");
    //     }
    // };




    if (loading) {
        return (
            <AppLayout
                title="Platform Overview"
                userEmail={user?.email || ''}
                role={user?.role || 'SUPER_ADMIN'}
                onLogout={() => { }}
            >
                <div className="min-h-[60vh] flex items-center justify-center">
                    <div className="text-center">
                        <Loader2 className="h-12 w-12 animate-spin text-blue-500 mx-auto mb-4" />
                        <p className="text-gray-400">Loading platform dashboard...</p>
                    </div>
                </div>
            </AppLayout>
        );
    }

    return (
        <AppLayout
            title="Platform Overview"
            userEmail={user?.email || ''}
            role={user?.role || 'SUPER_ADMIN'}
            // onLogout={() => { }}
            onLogout={handleLogout}
        >
            <div className="space-y-6">
                {/* Welcome message */}
                <p className="text-gray-400 -mt-4">Welcome back, Super Admin</p>

                {/* Stats Grid - 6 cards for better analytics */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <Card className="bg-gray-800/30 border-gray-700">
                        <CardContent className="pt-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-gray-400">Total Users</p>
                                    <p className="text-3xl font-bold text-white">{stats.totalUsers}</p>
                                </div>
                                <Users className="h-8 w-8 text-blue-500" />
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="bg-gray-800/30 border-gray-700">
                        <CardContent className="pt-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-gray-400">Active Studios</p>
                                    <p className="text-3xl font-bold text-white">{stats.totalStudios}</p>
                                </div>
                                <Activity className="h-8 w-8 text-green-500" />
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="bg-gray-800/30 border-gray-700">
                        <CardContent className="pt-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-gray-400">Active Members</p>
                                    <p className="text-3xl font-bold text-white">{stats.activeMembers}</p>
                                </div>
                                <Users className="h-8 w-8 text-purple-500" />
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="bg-gray-800/30 border-gray-700">
                        <CardContent className="pt-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-gray-400">Trainers</p>
                                    <p className="text-3xl font-bold text-white">{stats.totalTrainers}</p>
                                </div>
                                <Users className="h-8 w-8 text-green-500" />
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="bg-gray-800/30 border-gray-700">
                        <CardContent className="pt-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-gray-400">Studio Admins</p>
                                    <p className="text-3xl font-bold text-white">{stats.totalAdmins}</p>
                                </div>
                                <Users className="h-8 w-8 text-red-500" />
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="bg-gray-800/30 border-gray-700">
                        <CardContent className="pt-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-gray-400">Monthly Revenue</p>
                                    <p className="text-3xl font-bold text-white">${stats.totalRevenue}</p>
                                </div>
                                <DollarSign className="h-8 w-8 text-yellow-500" />
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Quick Actions */}
                <Card className="bg-gray-800/30 border-gray-700">
                    <CardHeader>
                        <CardTitle className="text-white">Quick Actions</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <button
                                // onClick={() => window.location.href = '/admin/users'}
                                onClick={() => router.push('/super-admin/users')}

                                className="p-4 bg-gray-900/50 rounded-lg border border-gray-700 hover:border-blue-500 transition-colors text-left"
                            >
                                <Users className="h-6 w-6 text-blue-400 mb-2" />
                                <p className="text-white font-medium">Manage Users</p>
                                <p className="text-sm text-gray-400">View all users and login as</p>
                            </button>
                            <button
                                onClick={() => window.location.href = '/super-admin/analytics'}
                                className="p-4 bg-gray-900/50 rounded-lg border border-gray-700 hover:border-blue-500 transition-colors text-left"
                            >
                                <TrendingUp className="h-6 w-6 text-green-400 mb-2" />
                                <p className="text-white font-medium">Analytics</p>
                                <p className="text-sm text-gray-400">Platform metrics and reports</p>
                            </button>
                            <button
                                onClick={() => window.location.href = '/admin/payments'}
                                className="p-4 bg-gray-900/50 rounded-lg border border-gray-700 hover:border-blue-500 transition-colors text-left"
                            >
                                <CreditCard className="h-6 w-6 text-purple-400 mb-2" />
                                <p className="text-white font-medium">Payments</p>
                                <p className="text-sm text-gray-400">All transactions</p>
                            </button>
                        </div>
                    </CardContent>
                </Card>

                {/* Recent Activity */}
                <Card className="bg-gray-800/30 border-gray-700">
                    <CardHeader>
                        <CardTitle className="text-white">Recent Activity</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            <div className="flex items-center justify-between p-3 bg-gray-900/50 rounded-lg">
                                <div>
                                    <p className="text-white font-medium">New user registered</p>
                                    <p className="text-sm text-gray-400">john@example.com • 2 minutes ago</p>
                                </div>
                                <span className="text-xs text-green-400">New</span>
                            </div>
                            <div className="flex items-center justify-between p-3 bg-gray-900/50 rounded-lg">
                                <div>
                                    <p className="text-white font-medium">Payment received</p>
                                    <p className="text-sm text-gray-400">$99.00 • Elite Fitness • 1 hour ago</p>
                                </div>
                                <span className="text-xs text-blue-400">Success</span>
                            </div>
                            <div className="flex items-center justify-between p-3 bg-gray-900/50 rounded-lg">
                                <div>
                                    <p className="text-white font-medium">Class created</p>
                                    <p className="text-sm text-gray-400">Yoga Flow • Trainer: Sarah • 3 hours ago</p>
                                </div>
                                <span className="text-xs text-gray-400">Completed</span>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}