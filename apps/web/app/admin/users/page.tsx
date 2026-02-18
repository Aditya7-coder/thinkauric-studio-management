








// // 'use client';

// // import { useState, useEffect } from 'react';
// // import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
// // import { Button } from '@/components/ui/button';
// // import { Input } from '@/components/ui/input';
// // import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
// // import { Badge } from '@/components/ui/badge';
// // import { Search, Users, Shield, LogIn, Loader2 } from 'lucide-react';
// // import { toast } from 'sonner';
// // import { useRouter } from 'next/navigation';
// // import AppLayout from '@/components/AppLayout';
// // import { useAuth } from '@/context/AuthContext';

// // interface User {
// //     _id: string;
// //     firstName: string;
// //     lastName: string;
// //     email: string;
// //     role: string;
// //     createdAt: string;
// // }

// // export default function AdminUsersPage() {
// //     const { user, logout } = useAuth();
// //     const router = useRouter();
// //     const [users, setUsers] = useState<User[]>([]);
// //     const [loading, setLoading] = useState(true);
// //     const [search, setSearch] = useState('');

// //     useEffect(() => {
// //         fetchUsers();
// //     }, []);

// //     const fetchUsers = async () => {
// //         try {
// //             setLoading(true);
// //             console.log('🔍 Fetching users...');

// //             const response = await fetch(
// //                 `${process.env.NEXT_PUBLIC_API_URL}/api/admin/users`,
// //                 {
// //                     credentials: 'include',
// //                     headers: {
// //                         'Content-Type': 'application/json'
// //                     }
// //                 }
// //             );

// //             console.log('📡 Response status:', response.status);

// //             if (!response.ok) {
// //                 throw new Error(`HTTP error! status: ${response.status}`);
// //             }

// //             const data = await response.json();
// //             console.log('📦 Response data:', data);

// //             // Handle different response formats
// //             if (Array.isArray(data)) {
// //                 setUsers(data);
// //                 console.log('✅ Users set:', data.length);
// //             } else if (data.users && Array.isArray(data.users)) {
// //                 setUsers(data.users);
// //                 console.log('✅ Users set from data.users:', data.users.length);
// //             } else {
// //                 console.warn('Unexpected data format:', data);
// //                 setUsers([]);
// //             }

// //         } catch (error) {
// //             console.error('❌ Fetch error:', error);
// //             toast.error('Failed to load users: ' + (error as Error).message);

// //             // Mock data for demo
// //             setUsers([
// //                 { _id: '1', firstName: 'John', lastName: 'Smith', email: 'john@example.com', role: 'ADMIN', createdAt: new Date().toISOString() },
// //                 { _id: '2', firstName: 'Sarah', lastName: 'Johnson', email: 'sarah@example.com', role: 'TRAINER', createdAt: new Date().toISOString() },
// //                 { _id: '3', firstName: 'Mike', lastName: 'Williams', email: 'mike@example.com', role: 'MEMBER', createdAt: new Date().toISOString() },
// //                 { _id: '4', firstName: 'Emma', lastName: 'Davis', email: 'emma@example.com', role: 'MANAGER', createdAt: new Date().toISOString() },
// //                 { _id: '5', firstName: 'Alex', lastName: 'Brown', email: 'alex@example.com', role: 'SUPER_ADMIN', createdAt: new Date().toISOString() },
// //             ]);
// //         } finally {
// //             setLoading(false);
// //             console.log('⏳ Loading set to false');
// //         }
// //     };

// //     const handleLoginAs = async (userId: string, userEmail: string) => {
// //         try {
// //             const response = await fetch(
// //                 `${process.env.NEXT_PUBLIC_API_URL}/api/admin/impersonate/${userId}`,
// //                 {
// //                     method: 'POST',
// //                     credentials: 'include'
// //                 }
// //             );

// //             const data = await response.json();

// //             if (response.ok && data.token) {
// //                 localStorage.setItem('token', data.token);
// //                 localStorage.setItem('impersonating', 'true');
// //                 localStorage.setItem('originalUser', userEmail);

// //                 toast.success(`Logged in as ${userEmail}`);
// //                 router.push('/dashboard');
// //             } else {
// //                 toast.error(data.message || 'Failed to login');
// //             }
// //         } catch (error) {
// //             toast.error('Failed to login as user');
// //         }
// //     };

// //     const handleLogout = async () => {
// //         try {
// //             await logout();
// //             router.push('/login');
// //         } catch (error) {
// //             toast.error('Failed to logout');
// //         }
// //     };

// //     const roleColors: Record<string, string> = {
// //         'SUPER_ADMIN': 'bg-purple-600/20 text-purple-400',
// //         'ADMIN': 'bg-red-600/20 text-red-400',
// //         'MANAGER': 'bg-amber-600/20 text-amber-400',
// //         'TRAINER': 'bg-green-600/20 text-green-400',
// //         'MEMBER': 'bg-blue-600/20 text-blue-400',
// //     };

