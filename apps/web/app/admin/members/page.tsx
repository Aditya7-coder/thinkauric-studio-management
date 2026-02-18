'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Search, Users, Mail, Phone, Calendar, Eye, Activity } from 'lucide-react';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';
import { useSearchParams } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

interface Member {
    _id: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    createdAt: string;
    role: string;
}

export default function AdminMembersPage() {
    const [members, setMembers] = useState<Member[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const router = useRouter();
    const searchParams = useSearchParams();
    const roleParam = searchParams.get("role");
    const { user } = useAuth();
    const role = user?.role;

    const fetchMembers = async () => {
        try {
            const response = await fetch(
                `${process.env.NEXT_PUBLIC_API_URL}/api/admin/users`,
                { credentials: 'include' }
            );

            if (!response.ok) throw new Error('Failed to fetch');

            const data = await response.json();
            console.log("API data:", data);
            // setMembers(data.members || []);
            setMembers(data);

        } catch (error) {
            toast.error('Failed to load members');
        } finally {
            setLoading(false);
        }
    };

    const handleCheckin = async (memberId: string, email: string) => {
        try {
            const response = await fetch(
                `${process.env.NEXT_PUBLIC_API_URL}/api/checkins/manual/${memberId}`,
                {
                    method: 'POST',
                    credentials: 'include',
                    headers: {
                        'Authorization': `Bearer ${localStorage.getItem('token')}`
                    }
                }
            );

            const data = await response.json();

            if (response.ok) {
                toast.success(data.message);
            } else {
                toast.error(data.message || 'Check-in failed');
            }
        } catch (error) {
            toast.error('Failed to check in member');
        }
    };

    useEffect(() => {
        fetchMembers();
    }, []);

    // const filteredMembers = members.filter(member =>
    //     member.firstName?.toLowerCase().includes(search.toLowerCase()) ||
    //     member.lastName?.toLowerCase().includes(search.toLowerCase()) ||
    //     member.email?.toLowerCase().includes(search.toLowerCase())
    // );



    // const filteredMembers = members.filter(member => {
    //     const matchesSearch =
    //         member.firstName?.toLowerCase().includes(search.toLowerCase()) ||
    //         member.lastName?.toLowerCase().includes(search.toLowerCase()) ||
    //         member.email?.toLowerCase().includes(search.toLowerCase());

    //     const matchesRole = roleParam
    //         ? member.role?.toLowerCase() === roleParam.toLowerCase()
    //         : true;

    //     return matchesSearch && matchesRole;
    // });



    let filteredMembers = members.filter(member =>
        member.firstName?.toLowerCase().includes(search.toLowerCase()) ||
        member.lastName?.toLowerCase().includes(search.toLowerCase()) ||
        member.email?.toLowerCase().includes(search.toLowerCase())
    );

    if (roleParam) {
        filteredMembers = filteredMembers.filter(
            member => member.role?.toLowerCase() === roleParam.toLowerCase()
        );
    }




    if (loading) {
        return (
            <div className="min-h-[60vh] flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 p-6">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="mb-8">
                    <div className="flex items-center gap-3 mb-2">
                        <Users className="h-8 w-8 text-blue-500" />
                        <h1 className="text-3xl font-bold text-white">{roleParam === "trainer" ? "Trainers" : "Members"}</h1>
                    </div>
                    <p className="text-gray-400">View and manage all gym members</p>
                </div>

                {/* Stats Card */}
                <Card className="bg-gray-800/30 border-gray-700 mb-6">
                    <CardContent className="pt-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-400">Total Members</p>
                                <p className="text-3xl font-bold text-white">{filteredMembers.length}</p>
                            </div>
                            <Users className="h-12 w-12 text-gray-600" />
                        </div>
                    </CardContent>
                </Card>

                {/* Search */}
                <Card className="bg-gray-800/30 border-gray-700 mb-6">
                    <CardContent className="pt-6">
                        <div className="relative">
                            <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                            <Input
                                placeholder="Search by name or email..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="pl-10 bg-gray-900/50 border-gray-700 text-white placeholder:text-gray-500"
                            />
                        </div>
                    </CardContent>
                </Card>

                {/* Members Table */}
                <Card className="bg-gray-800/30 border-gray-700">
                    <CardHeader>
                        {/* <CardTitle className="text-white">All Members</CardTitle> */}
                        <CardTitle className="text-white">
                            {roleParam === "trainer" ? "All Trainers" : "All Members"}
                        </CardTitle>

                    </CardHeader>
                    <CardContent>
                        {filteredMembers.length === 0 ? (
                            <div className="text-center py-12">
                                <Users className="h-12 w-12 mx-auto text-gray-500 mb-4" />
                                <h3 className="text-lg font-medium text-white mb-2">No members found</h3>
                                <p className="text-gray-400">Members will appear here after they sign up</p>
                            </div>
                        ) : (
                            <div className="overflow-x-auto">
                                <Table>
                                    <TableHeader className="bg-gray-900/50">
                                        <TableRow className="border-gray-700">
                                            <TableHead className="text-gray-400">Name</TableHead>
                                            <TableHead className="text-gray-400">Email</TableHead>
                                            <TableHead className="text-gray-400">Phone</TableHead>
                                            <TableHead className="text-gray-400">Joined</TableHead>
                                            <TableHead className="text-gray-400">Actions</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {filteredMembers.map((member) => (
                                            <TableRow key={member._id} className="border-gray-700 hover:bg-gray-800/50">
                                                <TableCell className="font-medium text-white">
                                                    {member.firstName} {member.lastName}
                                                </TableCell>
                                                <TableCell>
                                                    <div className="flex items-center text-gray-300">
                                                        <Mail className="h-4 w-4 mr-2" />
                                                        {member.email}
                                                    </div>
                                                </TableCell>
                                                <TableCell>
                                                    <div className="flex items-center text-gray-300">
                                                        <Phone className="h-4 w-4 mr-2" />
                                                        {member.phone || 'N/A'}
                                                    </div>
                                                </TableCell>
                                                <TableCell>
                                                    <div className="flex items-center text-gray-300">
                                                        <Calendar className="h-4 w-4 mr-2" />
                                                        {new Date(member.createdAt).toLocaleDateString()}
                                                    </div>
                                                </TableCell>
                                                <TableCell>
                                                    <div className="flex gap-2">
                                                        <Button
                                                            size="sm"
                                                            variant="ghost"
                                                            onClick={() => router.push(`/admin/members/${member._id}`)}
                                                            className="text-blue-400 hover:text-blue-300 hover:bg-blue-900/20"
                                                        >
                                                            <Eye className="h-4 w-4 mr-2" />
                                                            View
                                                        </Button>

                                                        {/* Only ADMIN can check-in */}
                                                        {role === "ADMIN" && (
                                                            <Button
                                                                size="sm"
                                                                onClick={() => handleCheckin(member._id, member.email)}
                                                                className="bg-green-600 hover:bg-green-700"
                                                            >
                                                                <Activity className="h-4 w-4 mr-2" />
                                                                Check-in
                                                            </Button>
                                                        )}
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