'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import {
    User, Shield, Building2, Users, CreditCard, Bell,
    ChevronLeft, Home, Settings as SettingsIcon, Globe, Key
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';

export default function AdminSettings() {
    const router = useRouter();
    const { user } = useAuth();

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 p-4 md:p-6 lg:p-8">
            <div className="max-w-7xl mx-auto space-y-6">
                {/* Back Button */}
                <Button variant="ghost" onClick={() => router.back()}
                    className="mb-2 text-gray-400 hover:text-white hover:bg-gray-800/50 group">
                    <ChevronLeft className="h-4 w-4 mr-2 transition-transform group-hover:-translate-x-1" />
                    Back to Dashboard
                </Button>

                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-3xl md:text-4xl font-bold text-white">Admin Settings</h1>
                        <p className="text-gray-400 mt-2">Configure system settings and preferences</p>
                    </div>
                    <Badge variant="outline" className="bg-red-600/20 text-red-400 border-red-700 px-4 py-2">
                        <Shield className="h-4 w-4 mr-2" />
                        ADMINISTRATOR
                    </Badge>
                </div>

                {/* Admin Settings Tabs */}
                <Tabs defaultValue="general" className="w-full">
                    <TabsList className="bg-gray-900/50 border border-gray-700 p-1">
                        {/* <TabsTrigger value="general" className="data-[state=active]:bg-red-600">
                            <Building2 className="h-4 w-4 mr-2" /> General
                        </TabsTrigger>
                        <TabsTrigger value="users" className="data-[state=active]:bg-red-600">
                            <Users className="h-4 w-4 mr-2" /> Users & Roles
                        </TabsTrigger>
                        <TabsTrigger value="payments" className="data-[state=active]:bg-red-600">
                            <CreditCard className="h-4 w-4 mr-2" /> Payment Settings
                        </TabsTrigger>
                        <TabsTrigger value="api" className="data-[state=active]:bg-red-600">
                            <Key className="h-4 w-4 mr-2" /> API Keys
                        </TabsTrigger> */}
                        
                        <TabsTrigger
                            value="general"
                            className="data-[state=active]:bg-red-600 data-[state=active]:text-white data-[state=inactive]:text-gray-300 data-[state=inactive]:hover:text-white data-[state=inactive]:hover:bg-gray-700"
                        >
                            <Building2 className="h-4 w-4 mr-2" /> General
                        </TabsTrigger>
                        <TabsTrigger
                            value="users"
                            className="data-[state=active]:bg-red-600 data-[state=active]:text-white data-[state=inactive]:text-gray-300 data-[state=inactive]:hover:text-white data-[state=inactive]:hover:bg-gray-700"
                        >
                            <Users className="h-4 w-4 mr-2" /> Users & Roles
                        </TabsTrigger>
                        <TabsTrigger
                            value="payments"
                            className="data-[state=active]:bg-red-600 data-[state=active]:text-white data-[state=inactive]:text-gray-300 data-[state=inactive]:hover:text-white data-[state=inactive]:hover:bg-gray-700"
                        >
                            <CreditCard className="h-4 w-4 mr-2" /> Payment Settings
                        </TabsTrigger>
                        <TabsTrigger
                            value="api"
                            className="data-[state=active]:bg-red-600 data-[state=active]:text-white data-[state=inactive]:text-gray-300 data-[state=inactive]:hover:text-white data-[state=inactive]:hover:bg-gray-700"
                        >
                            <Key className="h-4 w-4 mr-2" /> API Keys
                        </TabsTrigger>

                    </TabsList>

                    <TabsContent value="general">
                        <Card className="bg-gray-800/30 border-gray-700">
                            <CardHeader>
                                <CardTitle className="text-white">Gym Information</CardTitle>
                                <CardDescription className="text-gray-400">
                                    Manage your gym's basic information
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <p className="text-gray-300">Gym Name: Thinkauric Fitness</p>
                                <p className="text-gray-300">Address: 123 Main St, City, State</p>
                                <p className="text-gray-300">Phone: (555) 123-4567</p>
                                <Button className="bg-red-600 hover:bg-red-700">Edit Information</Button>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    <TabsContent value="users">
                        <Card className="bg-gray-800/30 border-gray-700">
                            <CardHeader>
                                <CardTitle className="text-white">Role Management</CardTitle>
                                <CardDescription className="text-gray-400">
                                    Configure user roles and permissions
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <Button className="bg-red-600 hover:bg-red-700">Manage Roles</Button>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    <TabsContent value="payments">
                        <Card className="bg-gray-800/30 border-gray-700">
                            <CardHeader>
                                <CardTitle className="text-white">Payment Gateway</CardTitle>
                                <CardDescription className="text-gray-400">
                                    Configure Authorize.net settings
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="bg-gray-900/50 p-4 rounded-lg mb-4">
                                    <p className="text-green-400">✓ Authorize.net Connected (Demo Mode)</p>
                                </div>
                                <Button className="bg-red-600 hover:bg-red-700">Configure</Button>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    <TabsContent value="api">
                        <Card className="bg-gray-800/30 border-gray-700">
                            <CardHeader>
                                <CardTitle className="text-white">API Keys</CardTitle>
                                <CardDescription className="text-gray-400">
                                    Manage Gym Door API and integrations
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <Button className="bg-red-600 hover:bg-red-700">Generate API Key</Button>
                            </CardContent>
                        </Card>
                    </TabsContent>
                </Tabs>
            </div>
        </div>
    );
}