// //     const filteredUsers = users.filter(user =>
// //         user.email?.toLowerCase().includes(search.toLowerCase()) ||
// //         user.firstName?.toLowerCase().includes(search.toLowerCase()) ||
// //         user.lastName?.toLowerCase().includes(search.toLowerCase())
// //     );

// //     console.log('🔄 Rendering with:', { loading, usersCount: users.length, filteredCount: filteredUsers.length });

// //     if (loading) {
// //         return (
// //             <AppLayout
// //                 title="User Management"
// //                 userEmail={user?.email || ''}
// //                 role={user?.role || 'SUPER_ADMIN'}
// //                 onLogout={handleLogout}
// //             >
// //                 <div className="min-h-[60vh] flex items-center justify-center">
// //                     <div className="text-center">
// //                         <Loader2 className="h-12 w-12 animate-spin text-blue-500 mx-auto mb-4" />
// //                         <p className="text-gray-400">Loading users...</p>
// //                     </div>
// //                 </div>
// //             </AppLayout>
// //         );
// //     }

// //     return (
// //         <AppLayout
// //             title="User Management"
// //             userEmail={user?.email || ''}
// //             role={user?.role || 'SUPER_ADMIN'}
// //             onLogout={handleLogout}
// //         >
// //             <div className="space-y-6">
// //                 {/* Header */}
// //                 <div>
// //                     <p className="text-gray-400">View all users across all studios</p>
// //                 </div>

// //                 {/* Search */}
// //                 <Card className="bg-gray-800/30 border-gray-700">
// //                     <CardContent className="pt-6">
// //                         <div className="relative">
// //                             <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
// //                             <Input
// //                                 placeholder="Search users by name or email..."
// //                                 value={search}
// //                                 onChange={(e) => setSearch(e.target.value)}
// //                                 className="pl-10 bg-gray-900/50 border-gray-700 text-white"
// //                             />
// //                         </div>
// //                     </CardContent>
// //                 </Card>

// //                 {/* Users Table */}
// //                 <Card className="bg-gray-800/30 border-gray-700">
// //                     <CardHeader>
// //                         <div className="flex items-center justify-between">
// //                             <CardTitle className="text-white">All Users</CardTitle>
// //                             <Badge variant="outline" className="border-purple-700 text-purple-400">
// //                                 <Shield className="h-4 w-4 mr-2" />
// //                                 Super Admin
// //                             </Badge>
// //                         </div>
// //                     </CardHeader>
// //                     <CardContent>
// //                         <div className="overflow-x-auto">
// //                             <Table>
// //                                 <TableHeader className="bg-gray-900/50">
// //                                     <TableRow className="border-gray-700">
// //                                         <TableHead className="text-gray-400">User</TableHead>
// //                                         <TableHead className="text-gray-400">Role</TableHead>
// //                                         <TableHead className="text-gray-400">Joined</TableHead>
// //                                         <TableHead className="text-gray-400">Actions</TableHead>
// //                                     </TableRow>
// //                                 </TableHeader>
// //                                 <TableBody>
// //                                     {filteredUsers.length === 0 ? (
// //                                         <TableRow>
// //                                             <TableCell colSpan={4} className="text-center py-8 text-gray-400">
// //                                                 No users found
// //                                             </TableCell>
// //                                         </TableRow>
// //                                     ) : (
// //                                         filteredUsers.map((user) => (
// //                                             <TableRow key={user._id} className="border-gray-700 hover:bg-gray-800/50">
// //                                                 <TableCell>
// //                                                     <div>
// //                                                         <div className="font-medium text-white">
// //                                                             {user.firstName} {user.lastName}
// //                                                         </div>
// //                                                         <div className="text-sm text-gray-400">
// //                                                             {user.email}
// //                                                         </div>
// //                                                     </div>
// //                                                 </TableCell>
// //                                                 <TableCell>
// //                                                     <Badge className={`${roleColors[user.role] || 'bg-gray-600/20 text-gray-400'} border-0`}>
// //                                                         {user.role}
// //                                                     </Badge>
// //                                                 </TableCell>
// //                                                 <TableCell className="text-gray-300">
// //                                                     {new Date(user.createdAt).toLocaleDateString()}
// //                                                 </TableCell>
// //                                                 <TableCell>
// //                                                     <Button
// //                                                         size="sm"
// //                                                         onClick={() => handleLoginAs(user._id, user.email)}
// //                                                         className="bg-purple-600 hover:bg-purple-700"
// //                                                         disabled={user.role === 'SUPER_ADMIN'}
// //                                                     >
// //                                                         <LogIn className="h-4 w-4 mr-2" />
// //                                                         Login as
// //                                                     </Button>
// //                                                 </TableCell>
// //                                             </TableRow>
// //                                         ))
// //                                     )}
// //                                 </TableBody>
// //                             </Table>
// //                         </div>
// //                     </CardContent>
// //                 </Card>

