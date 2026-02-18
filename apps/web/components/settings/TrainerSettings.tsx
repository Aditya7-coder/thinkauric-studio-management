'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { User, Calendar, Bell, ChevronLeft, Home, Shield, Clock } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';

export default function TrainerSettings() {
    const router = useRouter();
    const { user } = useAuth();

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 p-4 md:p-6 lg:p-8">
            <div className="max-w-7xl mx-auto space-y-6">
                <Button variant="ghost" onClick={() => router.back()}
                    className="mb-2 text-gray-400 hover:text-white hover:bg-gray-800/50 group">
                    <ChevronLeft className="h-4 w-4 mr-2 transition-transform group-hover:-translate-x-1" />
                    Back to Dashboard
                </Button>

                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-3xl md:text-4xl font-bold text-white">Trainer Settings</h1>
                        <p className="text-gray-400 mt-2">Manage your availability and preferences</p>
                    </div>
                    <Badge variant="outline" className="bg-green-600/20 text-green-400 border-green-700 px-4 py-2">
                        <Shield className="h-4 w-4 mr-2" />
                        TRAINER
                    </Badge>
                </div>

                <Tabs defaultValue="profile" className="w-full">
                    <TabsList className="bg-gray-900/50 border border-gray-700 p-1">
                        {/* <TabsTrigger value="profile" className="data-[state=active]:bg-green-600">
                            <User className="h-4 w-4 mr-2" /> Profile
                        </TabsTrigger>
                        <TabsTrigger value="availability" className="data-[state=active]:bg-green-600">
                            <Clock className="h-4 w-4 mr-2" /> Availability
                        </TabsTrigger>
                        <TabsTrigger value="notifications" className="data-[state=active]:bg-green-600">
                            <Bell className="h-4 w-4 mr-2" /> Notifications
                        </TabsTrigger> */}

                        <TabsTrigger
                            value="profile"
                            className="data-[state=active]:bg-green-600 data-[state=active]:text-white data-[state=inactive]:text-gray-300 data-[state=inactive]:hover:text-white data-[state=inactive]:hover:bg-gray-700"
                        >
                            <User className="h-4 w-4 mr-2" /> Profile
                        </TabsTrigger>
                        <TabsTrigger
                            value="availability"
                            className="data-[state=active]:bg-green-600 data-[state=active]:text-white data-[state=inactive]:text-gray-300 data-[state=inactive]:hover:text-white data-[state=inactive]:hover:bg-gray-700"
                        >
                            <Clock className="h-4 w-4 mr-2" /> Availability
                        </TabsTrigger>
                        <TabsTrigger
                            value="notifications"
                            className="data-[state=active]:bg-green-600 data-[state=active]:text-white data-[state=inactive]:text-gray-300 data-[state=inactive]:hover:text-white data-[state=inactive]:hover:bg-gray-700"
                        >
                            <Bell className="h-4 w-4 mr-2" /> Notifications
                        </TabsTrigger>

                    </TabsList>

                    <TabsContent value="profile">
                        <Card className="bg-gray-800/30 border-gray-700">
                            <CardHeader>
                                <CardTitle className="text-white">Trainer Profile</CardTitle>
                                <CardDescription className="text-gray-400">
                                    Update your professional information
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <p className="text-gray-300">Specialization: Personal Training</p>
                                <p className="text-gray-300 mt-2">Experience: 5 years</p>
                                <Button className="mt-4 bg-green-600 hover:bg-green-700">Edit Profile</Button>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    <TabsContent value="availability">
                        <Card className="bg-gray-800/30 border-gray-700">
                            <CardHeader>
                                <CardTitle className="text-white">Set Your Availability</CardTitle>
                                <CardDescription className="text-gray-400">
                                    Define your teaching hours
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <Button className="bg-green-600 hover:bg-green-700">Manage Schedule</Button>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    <TabsContent value="notifications">
                        <Card className="bg-gray-800/30 border-gray-700">
                            <CardHeader>
                                <CardTitle className="text-white">Notification Preferences</CardTitle>
                                <CardDescription className="text-gray-400">
                                    Choose how you receive class updates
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