// 'use client';

// import { useState, useEffect } from 'react';
// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
// import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
// import { Badge } from '@/components/ui/badge';
// import { Activity } from 'lucide-react';

// export default function CheckinsPage() {
//     const [checkins, setCheckins] = useState([]);

//     const [loading, setLoading] = useState(true);

//     useEffect(() => {
//         fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/checkins/today`, {
//             credentials: 'include'
//         })
//             .then(res => res.json())
//             .then(data => {
//                 setCheckins(data.checkins || []);
//             })
//             .finally(() => setLoading(false));
//     }, []);

//     if (loading) {
//         return (
//             <div className="flex items-center justify-center h-64">
//                 <Activity className="animate-spin text-blue-500" />
//             </div>
//         );
//     }


//     return (
//         <div className="p-6">
//             <h1 className="text-2xl font-bold text-white mb-6">Today's Check-ins</h1>
//             <Card>
//                 <CardContent>
//                     <Table>
//                         <TableHeader>
//                             <TableRow>
//                                 <TableHead>Member</TableHead>
//                                 <TableHead>Time</TableHead>
//                                 <TableHead>Method</TableHead>
//                             </TableRow>
//                         </TableHeader>
//                         <TableBody>
//                             {checkins.length === 0 ? (
//                                 <TableRow>
//                                     <TableCell colSpan={3} className="text-center text-gray-400 py-6">
//                                         No check-ins today
//                                     </TableCell>
//                                 </TableRow>
//                             ) : (
//                                 checkins.map((c: any) => (
//                                     <TableRow key={c._id}>
//                                         <TableCell>{c.memberId?.firstName} {c.memberId?.lastName}</TableCell>
//                                         <TableCell>{new Date(c.checkinTime).toLocaleTimeString()}</TableCell>
//                                         <TableCell>
//                                             <Badge className="bg-green-600/20 text-green-400">
//                                                 {c.method}
//                                             </Badge>
//                                         </TableCell>
//                                     </TableRow>
//                                 ))
//                             )}
//                         </TableBody>
//                     </Table>
//                 </CardContent>
//             </Card>
//         </div>
//     );
// }








'use client';