// //                 {/* Stats Summary */}
// //                 <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
// //                     <Card className="bg-gray-800/30 border-gray-700">
// //                         <CardContent className="pt-4">
// //                             <div className="text-sm text-gray-400">Total Users</div>
// //                             <div className="text-2xl font-bold text-white">{users.length}</div>
// //                         </CardContent>
// //                     </Card>
// //                     <Card className="bg-gray-800/30 border-gray-700">
// //                         <CardContent className="pt-4">
// //                             <div className="text-sm text-gray-400">Admins</div>
// //                             <div className="text-2xl font-bold text-white">
// //                                 {users.filter(u => u.role === 'ADMIN').length}
// //                             </div>
// //                         </CardContent>
// //                     </Card>
// //                     <Card className="bg-gray-800/30 border-gray-700">
// //                         <CardContent className="pt-4">
// //                             <div className="text-sm text-gray-400">Members</div>
// //                             <div className="text-2xl font-bold text-white">
// //                                 {users.filter(u => u.role === 'MEMBER').length}
// //                             </div>
// //                         </CardContent>
// //                     </Card>
// //                     <Card className="bg-gray-800/30 border-gray-700">
// //                         <CardContent className="pt-4">
// //                             <div className="text-sm text-gray-400">Trainers</div>
// //                             <div className="text-2xl font-bold text-white">
// //                                 {users.filter(u => u.role === 'TRAINER').length}
// //                             </div>
// //                         </CardContent>
// //                     </Card>
// //                 </div>
// //             </div>
// //         </AppLayout>
// //     );
// // }














// 'use client';

// import { useState, useEffect } from 'react';
// import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
// import { Button } from '@/components/ui/button';
// import { Input } from '@/components/ui/input';
// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
// import { Badge } from '@/components/ui/badge';
// import { Search, Users, Shield, LogIn, Loader2 } from 'lucide-react';
// import { toast } from 'sonner';
// import { useRouter } from 'next/navigation';
// import AppLayout from '@/components/AppLayout';
// import { useAuth } from '@/context/AuthContext';

// interface User {
//     _id: string;
//     firstName: string;
//     lastName: string;
//     email: string;
//     role: string;
//     createdAt: string;
// }

// export default function AdminUsersPage() {
//     const { user, logout } = useAuth();
//     const router = useRouter();
//     const [users, setUsers] = useState<User[]>([]);
//     const [loading, setLoading] = useState(true);
//     const [search, setSearch] = useState('');
//     const [error, setError] = useState<string | null>(null);

//     useEffect(() => {
//         console.log('📄 AdminUsersPage mounted');
//         fetchUsers();

//         // Cleanup function
//         return () => {
//             console.log('📄 AdminUsersPage unmounted');
//         };
//     }, []);
// ``
//     const fetchUsers = async () => {
//         try {
//             setLoading(true);
//             setError(null);
//             console.log('🔍 Fetching users...');

//             const response = await fetch(
//                 `${process.env.NEXT_PUBLIC_API_URL}/api/admin/users`,
//                 {
//                     credentials: 'include',
//                     headers: {
//                         'Content-Type': 'application/json'
//                     }
//                 }
//             );

//             console.log('📡 Response status:', response.status);

//             if (!response.ok) {
//                 throw new Error(`HTTP error! status: ${response.status}`);
//             }

//             const data = await response.json();
//             console.log('📦 Response data:', data);

//             if (Array.isArray(data)) {
//                 setUsers(data);
//                 console.log('✅ Users set:', data.length);
//             } else if (data?.users && Array.isArray(data.users)) {
//                 setUsers(data.users);
//                 console.log('✅ Users set from data.users:', data.users.length);
//             } else {
//                 console.warn('Unexpected data format:', data);
//                 setUsers([]);
//             }

//         } catch (error: any) {
//             console.error('❌ Fetch error:', error);
//             setError(error.message);
//             toast.error('Failed to load users: ' + error.message);

//             // Mock data for demo
//             setUsers([
//                 { _id: '1', firstName: 'John', lastName: 'Smith', email: 'john@example.com', role: 'ADMIN', createdAt: new Date().toISOString() },
//                 { _id: '2', firstName: 'Sarah', lastName: 'Johnson', email: 'sarah@example.com', role: 'TRAINER', createdAt: new Date().toISOString() },
//                 { _id: '3', firstName: 'Mike', lastName: 'Williams', email: 'mike@example.com', role: 'MEMBER', createdAt: new Date().toISOString() },
//                 { _id: '4', firstName: 'Emma', lastName: 'Davis', email: 'emma@example.com', role: 'MANAGER', createdAt: new Date().toISOString() },
//             ]);
//         } finally {
//             setLoading(false);
//             console.log('⏳ Loading set to false');
//         }
//     };

