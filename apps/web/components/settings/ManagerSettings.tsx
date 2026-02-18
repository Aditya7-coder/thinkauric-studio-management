'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import {
    User, Users, Bell, ChevronLeft, Home, Shield,
    BarChart, Calendar, Settings as SettingsIcon
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';

export default function ManagerSettings() {
    const router = useRouter();
    const { user } = useAuth();

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 p-4 md:p-6 lg:p-8">
            <div className="max-w-7xl mx-auto space-y-6">
                {/* Back Button */}
                <Button
                    variant="ghost"
                    onClick={() => router.back()}
                    className="mb-2 text-gray-400 hover:text-white hover:bg-gray-800/50 group"
                >
                    <ChevronLeft className="h-4 w-4 mr-2 transition-transform group-hover:-translate-x-1" />
                    Back to Dashboard
                </Button>

                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <div className="flex items-center gap-2 text-sm text-gray-400 mb-2">
                            <Home className="h-4 w-4" />
                            <span>Dashboard</span>
                            <span>/</span>
                            <span className="text-white">Settings</span>
                        </div>
                        <h1 className="text-3xl md:text-4xl font-bold text-white">Manager Settings</h1>
                        <p className="text-gray-400 mt-2">Manage your team and operational preferences</p>
                    </div>
                    <Badge variant="outline" className="bg-amber-600/20 text-amber-400 border-amber-700 px-4 py-2">
                        <Shield className="h-4 w-4 mr-2" />
                        MANAGER
                    </Badge>
                </div>

                {/* Manager Settings Tabs - NO BILLING TAB */}
                <Tabs defaultValue="profile" className="w-full">
                    <TabsList className="bg-gray-900/50 border border-gray-700 p-1">
                        <TabsList className="bg-gray-900/50 border border-gray-700 p-1">
                            <TabsTrigger
                                value="profile"
                                className="data-[state=active]:bg-amber-600 data-[state=active]:text-white data-[state=inactive]:text-gray-300 data-[state=inactive]:hover:text-white data-[state=inactive]:hover:bg-gray-700"
                            >
                                <User className="h-4 w-4 mr-2" /> Profile
                            </TabsTrigger>
                            <TabsTrigger
                                value="team"
                                className="data-[state=active]:bg-amber-600 data-[state=active]:text-white data-[state=inactive]:text-gray-300 data-[state=inactive]:hover:text-white data-[state=inactive]:hover:bg-gray-700"
                            >
                                <Users className="h-4 w-4 mr-2" /> Team
                            </TabsTrigger>
                            <TabsTrigger
                                value="schedule"
                                className="data-[state=active]:bg-amber-600 data-[state=active]:text-white data-[state=inactive]:text-gray-300 data-[state=inactive]:hover:text-white data-[state=inactive]:hover:bg-gray-700"
                            >
                                <Calendar className="h-4 w-4 mr-2" /> Schedule
                            </TabsTrigger>
                            <TabsTrigger
                                value="reports"
                                className="data-[state=active]:bg-amber-600 data-[state=active]:text-white data-[state=inactive]:text-gray-300 data-[state=inactive]:hover:text-white data-[state=inactive]:hover:bg-gray-700"
                            >
                                <BarChart className="h-4 w-4 mr-2" /> Reports
                            </TabsTrigger>
                            <TabsTrigger
                                value="notifications"
                                className="data-[state=active]:bg-amber-600 data-[state=active]:text-white data-[state=inactive]:text-gray-300 data-[state=inactive]:hover:text-white data-[state=inactive]:hover:bg-gray-700"
                            >
                                <Bell className="h-4 w-4 mr-2" /> Notifications
                            </TabsTrigger>
                        </TabsList>
                    </TabsList>

                    {/* Profile Tab */}
                    <TabsContent value="profile">
                        <Card className="bg-gray-800/30 border-gray-700">
                            <CardHeader>
                                <CardTitle className="text-white">Personal Information</CardTitle>
                                <CardDescription className="text-gray-400">
                                    Update your profile details
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-4">
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <p className="text-sm text-gray-400">Name</p>
                                            <p className="text-white font-medium">{user?.firstName} {user?.lastName}</p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-gray-400">Email</p>
                                            <p className="text-white font-medium">{user?.email}</p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-gray-400">Phone</p>
                                            <p className="text-white font-medium">{user?.phone || 'Not set'}</p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-gray-400">Role</p>
                                            <p className="text-white font-medium">Manager</p>
                                        </div>
                                    </div>
                                    <Button className="bg-amber-600 hover:bg-amber-700">
                                        Edit Profile
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    {/* Team Management Tab - Manager specific */}
                    <TabsContent value="team">
                        <Card className="bg-gray-800/30 border-gray-700">
                            <CardHeader>
                                <CardTitle className="text-white">Team Management</CardTitle>
                                <CardDescription className="text-gray-400">
                                    View and manage trainers and staff
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="bg-gray-900/50 p-4 rounded-lg mb-4">
                                    <p className="text-amber-400">⚠️ View Only Access</p>
                                    <p className="text-sm text-gray-400 mt-1">
                                        Managers can view team members but cannot invite or remove users
                                    </p>
                                </div>
                                <Button variant="outline" className="border-amber-700 text-amber-400">
                                    View Team Members
                                </Button>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    {/* Schedule Tab */}
                    <TabsContent value="schedule">
                        <Card className="bg-gray-800/30 border-gray-700">
                            <CardHeader>
                                <CardTitle className="text-white">Class Schedule</CardTitle>
                                <CardDescription className="text-gray-400">
                                    View and manage class schedules
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <Button className="bg-amber-600 hover:bg-amber-700">
                                    Manage Schedule
                                </Button>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    {/* Reports Tab */}
                    <TabsContent value="reports">
                        <Card className="bg-gray-800/30 border-gray-700">
                            <CardHeader>
                                <CardTitle className="text-white">Reports & Analytics</CardTitle>
                                <CardDescription className="text-gray-400">
                                    View membership and revenue reports
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <Button className="bg-amber-600 hover:bg-amber-700">
                                    View Reports
                                </Button>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    {/* Notifications Tab */}
                    <TabsContent value="notifications">
                        <Card className="bg-gray-800/30 border-gray-700">
                            <CardHeader>
                                <CardTitle className="text-white">Notification Preferences</CardTitle>
                                <CardDescription className="text-gray-400">
                                    Manage how you receive updates
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <p className="text-gray-400">Coming soon...</p>
                            </CardContent>
                        </Card>
                    </TabsContent>
                </Tabs>
            </div>
        </div>
    );
}