import { useState, useEffect } from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    Activity,
    Calendar,
    Clock,
    UserCheck,
    QrCode,
    Smartphone,
    RefreshCw,
    Filter,
    Download,
    Loader2,
    Users
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export default function CheckinsPage() {
    const [checkins, setCheckins] = useState([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [search, setSearch] = useState('');
    const [methodFilter, setMethodFilter] = useState('all');

    const fetchCheckins = async (showRefresh = false) => {
        if (showRefresh) setRefreshing(true);

        try {
            const response = await fetch(
                `${process.env.NEXT_PUBLIC_API_URL}/api/checkins/today`,
                { credentials: 'include' }
            );
            const data = await response.json();
            setCheckins(data.checkins || []);
        } catch (error) {
            console.error('Failed to fetch checkins:', error);
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    useEffect(() => {
        fetchCheckins();
    }, []);

    const getMethodIcon = (method: string) => {
        switch (method) {
            case 'manual': return <UserCheck className="h-4 w-4 mr-1" />;
            case 'qr': return <QrCode className="h-4 w-4 mr-1" />;
            case 'api': return <Smartphone className="h-4 w-4 mr-1" />;
            default: return <Activity className="h-4 w-4 mr-1" />;
        }
    };

    const getMethodColor = (method: string) => {
        switch (method) {
            case 'manual': return 'bg-blue-600/20 text-blue-400 border-blue-700/50';
            case 'qr': return 'bg-green-600/20 text-green-400 border-green-700/50';
            case 'api': return 'bg-purple-600/20 text-purple-400 border-purple-700/50';
            default: return 'bg-gray-600/20 text-gray-400 border-gray-700/50';
        }
    };

    const filteredCheckins = checkins.filter((c: any) => {
        const matchesSearch =
            c.memberId?.firstName?.toLowerCase().includes(search.toLowerCase()) ||
            c.memberId?.lastName?.toLowerCase().includes(search.toLowerCase()) ||
            c.memberId?.email?.toLowerCase().includes(search.toLowerCase());

        const matchesMethod = methodFilter === 'all' || c.method === methodFilter;

        return matchesSearch && matchesMethod;
    });

    const stats = {
        total: checkins.length,
        manual: checkins.filter((c: any) => c.method === 'manual').length,
        qr: checkins.filter((c: any) => c.method === 'qr').length,
        api: checkins.filter((c: any) => c.method === 'api').length
    };

    if (loading) {
        return (
            <div className="min-h-[60vh] flex items-center justify-center">
                <div className="text-center">
                    <Loader2 className="h-12 w-12 animate-spin text-blue-500 mx-auto mb-4" />
                    <p className="text-gray-400">Loading check-ins...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 p-4 md:p-6 lg:p-8">
            <div className="max-w-7xl mx-auto space-y-6">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <div className="flex items-center gap-2 text-sm text-gray-400 mb-2">
                            <Activity className="h-4 w-4" />
                            <span>Admin</span>
                            <span>/</span>
                            <span className="text-white">Check-ins</span>
                        </div>
                        <h1 className="text-3xl md:text-4xl font-bold text-white">Today's Check-ins</h1>
                        <p className="text-gray-400 mt-2">
                            Monitor all member check-ins for today
                        </p>
                    </div>
                    <Button
                        variant="outline"
                        onClick={() => fetchCheckins(true)}
                        disabled={refreshing}
                        className="bg-gray-800/50 border-gray-700 text-gray-300 hover:bg-gray-700/50"
                    >
                        <RefreshCw className={`h-4 w-4 mr-2 ${refreshing ? 'animate-spin' : ''}`} />
                        {refreshing ? 'Refreshing...' : 'Refresh'}
                    </Button>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <Card className="bg-gray-800/30 border-gray-700">
                        <CardContent className="pt-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-gray-400">Total Check-ins</p>
                                    <p className="text-3xl font-bold text-white">{stats.total}</p>
                                </div>
                                <div className="p-3 bg-blue-600/20 rounded-lg">
                                    <Activity className="h-6 w-6 text-blue-400" />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="bg-gray-800/30 border-gray-700">
                        <CardContent className="pt-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-gray-400">Manual</p>
                                    <p className="text-3xl font-bold text-white">{stats.manual}</p>
                                </div>
                                <div className="p-3 bg-blue-600/20 rounded-lg">
                                    <UserCheck className="h-6 w-6 text-blue-400" />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="bg-gray-800/30 border-gray-700">
                        <CardContent className="pt-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-gray-400">QR Code</p>
                                    <p className="text-3xl font-bold text-white">{stats.qr}</p>
                                </div>
                                <div className="p-3 bg-green-600/20 rounded-lg">
                                    <QrCode className="h-6 w-6 text-green-400" />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="bg-gray-800/30 border-gray-700">
                        <CardContent className="pt-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-gray-400">API</p>
                                    <p className="text-3xl font-bold text-white">{stats.api}</p>
                                </div>
                                <div className="p-3 bg-purple-600/20 rounded-lg">
                                    <Smartphone className="h-6 w-6 text-purple-400" />
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Filters */}
                <Card className="bg-gray-800/30 border-gray-700">
                    <CardContent className="pt-6">
                        <div className="flex flex-col lg:flex-row gap-4">
                            <div className="flex-1">
                                <div className="relative">
                                    <Activity className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                                    <Input
                                        placeholder="Search by member name or email..."
                                        value={search}
                                        onChange={(e) => setSearch(e.target.value)}
                                        className="pl-10 bg-gray-900/50 border-gray-700 text-white placeholder:text-gray-500"
                                    />
                                </div>
                            </div>
                            <div className="flex gap-3">
                                <Select value={methodFilter} onValueChange={setMethodFilter}>
                                    <SelectTrigger className="w-[140px] bg-gray-900/50 border-gray-700 text-white">
                                        <SelectValue placeholder="Method" />
                                    </SelectTrigger>
                                    <SelectContent className="bg-gray-800 border-gray-700">
                                        <SelectItem value="all" className="text-white hover:bg-gray-700">All Methods</SelectItem>
                                        <SelectItem value="manual" className="text-blue-400 hover:bg-gray-700">Manual</SelectItem>
                                        <SelectItem value="qr" className="text-green-400 hover:bg-gray-700">QR Code</SelectItem>
                                        <SelectItem value="api" className="text-purple-400 hover:bg-gray-700">API</SelectItem>
                                    </SelectContent>
                                </Select>

                                <Button
                                    variant="outline"
                                    onClick={() => {
                                        setSearch('');
                                        setMethodFilter('all');
                                    }}
                                    className="bg-gray-800/50 border-gray-700 text-gray-300 hover:bg-gray-700/50"
                                >
                                    <Filter className="h-4 w-4 mr-2" />
                                    Clear
                                </Button>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Check-ins Table */}
                <Card className="bg-gray-800/30 border-gray-700">
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <div>
                                <CardTitle className="text-white">Today's Check-ins</CardTitle>
                                <p className="text-sm text-gray-400 mt-1">
                                    {filteredCheckins.length} check-in{filteredCheckins.length !== 1 ? 's' : ''} found
                                </p>
                            </div>
                            <Badge variant="outline" className="border-blue-700/50 text-blue-400">
                                <Calendar className="h-4 w-4 mr-2" />
                                {new Date().toLocaleDateString()}
                            </Badge>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="overflow-x-auto rounded-lg border border-gray-700">
                            <Table>
                                <TableHeader className="bg-gray-900/50">
                                    <TableRow className="border-gray-700 hover:bg-transparent">
                                        <TableHead className="text-gray-400 font-medium">Member</TableHead>
                                        <TableHead className="text-gray-400 font-medium">Time</TableHead>
                                        <TableHead className="text-gray-400 font-medium">Method</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {filteredCheckins.length === 0 ? (
                                        <TableRow>
                                            <TableCell colSpan={3} className="text-center py-12">
                                                <div className="flex flex-col items-center">
                                                    <Users className="h-12 w-12 text-gray-500 mb-4" />
                                                    <p className="text-gray-400 text-lg mb-2">No check-ins today</p>
                                                    <p className="text-gray-500 text-sm">
                                                        Members will appear here when they check in
                                                    </p>
                                                </div>
                                            </TableCell>
                                        </TableRow>
                                    ) : (
                                        filteredCheckins.map((c: any) => (
                                            <TableRow key={c._id} className="border-gray-700 hover:bg-gray-800/50 transition-colors">
                                                <TableCell>
                                                    <div>
                                                        <div className="font-medium text-white">
                                                            {c.memberId?.firstName} {c.memberId?.lastName}
                                                        </div>
                                                        <div className="text-sm text-gray-400">
                                                            {c.memberId?.email || 'No email'}
                                                        </div>
                                                    </div>
                                                </TableCell>
                                                <TableCell>
                                                    <div className="flex items-center text-gray-300">
                                                        <Clock className="h-4 w-4 mr-2 text-gray-500" />
                                                        {new Date(c.checkinTime).toLocaleTimeString([], {
                                                            hour: '2-digit',
                                                            minute: '2-digit',
                                                            hour12: true
                                                        })}
                                                    </div>
                                                </TableCell>
                                                <TableCell>
                                                    <Badge className={`${getMethodColor(c.method)} border flex items-center w-fit`}>
                                                        {getMethodIcon(c.method)}
                                                        {c.method?.charAt(0).toUpperCase() + c.method?.slice(1) || 'Unknown'}
                                                    </Badge>
                                                </TableCell>
                                            </TableRow>
                                        ))
                                    )}
                                </TableBody>
                            </Table>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}