//     const handleLoginAs = async (userId: string, userEmail: string) => {
//         try {
//             const response = await fetch(
//                 `${process.env.NEXT_PUBLIC_API_URL}/api/admin/impersonate/${userId}`,
//                 {
//                     method: 'POST',
//                     credentials: 'include'
//                 }
//             );

//             const data = await response.json();

//             if (response.ok && data.token) {
//                 localStorage.setItem('token', data.token);
//                 localStorage.setItem('impersonating', 'true');
//                 localStorage.setItem('originalUser', userEmail);
//                 toast.success(`Logged in as ${userEmail}`);
//                 router.push('/dashboard');
//             } else {
//                 toast.error(data.message || 'Failed to login');
//             }
//         } catch (error) {
//             toast.error('Failed to login as user');
//         }
//     };

//     const handleLogout = async () => {
//         try {
//             await logout();
//             router.push('/login');
//         } catch (error) {
//             toast.error('Failed to logout');
//         }
//     };

//     const roleColors: Record<string, string> = {
//         'SUPER_ADMIN': 'bg-purple-600/20 text-purple-400',
//         'ADMIN': 'bg-red-600/20 text-red-400',
//         'MANAGER': 'bg-amber-600/20 text-amber-400',
//         'TRAINER': 'bg-green-600/20 text-green-400',
//         'MEMBER': 'bg-blue-600/20 text-blue-400',
//     };

//     const filteredUsers = users.filter(user =>
//         user.email?.toLowerCase().includes(search.toLowerCase()) ||
//         user.firstName?.toLowerCase().includes(search.toLowerCase()) ||
//         user.lastName?.toLowerCase().includes(search.toLowerCase())
//     );

//     console.log('🔄 Rendering with:', {
//         loading,
//         usersCount: users.length,
//         filteredCount: filteredUsers.length,
//         error
//     });

//     // Agar API error hai to error show karo
//     if (error && !loading) {
//         return (
//             <AppLayout
//                 title="User Management"
//                 userEmail={user?.email || ''}
//                 role={user?.role || 'SUPER_ADMIN'}
//                 onLogout={handleLogout}
//             >
//                 <div className="min-h-[60vh] flex flex-col items-center justify-center">
//                     <div className="text-center text-red-400 mb-4">❌ {error}</div>
//                     <Button onClick={fetchUsers} className="bg-blue-600 hover:bg-blue-700">
//                         Try Again
//                     </Button>
//                 </div>
//             </AppLayout>
//         );
//     }

//     if (loading) {
//         return (
//             <AppLayout
//                 title="User Management"
//                 userEmail={user?.email || ''}
//                 role={user?.role || 'SUPER_ADMIN'}
//                 onLogout={handleLogout}
//             >
//                 <div className="min-h-[60vh] flex items-center justify-center">
//                     <div className="text-center">
//                         <Loader2 className="h-12 w-12 animate-spin text-blue-500 mx-auto mb-4" />
//                         <p className="text-gray-400">Loading users...</p>
//                     </div>
//                 </div>
//             </AppLayout>
//         );
//     }

//     return (
//         <AppLayout
//             title="User Management"
//             userEmail={user?.email || ''}
//             role={user?.role || 'SUPER_ADMIN'}
//             onLogout={handleLogout}
//         >
//             <div className="space-y-6">
//                 {/* Header */}
//                 <div>
//                     <p className="text-gray-400">View all users across all studios</p>
//                 </div>

//                 {/* Search */}
//                 <Card className="bg-gray-800/30 border-gray-700">
//                     <CardContent className="pt-6">
//                         <div className="relative">
//                             <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
//                             <Input
//                                 placeholder="Search users by name or email..."
//                                 value={search}
//                                 onChange={(e) => setSearch(e.target.value)}
//                                 className="pl-10 bg-gray-900/50 border-gray-700 text-white"
//                             />
//                         </div>
//                     </CardContent>
//                 </Card>

