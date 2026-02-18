'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Search, Shield, LogIn, Loader2, Users } from 'lucide-react';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';
import AppLayout from '@/components/AppLayout';
import { useAuth } from '@/context/AuthContext';

interface User {
    _id: string;
    firstName: string;
    lastName: string;
    email: string;
    role: string;
    createdAt: string;
}

export default function SuperAdminUsersPage() {
    const { user, logout } = useAuth();
    const router = useRouter();
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');

    useEffect(() => {
        if (user?.role === 'SUPER_ADMIN') {
            fetchUsers();
        }
    }, [user]);

    const fetchUsers = async () => {
        try {
            setLoading(true);
            const token = localStorage.getItem('token');
            const response = await fetch(
                `${process.env.NEXT_PUBLIC_API_URL}/api/admin/users`,
                {
                    credentials: 'include',
                    headers: {
                        'Authorization': `Bearer ${token}`,
                        'Content-Type': 'application/json'
                    }
                }
            );

            if (response.status === 401) {
                localStorage.removeItem('token');
                router.push('/login');
                return;
            }

            const data = await response.json();
            setUsers(Array.isArray(data) ? data : data.users || []);
        } catch (error) {
            toast.error('Failed to load users');
        } finally {
            setLoading(false);
        }
    };

    const handleLoginAs = async (userId: string, userEmail: string) => {
        try {
            const token = localStorage.getItem('token');
            const response = await fetch(
                `${process.env.NEXT_PUBLIC_API_URL}/api/admin/impersonate/${userId}`,
                {
                    method: 'POST',
                    credentials: 'include',
                    headers: {
                        'Authorization': `Bearer ${token}`,
                        'Content-Type': 'application/json'
                    }
                }
            );

            const data = await response.json();

            if (response.ok && data.token) {
                localStorage.setItem('token', data.token);
                toast.success(`Logged in as ${userEmail}`);
                router.push('/dashboard');
            }
        } catch (error) {
            toast.error('Failed to login as user');
        }
    };

    const handleLogout = async () => {
        await logout();
        router.push('/login');
    };

    const roleColors: Record<string, string> = {
        'SUPER_ADMIN': 'bg-purple-600/20 text-purple-400',
        'ADMIN': 'bg-red-600/20 text-red-400',
        'MANAGER': 'bg-amber-600/20 text-amber-400',
        'TRAINER': 'bg-green-600/20 text-green-400',
        'MEMBER': 'bg-blue-600/20 text-blue-400',
    };

    const filteredUsers = users.filter(user =>
        user.email?.toLowerCase().includes(search.toLowerCase()) ||
        user.firstName?.toLowerCase().includes(search.toLowerCase()) ||
        user.lastName?.toLowerCase().includes(search.toLowerCase())
    );

    if (loading) {
        return (
            <AppLayout
                title="User Management"
                userEmail={user?.email || ''}
                role={user?.role || 'SUPER_ADMIN'}
                onLogout={handleLogout}
            >
                <div className="min-h-[60vh] flex items-center justify-center">
                    <div className="text-center">
                        <Loader2 className="h-12 w-12 animate-spin text-blue-500 mx-auto mb-4" />
                        <p className="text-gray-400">Loading users...</p>
                    </div>
                </div>
            </AppLayout>
        );
    }

    return (
        <AppLayout
            title="User Management"
            userEmail={user?.email || ''}
            role={user?.role || 'SUPER_ADMIN'}
            onLogout={handleLogout}
        >
            <div className="space-y-6">
                <div>
                    <p className="text-gray-400">View all users across all studios</p>
                </div>

                <Card className="bg-gray-800/30 border-gray-700">
                    <CardContent className="pt-6">
                        <div className="relative">
                            <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                            <Input
                                placeholder="Search users by name or email..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="pl-10 bg-gray-900/50 border-gray-700 text-white"
                            />
                        </div>
                    </CardContent>
                </Card>

                <Card className="bg-gray-800/30 border-gray-700">
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <CardTitle className="text-white">All Users</CardTitle>
                            <Badge variant="outline" className="border-purple-700 text-purple-400">
                                <Shield className="h-4 w-4 mr-2" />
                                Super Admin
                            </Badge>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="overflow-x-auto">
                            <Table>
                                <TableHeader className="bg-gray-900/50">
                                    <TableRow className="border-gray-700">
                                        <TableHead className="text-gray-400">User</TableHead>
                                        <TableHead className="text-gray-400">Role</TableHead>
                                        <TableHead className="text-gray-400">Joined</TableHead>
                                        <TableHead className="text-gray-400">Actions</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {filteredUsers.map((user) => (
                                        <TableRow key={user._id}>
                                            <TableCell>
                                                <div>
                                                    <div className="font-medium text-white">
                                                        {user.firstName} {user.lastName}
                                                    </div>
                                                    <div className="text-sm text-gray-400">{user.email}</div>
                                                </div>
                                            </TableCell>
                                            <TableCell>
                                                <Badge className={`${roleColors[user.role]} border-0`}>
                                                    {user.role}
                                                </Badge>
                                            </TableCell>
                                            <TableCell className="text-gray-300">
                                                {new Date(user.createdAt).toLocaleDateString()}
                                            </TableCell>
                                            <TableCell>
                                                <Button
                                                    size="sm"
                                                    onClick={() => handleLoginAs(user._id, user.email)}
                                                    className="bg-purple-600 hover:bg-purple-700"
                                                    disabled={user.role === 'SUPER_ADMIN'}
                                                >
                                                    <LogIn className="h-4 w-4 mr-2" />
                                                    Login as
                                                </Button>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}