'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { User, Mail, Phone, MapPin, Calendar, Camera } from 'lucide-react';
import AppLayout from '@/components/AppLayout';
import { useAuth } from '@/context/AuthContext';

export default function MyProfilePage() {
    const { user } = useAuth();
    const [isEditing, setIsEditing] = useState(false);

    const getInitials = (name: string) => {
        return name
            .split(' ')
            .map(word => word[0])
            .join('')
            .toUpperCase()
            .slice(0, 2);
    };

    return (

        <div className="p-6 space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-white">My Profile</h1>
                    <p className="text-gray-400 mt-1">View and manage your personal information</p>
                </div>
                <Button
                    onClick={() => setIsEditing(!isEditing)}
                    className="bg-blue-600 hover:bg-blue-700"
                >
                    {isEditing ? 'Cancel' : 'Edit Profile'}
                </Button>
            </div>

            {/* Profile Card */}
            <Card className="bg-gray-800/30 border-gray-700">
                <CardContent className="pt-6">
                    <div className="flex flex-col md:flex-row items-start gap-6">
                        {/* Avatar */}
                        <div className="relative">
                            <Avatar className="h-24 w-24 border-4 border-gray-700">
                                <AvatarImage src="" />
                                <AvatarFallback className="bg-blue-600/20 text-blue-400 text-2xl">
                                    {getInitials(user?.name || 'Member')}
                                </AvatarFallback>
                            </Avatar>
                            {isEditing && (
                                <button className="absolute bottom-0 right-0 p-1 bg-blue-600 rounded-full border-4 border-gray-800">
                                    <Camera className="h-4 w-4 text-white" />
                                </button>
                            )}
                        </div>

                        {/* Profile Info */}
                        <div className="flex-1 space-y-4 w-full">
                            {isEditing ? (
                                // Edit Mode
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <Label htmlFor="firstName">First Name</Label>
                                        <Input
                                            id="firstName"
                                            defaultValue="John"
                                            className="bg-gray-900/50 border-gray-700 text-white mt-1"
                                        />
                                    </div>
                                    <div>
                                        <Label htmlFor="lastName">Last Name</Label>
                                        <Input
                                            id="lastName"
                                            defaultValue="Doe"
                                            className="bg-gray-900/50 border-gray-700 text-white mt-1"
                                        />
                                    </div>
                                    <div>
                                        <Label htmlFor="email">Email</Label>
                                        <Input
                                            id="email"
                                            defaultValue={user?.email || ''}
                                            className="bg-gray-900/50 border-gray-700 text-white mt-1"
                                        />
                                    </div>
                                    <div>
                                        <Label htmlFor="phone">Phone</Label>
                                        <Input
                                            id="phone"
                                            defaultValue="+1 234 567 8900"
                                            className="bg-gray-900/50 border-gray-700 text-white mt-1"
                                        />
                                    </div>
                                    <div className="md:col-span-2">
                                        <Label htmlFor="address">Address</Label>
                                        <Input
                                            id="address"
                                            defaultValue="123 Main St, New York, NY 10001"
                                            className="bg-gray-900/50 border-gray-700 text-white mt-1"
                                        />
                                    </div>
                                </div>
                            ) : (
                                // View Mode
                                <div className="space-y-3">
                                    <div>
                                        <h2 className="text-2xl font-bold text-white">John Doe</h2>
                                        <p className="text-blue-400">Member since Feb 2026</p>
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                        <div className="flex items-center text-gray-300">
                                            <Mail className="h-4 w-4 mr-2 text-gray-500" />
                                            <span>{user?.email || 'john.doe@example.com'}</span>
                                        </div>
                                        <div className="flex items-center text-gray-300">
                                            <Phone className="h-4 w-4 mr-2 text-gray-500" />
                                            <span>+1 234 567 8900</span>
                                        </div>
                                        <div className="flex items-center text-gray-300 md:col-span-2">
                                            <MapPin className="h-4 w-4 mr-2 text-gray-500" />
                                            <span>123 Main St, New York, NY 10001</span>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {isEditing && (
                                <div className="flex gap-3 pt-4">
                                    <Button className="bg-green-600 hover:bg-green-700">
                                        Save Changes
                                    </Button>
                                    <Button variant="outline" className="border-gray-700 text-gray-300">
                                        Reset
                                    </Button>
                                </div>
                            )}
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Membership Details */}
            <Card className="bg-gray-800/30 border-gray-700">
                <CardHeader>
                    <CardTitle className="text-white">Membership Details</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="bg-gray-900/50 p-4 rounded-lg">
                            <p className="text-sm text-gray-400">Plan</p>
                            <p className="text-lg font-bold text-white mt-1">Monthly Premium</p>
                        </div>
                        <div className="bg-gray-900/50 p-4 rounded-lg">
                            <p className="text-sm text-gray-400">Status</p>
                            <p className="text-lg font-bold text-green-400 mt-1">Active</p>
                        </div>
                        <div className="bg-gray-900/50 p-4 rounded-lg">
                            <p className="text-sm text-gray-400">Renewal Date</p>
                            <p className="text-lg font-bold text-white mt-1">Mar 15, 2026</p>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Stats Card */}
            <Card className="bg-gray-800/30 border-gray-700">
                <CardContent className="pt-6">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                        <div>
                            <p className="text-2xl font-bold text-white">12</p>
                            <p className="text-sm text-gray-400">Classes Attended</p>
                        </div>
                        <div>
                            <p className="text-2xl font-bold text-white">3</p>
                            <p className="text-sm text-gray-400">This Week</p>
                        </div>
                        <div>
                            <p className="text-2xl font-bold text-white">85%</p>
                            <p className="text-sm text-gray-400">Attendance Rate</p>
                        </div>
                        <div>
                            <p className="text-2xl font-bold text-white">2</p>
                            <p className="text-sm text-gray-400">Upcoming Classes</p>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}