//                 {/* Users Table */}
//                 <Card className="bg-gray-800/30 border-gray-700">
//                     <CardHeader>
//                         <div className="flex items-center justify-between">
//                             <CardTitle className="text-white">All Users</CardTitle>
//                             <Badge variant="outline" className="border-purple-700 text-purple-400">
//                                 <Shield className="h-4 w-4 mr-2" />
//                                 Super Admin
//                             </Badge>
//                         </div>
//                     </CardHeader>
//                     <CardContent>
//                         <div className="overflow-x-auto">
//                             <Table>
//                                 <TableHeader className="bg-gray-900/50">
//                                     <TableRow className="border-gray-700">
//                                         <TableHead className="text-gray-400">User</TableHead>
//                                         <TableHead className="text-gray-400">Role</TableHead>
//                                         <TableHead className="text-gray-400">Joined</TableHead>
//                                         <TableHead className="text-gray-400">Actions</TableHead>
//                                     </TableRow>
//                                 </TableHeader>
//                                 <TableBody>
//                                     {filteredUsers.length === 0 ? (
//                                         <TableRow>
//                                             <TableCell colSpan={4} className="text-center py-8 text-gray-400">
//                                                 No users found
//                                             </TableCell>
//                                         </TableRow>
//                                     ) : (
//                                         filteredUsers.map((user) => (
//                                             <TableRow key={user._id} className="border-gray-700 hover:bg-gray-800/50">
//                                                 <TableCell>
//                                                     <div>
//                                                         <div className="font-medium text-white">
//                                                             {user.firstName} {user.lastName}
//                                                         </div>
//                                                         <div className="text-sm text-gray-400">
//                                                             {user.email}
//                                                         </div>
//                                                     </div>
//                                                 </TableCell>
//                                                 <TableCell>
//                                                     <Badge className={`${roleColors[user.role] || 'bg-gray-600/20 text-gray-400'} border-0`}>
//                                                         {user.role}
//                                                     </Badge>
//                                                 </TableCell>
//                                                 <TableCell className="text-gray-300">
//                                                     {new Date(user.createdAt).toLocaleDateString()}
//                                                 </TableCell>
//                                                 <TableCell>
//                                                     <Button
//                                                         size="sm"
//                                                         onClick={() => handleLoginAs(user._id, user.email)}
//                                                         className="bg-purple-600 hover:bg-purple-700"
//                                                         disabled={user.role === 'SUPER_ADMIN'}
//                                                     >
//                                                         <LogIn className="h-4 w-4 mr-2" />
//                                                         Login as
//                                                     </Button>
//                                                 </TableCell>
//                                             </TableRow>
//                                         ))
//                                     )}
//                                 </TableBody>
//                             </Table>
//                         </div>
//                     </CardContent>
//                 </Card>
//             </div>
//         </AppLayout>
//     );
// }











// 'use client';

// import { useState, useEffect } from 'react';
// import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
// import { Users, CreditCard, TrendingUp, Activity, DollarSign, Loader2, AlertCircle } from 'lucide-react';
// import { toast } from 'sonner';
// import AppLayout from '@/components/AppLayout';
// import { useAuth } from '@/context/AuthContext';
// import { useRouter } from 'next/navigation';
// import { Button } from '@/components/ui/button';

// export default function SuperAdminDashboard() {
//     const { user, logout, loading: authLoading } = useAuth();
//     const router = useRouter();
//     const [loading, setLoading] = useState(true);
//     const [error, setError] = useState<string | null>(null);
//     const [stats, setStats] = useState({
//         totalUsers: 0,
//         totalStudios: 0,
//         totalRevenue: 12500,
//         activeMembers: 0,
//         totalTrainers: 0,
//         totalAdmins: 0
//     });

//     useEffect(() => {
//         // Check if user is authenticated
//         if (!authLoading && !user) {
//             console.log('🔴 No user found, redirecting to login...');
//             router.push('/login');
//             return;
//         }

//         if (user?.role === 'SUPER_ADMIN') {
//             fetchDashboardData();
//         }
//     }, [user, authLoading, router]);

//     const fetchDashboardData = async () => {
//         try {
//             setLoading(true);
//             setError(null);
//             console.log('🔍 Fetching super admin data...');

//             const token = localStorage.getItem('token');
//             console.log('Token exists:', !!token);

//             const response = await fetch(
//                 `${process.env.NEXT_PUBLIC_API_URL}/api/admin/users`,
//                 {
//                     credentials: 'include',
//                     headers: {
//                         'Content-Type': 'application/json',
//                         ...(token && { 'Authorization': `Bearer ${token}` })
//                     }
//                 }
//             );

//             console.log('📡 Response status:', response.status);

//             if (response.status === 401) {
//                 // Token expired - redirect to login
//                 console.log('🔴 Token expired, logging out...');
//                 await logout();
//                 router.push('/login');
//                 return;
//             }

//             if (!response.ok) {
//                 throw new Error(`HTTP error! status: ${response.status}`);
//             }

//             const data = await response.json();
//             console.log('📦 Response data:', data);

//             const usersList = Array.isArray(data) ? data : data.users || [];

//             setStats({
//                 totalUsers: usersList.length,
//                 totalStudios: new Set(usersList.map((u: any) => u.gymId).filter(Boolean)).size || 1,
//                 totalRevenue: 12500,
//                 activeMembers: usersList.filter((u: any) => u.role === 'MEMBER').length,
//                 totalTrainers: usersList.filter((u: any) => u.role === 'TRAINER').length,
//                 totalAdmins: usersList.filter((u: any) => u.role === 'ADMIN').length,
//             });

//         } catch (error: any) {
//             console.error('❌ Failed to load dashboard:', error);
//             setError(error.message);
//             toast.error('Failed to load dashboard data');
//         } finally {
//             setLoading(false);
//         }
//     };

