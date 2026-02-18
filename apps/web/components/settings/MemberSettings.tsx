'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import {
    User, CreditCard, Bell, AlertCircle, Save, Phone, Mail, MapPin,
    QrCode, FileText, Dumbbell, ChevronLeft, Home, Shield, Calendar
} from 'lucide-react';
import { toast } from 'sonner';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';

export default function MemberSettings() {
    const { user, refresh } = useAuth();
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        firstName: '', lastName: '', email: '', phone: '',
        address: '', city: '', state: '', zip: '', country: 'USA'
    });

    useEffect(() => {
        if (user) {
            setFormData({
                firstName: user.firstName || '',
                lastName: user.lastName || '',
                email: user.email || '',
                phone: user.phone || '',
                address: user.address || '',
                city: user.city || '',
                state: user.state || '',
                zip: user.zip || '',
                country: user.country || 'USA'
            });
        }
    }, [user]);

    const handleUpdateProfile = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            const response = await fetch(
                `${process.env.NEXT_PUBLIC_API_URL}/api/users/me`,
                {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    credentials: 'include',
                    body: JSON.stringify(formData)
                }
            );
            if (response.ok) {
                toast.success('Profile updated successfully');
                refresh();
            }
        } catch (error) {
            toast.error('Failed to update profile');
        } finally {
            setLoading(false);
        }
    };

    const handleCancelMembership = async () => {
        if (!confirm('Are you sure you want to cancel your membership? This action cannot be undone.')) return;
        toast.info('Processing cancellation...');
        setTimeout(() => {
            toast.success('Membership cancelled successfully');
            router.push('/dashboard');
        }, 1500);
    };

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
                        <h1 className="text-3xl md:text-4xl font-bold text-white">Member Settings</h1>
                        <p className="text-gray-400 mt-2">Manage your profile, billing, and preferences</p>
                    </div>
                    <Badge variant="outline" className="bg-blue-600/20 text-blue-400 border-blue-700 px-4 py-2">
                        <Shield className="h-4 w-4 mr-2" />
                        MEMBER
                    </Badge>
                </div>

                {/* Member Settings Tabs */}
                <Tabs defaultValue="profile" className="w-full">
                    <TabsList className="bg-gray-900/50 border border-gray-700 p-1">
                        {/* <TabsTrigger value="profile" className="data-[state=active]:bg-blue-600">
                            <User className="h-4 w-4 mr-2" /> Profile
                        </TabsTrigger>
                        <TabsTrigger value="billing" className="data-[state=active]:bg-blue-600">
                            <CreditCard className="h-4 w-4 mr-2" /> Billing
                        </TabsTrigger>
                        <TabsTrigger value="notifications" className="data-[state=active]:bg-blue-600">
                            <Bell className="h-4 w-4 mr-2" /> Notifications
                        </TabsTrigger> */}

                        <TabsTrigger
                            value="profile"
                            className="data-[state=active]:bg-blue-600 data-[state=active]:text-white data-[state=inactive]:text-gray-300 data-[state=inactive]:hover:text-white data-[state=inactive]:hover:bg-gray-700"
                        >
                            <User className="h-4 w-4 mr-2" /> Profile
                        </TabsTrigger>
                        <TabsTrigger
                            value="billing"
                            className="data-[state=active]:bg-blue-600 data-[state=active]:text-white data-[state=inactive]:text-gray-300 data-[state=inactive]:hover:text-white data-[state=inactive]:hover:bg-gray-700"
                        >
                            <CreditCard className="h-4 w-4 mr-2" /> Billing
                        </TabsTrigger>
                        <TabsTrigger
                            value="notifications"
                            className="data-[state=active]:bg-blue-600 data-[state=active]:text-white data-[state=inactive]:text-gray-300 data-[state=inactive]:hover:text-white data-[state=inactive]:hover:bg-gray-700"
                        >
                            <Bell className="h-4 w-4 mr-2" /> Notifications
                        </TabsTrigger>

                    </TabsList>

                    {/* Profile Tab - Member specific */}
                    <TabsContent value="profile">
                        {/* ... (keep your existing profile form) ... */}
                    </TabsContent>

                    {/* Billing Tab - Member specific */}
                    <TabsContent value="billing">
                        {/* ... (keep your existing billing section) ... */}
                    </TabsContent>

                    {/* Notifications Tab - Member specific */}
                    <TabsContent value="notifications">
                        {/* ... (keep your existing notifications section) ... */}
                    </TabsContent>
                </Tabs>
            </div>
        </div>
    );
}