//     const handleLogout = async () => {
//         try {
//             await logout();
//             router.push('/login');
//         } catch (error) {
//             toast.error('Failed to logout');
//         }
//     };

//     // Auth loading state
//     if (authLoading) {
//         return (
//             <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex items-center justify-center">
//                 <div className="text-center">
//                     <Loader2 className="h-12 w-12 animate-spin text-blue-500 mx-auto mb-4" />
//                     <p className="text-gray-400">Checking authentication...</p>
//                 </div>
//             </div>
//         );
//     }

//     // Not authenticated
//     if (!user) {
//         return null; // Will redirect in useEffect
//     }

//     // Error state
//     if (error) {
//         return (
//             <AppLayout
//                 title="Platform Overview"
//                 userEmail={user?.email || ''}
//                 role={user?.role || 'SUPER_ADMIN'}
//                 onLogout={handleLogout}
//             >
//                 <div className="min-h-[60vh] flex flex-col items-center justify-center">
//                     <AlertCircle className="h-16 w-16 text-red-500 mb-4" />
//                     <h2 className="text-2xl font-bold text-white mb-2">Failed to load dashboard</h2>
//                     <p className="text-gray-400 mb-6">{error}</p>
//                     <div className="flex gap-4">
//                         <Button onClick={fetchDashboardData} className="bg-blue-600 hover:bg-blue-700">
//                             Try Again
//                         </Button>
//                         <Button onClick={handleLogout} variant="outline" className="border-gray-700 text-gray-300">
//                             Logout
//                         </Button>
//                     </div>
//                 </div>
//             </AppLayout>
//         );
//     }

//     // Loading state
//     if (loading) {
//         return (
//             <AppLayout
//                 title="Platform Overview"
//                 userEmail={user?.email || ''}
//                 role={user?.role || 'SUPER_ADMIN'}
//                 onLogout={handleLogout}
//             >
//                 <div className="min-h-[60vh] flex items-center justify-center">
//                     <div className="text-center">
//                         <Loader2 className="h-12 w-12 animate-spin text-blue-500 mx-auto mb-4" />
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
//             onLogout={handleLogout}
//         >
//             <div className="space-y-6">
//                 <p className="text-gray-400 -mt-4">Welcome back, Super Admin</p>

//                 {/* Stats Grid */}
//                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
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
//                                     <p className="text-sm text-gray-400">Trainers</p>
//                                     <p className="text-3xl font-bold text-white">{stats.totalTrainers}</p>
//                                 </div>
//                                 <Users className="h-8 w-8 text-green-500" />
//                             </div>
//                         </CardContent>
//                     </Card>

//                     <Card className="bg-gray-800/30 border-gray-700">
//                         <CardContent className="pt-6">
//                             <div className="flex items-center justify-between">
//                                 <div>
//                                     <p className="text-sm text-gray-400">Studio Admins</p>
//                                     <p className="text-3xl font-bold text-white">{stats.totalAdmins}</p>
//                                 </div>
//                                 <Users className="h-8 w-8 text-red-500" />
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
//                                 onClick={() => router.push('/admin/users')}
//                                 className="p-4 bg-gray-900/50 rounded-lg border border-gray-700 hover:border-blue-500 transition-colors text-left"
//                             >
//                                 <Users className="h-6 w-6 text-blue-400 mb-2" />
//                                 <p className="text-white font-medium">Manage Users</p>
//                                 <p className="text-sm text-gray-400">View all users and login as</p>
//                             </button>
//                             <button
//                                 onClick={() => router.push('/admin/analytics')}
//                                 className="p-4 bg-gray-900/50 rounded-lg border border-gray-700 hover:border-blue-500 transition-colors text-left"
//                             >
//                                 <TrendingUp className="h-6 w-6 text-green-400 mb-2" />
//                                 <p className="text-white font-medium">Analytics</p>
//                                 <p className="text-sm text-gray-400">Platform metrics and reports</p>
//                             </button>
//                             <button
//                                 onClick={() => router.push('/admin/payments')}
//                                 className="p-4 bg-gray-900/50 rounded-lg border border-gray-700 hover:border-blue-500 transition-colors text-left"
//                             >
//                                 <CreditCard className="h-6 w-6 text-purple-400 mb-2" />
//                                 <p className="text-white font-medium">Payments</p>
//                                 <p className="text-sm text-gray-400">All transactions</p>
//                             </button>
//                         </div>
//                     </CardContent>
//                 </Card>
//             </div>
//         </AppLayout>
//     );
// }










// 'use client';

// import { useState, useEffect } from 'react';
// import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
// import { Button } from '@/components/ui/button';
// import { Input } from '@/components/ui/input';
// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
// import { Badge } from '@/components/ui/badge';
// import { Search, Shield, LogIn, Loader2, Users } from 'lucide-react';
// import { toast } from 'sonner';
// import { useRouter } from 'next/navigation';
// import AppLayout from '@/components/AppLayout';
// import { useAuth } from '@/context/AuthContext';

// interface User {
//     _id: string;
//     firstName: string;
//     lastName: string;
//     email: string;
//     role: string;
//     createdAt: string;
// }

// export default function AdminUsersPage() {
//     const { user, logout } = useAuth();
//     const router = useRouter();
//     const [users, setUsers] = useState<User[]>([]);
//     const [loading, setLoading] = useState(true);
//     const [search, setSearch] = useState('');

//     useEffect(() => {
//         console.log('📄 AdminUsersPage mounted');
//         console.log('👤 Current user role:', user?.role);

//         // Check if user is super admin
//         if (user && user.role !== 'SUPER_ADMIN') {
//             console.log('❌ Not super admin, redirecting to dashboard');
//             router.push('/dashboard');
//             return;
//         }

//         if (user?.role === 'SUPER_ADMIN') {
//             fetchUsers();
//         }
//     }, [user]);

//     const fetchUsers = async () => {
//         try {
//             setLoading(true);
//             console.log('🔍 Fetching all users...');

//             const token = localStorage.getItem('token');
//             const response = await fetch(
//                 `${process.env.NEXT_PUBLIC_API_URL}/api/admin/users`,
//                 {
//                     credentials: 'include',
//                     headers: {
//                         'Authorization': `Bearer ${token}`,
//                         'Content-Type': 'application/json'
//                     }
//                 }
//             );

//             console.log('📡 Response status:', response.status);

//             if (response.status === 401) {
//                 localStorage.removeItem('token');
//                 router.push('/login');
//                 return;
//             }

//             if (!response.ok) {
//                 throw new Error(`HTTP error! status: ${response.status}`);
//             }

//             const data = await response.json();
//             console.log('📦 Response data:', data);

//             // Handle response format
//             if (Array.isArray(data)) {
//                 setUsers(data);
//                 console.log('✅ Users loaded:', data.length);
//             } else if (data.users && Array.isArray(data.users)) {
//                 setUsers(data.users);
//                 console.log('✅ Users loaded from data.users:', data.users.length);
//             } else {
//                 console.warn('Unexpected data format:', data);
//                 setUsers([]);
//             }

//         } catch (error: any) {
//             console.error('❌ Fetch error:', error);
//             toast.error('Failed to load users');

//             // Mock data for demo
//             setUsers([
//                 { _id: '1', firstName: 'John', lastName: 'Smith', email: 'john@example.com', role: 'ADMIN', createdAt: new Date().toISOString() },
//                 { _id: '2', firstName: 'Sarah', lastName: 'Johnson', email: 'sarah@example.com', role: 'TRAINER', createdAt: new Date().toISOString() },
//                 { _id: '3', firstName: 'Mike', lastName: 'Williams', email: 'mike@example.com', role: 'MEMBER', createdAt: new Date().toISOString() },
//                 { _id: '4', firstName: 'Emma', lastName: 'Davis', email: 'emma@example.com', role: 'MANAGER', createdAt: new Date().toISOString() },
//                 { _id: '5', firstName: 'Alex', lastName: 'Brown', email: 'alex@example.com', role: 'SUPER_ADMIN', createdAt: new Date().toISOString() },
//             ]);
//         } finally {
//             setLoading(false);
//         }
//     };

//     const handleLoginAs = async (userId: string, userEmail: string) => {
//         try {
//             const token = localStorage.getItem('token');
//             const response = await fetch(
//                 `${process.env.NEXT_PUBLIC_API_URL}/api/admin/impersonate/${userId}`,
//                 {
//                     method: 'POST',
//                     credentials: 'include',
//                     headers: {
//                         'Authorization': `Bearer ${token}`,
//                         'Content-Type': 'application/json'
//                     }
//                 }
//             );

//             const data = await response.json();

//             if (response.ok && data.token) {
//                 localStorage.setItem('token', data.token);
//                 localStorage.setItem('impersonating', 'true');
//                 localStorage.setItem('originalUser', userEmail);

//                 toast.success(`Logged in as ${userEmail}`);
//                 router.push('/dashboard');
//             } else {
//                 toast.error(data.message || 'Failed to login');
//             }
//         } catch (error) {
//             toast.error('Failed to login as user');
//         }
//     };

//     const handleLogout = async () => {
//         await logout();
//         router.push('/login');
//     };

//     const roleColors: Record<string, string> = {
//         'SUPER_ADMIN': 'bg-purple-600/20 text-purple-400',
//         'ADMIN': 'bg-red-600/20 text-red-400',
//         'MANAGER': 'bg-amber-600/20 text-amber-400',
//         'TRAINER': 'bg-green-600/20 text-green-400',
//         'MEMBER': 'bg-blue-600/20 text-blue-400',
//     };

//     const filteredUsers = users.filter(user =>
//         user.email?.toLowerCase().includes(search.toLowerCase()) ||
//         user.firstName?.toLowerCase().includes(search.toLowerCase()) ||
//         user.lastName?.toLowerCase().includes(search.toLowerCase())
//     );

//     if (loading) {
//         return (
//             <AppLayout
//                 title="User Management"
//                 userEmail={user?.email || ''}
//                 role={user?.role || 'SUPER_ADMIN'}
//                 onLogout={handleLogout}
//             >
//                 <div className="min-h-[60vh] flex items-center justify-center">
//                     <div className="text-center">
//                         <Loader2 className="h-12 w-12 animate-spin text-blue-500 mx-auto mb-4" />
//                         <p className="text-gray-400">Loading users...</p>
//                     </div>
//                 </div>
//             </AppLayout>
//         );
//     }

//     return (
//         <AppLayout
//             title="User Management"
//             userEmail={user?.email || ''}
//             role={user?.role || 'SUPER_ADMIN'}
//             onLogout={handleLogout}
//         >
//             <div className="space-y-6">
//                 {/* Header */}
//                 <div>
//                     <p className="text-gray-400">View all users across all studios</p>
//                 </div>

//                 {/* Search */}
//                 <Card className="bg-gray-800/30 border-gray-700">
//                     <CardContent className="pt-6">
//                         <div className="relative">
//                             <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
//                             <Input
//                                 placeholder="Search users by name or email..."
//                                 value={search}
//                                 onChange={(e) => setSearch(e.target.value)}
//                                 className="pl-10 bg-gray-900/50 border-gray-700 text-white"
//                             />
//                         </div>
//                     </CardContent>
//                 </Card>

//                 {/* Users Table */}
//                 <Card className="bg-gray-800/30 border-gray-700">
//                     <CardHeader>
//                         <div className="flex items-center justify-between">
//                             <CardTitle className="text-white">All Users</CardTitle>
//                             <Badge variant="outline" className="border-purple-700 text-purple-400">
//                                 <Shield className="h-4 w-4 mr-2" />
//                                 Super Admin
//                             </Badge>
//                         </div>
//                     </CardHeader>
//                     <CardContent>
//                         <div className="overflow-x-auto">
//                             <Table>
//                                 <TableHeader className="bg-gray-900/50">
//                                     <TableRow className="border-gray-700">
//                                         <TableHead className="text-gray-400">User</TableHead>
//                                         <TableHead className="text-gray-400">Role</TableHead>
//                                         <TableHead className="text-gray-400">Joined</TableHead>
//                                         <TableHead className="text-gray-400">Actions</TableHead>
//                                     </TableRow>
//                                 </TableHeader>
//                                 <TableBody>
//                                     {filteredUsers.length === 0 ? (
//                                         <TableRow>
//                                             <TableCell colSpan={4} className="text-center py-8 text-gray-400">
//                                                 No users found
//                                             </TableCell>
//                                         </TableRow>
//                                     ) : (
//                                         filteredUsers.map((user) => (
//                                             <TableRow key={user._id} className="border-gray-700 hover:bg-gray-800/50">
//                                                 <TableCell>
//                                                     <div>
//                                                         <div className="font-medium text-white">
//                                                             {user.firstName} {user.lastName}
//                                                         </div>
//                                                         <div className="text-sm text-gray-400">
//                                                             {user.email}
//                                                         </div>
//                                                     </div>
//                                                 </TableCell>
//                                                 <TableCell>
//                                                     <Badge className={`${roleColors[user.role] || 'bg-gray-600/20 text-gray-400'} border-0`}>
//                                                         {user.role}
//                                                     </Badge>
//                                                 </TableCell>
//                                                 <TableCell className="text-gray-300">
//                                                     {new Date(user.createdAt).toLocaleDateString()}
//                                                 </TableCell>
//                                                 <TableCell>
//                                                     <Button
//                                                         size="sm"
//                                                         onClick={() => handleLoginAs(user._id, user.email)}
//                                                         className="bg-purple-600 hover:bg-purple-700"
//                                                         disabled={user.role === 'SUPER_ADMIN'}
//                                                     >
//                                                         <LogIn className="h-4 w-4 mr-2" />
//                                                         Login as
//                                                     </Button>
//                                                 </TableCell>
//                                             </TableRow>
//                                         ))
//                                     )}
//                                 </TableBody>
//                             </Table>
//                         </div>
//                     </CardContent>
//                 </Card>
//             </div>
//         </AppLayout>
//     );
// }




'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminUsersRedirect() {
    const router = useRouter();

    useEffect(() => {
        console.log('🔄 Redirecting to super admin users...');
        router.replace('/super-admin/users');
    }, [router]);

    return (
        <div className="min-h-screen bg-gray-900 flex items-center justify-center">
            <div className="text-white">Redirecting...</div>
        </div>
    );
}