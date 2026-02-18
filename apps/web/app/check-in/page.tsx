'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { QRCodeSVG } from 'qrcode.react';
import {
    QrCode,
    Download,
    Copy,
    CheckCircle,
    Clock,
    ArrowLeft,
    Smartphone,
    Monitor
} from 'lucide-react';
import { toast } from 'sonner';

export default function CheckInPage() {
    const router = useRouter();
    const [user, setUser] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [lastCheckIn, setLastCheckIn] = useState<string>('');

    useEffect(() => {
        fetchUserData();
        // Mock last check-in (3 days ago)
        setLastCheckIn(new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString());
    }, []);

    const fetchUserData = async () => {
        try {
            const res = await fetch('/api/auth/me', {
                credentials: 'include'
            });

            if (res.ok) {
                const data = await res.json();
                if (data.success) {
                    setUser(data.data);
                }
            }
        } catch (error) {
            console.error('Error fetching user:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleDownloadQR = () => {
        toast.success('QR code download started');
        // In real app, generate and download QR image
    };

    const handleCopyLink = () => {
        const checkinLink = `${window.location.origin}/api/checkin/${user?._id || 'demo'}`;
        navigator.clipboard.writeText(checkinLink);
        toast.success('Check-in link copied to clipboard!');
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            weekday: 'long',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
            </div>
        );
    }

    // const qrValue = user?._id
    //     ? `THINKAURIC-CHECKIN:${user._id}:${user.email}:${Date.now()}`
    //     : `THINKAURIC-CHECKIN:demo:demo@example.com:${Date.now()}`;

    const qrValue = `THINKAURIC-MEMBER:${user?._id || 'MEMBER001'}:${user?.email || 'member@example.com'}:CHECKIN:${Date.now()}:VALID-30DAYS`;

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
            {/* Header */}
            <div className="border-b border-gray-700/50 bg-gradient-to-r from-blue-900/20 via-purple-900/20 to-pink-900/20">
                <div className="container mx-auto px-6 py-8">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center">
                            <Button
                                variant="ghost"
                                className="text-gray-300 hover:text-white mr-4"
                                onClick={() => router.push('/dashboard')}
                            >
                                <ArrowLeft className="mr-2 h-4 w-4" />
                                Back to Dashboard
                            </Button>
                            <div>
                                <h1 className="text-3xl font-bold text-white mb-2">
                                    <QrCode className="inline-block mr-3 h-8 w-8 text-blue-400" />
                                    Check-in QR Code
                                </h1>
                                <p className="text-gray-400">
                                    Your personal QR code for gym access
                                </p>
                            </div>
                        </div>
                        <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
                            <CheckCircle className="h-3 w-3 mr-1" /> Active
                        </Badge>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="container mx-auto px-6 py-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left Column - QR Code */}
                    <div className="lg:col-span-2">
                        <Card className="bg-gray-800/30 border-gray-700">
                            <CardHeader>
                                <CardTitle className="text-white">Your Check-in QR Code</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="flex flex-col items-center">
                                    {/* QR Code Display */}
                                    <div className="bg-white p-8 rounded-2xl shadow-2xl mb-8">
                                        <QRCodeSVG
                                            value={qrValue}
                                            size={280}
                                            level="H"
                                            includeMargin={true}
                                            bgColor="#FFFFFF"
                                            fgColor="#000000"
                                        />
                                    </div>

                                    {/* User Info */}
                                    {/* <div className="text-center mb-8">
                                        <h3 className="text-xl font-bold text-white mb-2">
                                            {user?.name || 'Demo Member'}
                                        </h3>
                                        <p className="text-gray-400">
                                            Member ID: {user?._id?.substring(0, 8).toUpperCase() || 'DEMO1234'}
                                        </p>
                                        <p className="text-gray-400">
                                            Valid for: {user?.membership || 'Monthly Membership'}
                                        </p>
                                    </div> */}
                                    {/* // Update the user info section: */}
                                    <div className="text-center mb-8">
                                        <h3 className="text-xl font-bold text-white mb-2">
                                            {user?.firstName || 'Demo'} {user?.lastName || 'Member'}
                                        </h3>
                                        <div className="flex items-center justify-center gap-4 text-sm">
                                            <Badge className="bg-blue-500/20 text-blue-400">
                                                ID: {user?._id?.substring(0, 8).toUpperCase() || 'MEMBER001'}
                                            </Badge>
                                            <Badge className="bg-green-500/20 text-green-400">
                                                {user?.membership || 'Premium Membership'}
                                            </Badge>
                                        </div>
                                    </div>

                                    {/* Action Buttons */}
                                    <div className="flex flex-wrap gap-4 justify-center">
                                        <Button
                                            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 border-0"
                                            onClick={handleDownloadQR}
                                        >
                                            <Download className="mr-2 h-4 w-4" />
                                            Download QR
                                        </Button>
                                        <Button
                                            variant="outline"
                                            className="border-gray-600 text-gray-300 hover:bg-gray-700"
                                            onClick={handleCopyLink}
                                        >
                                            <Copy className="mr-2 h-4 w-4" />
                                            Copy Check-in Link
                                        </Button>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Instructions */}
                        <Card className="bg-gray-800/30 border-gray-700 mt-8">
                            <CardHeader>
                                <CardTitle className="text-white">How to Use</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-4">
                                    <div className="flex items-start">
                                        <div className="bg-blue-500/20 p-2 rounded-lg mr-4">
                                            <Smartphone className="h-6 w-6 text-blue-400" />
                                        </div>
                                        <div>
                                            <h4 className="font-medium text-white mb-1">Mobile Check-in</h4>
                                            <p className="text-gray-400">
                                                Show this QR code on your phone at the front desk or scanner.
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex items-start">
                                        <div className="bg-purple-500/20 p-2 rounded-lg mr-4">
                                            <Monitor className="h-6 w-6 text-purple-400" />
                                        </div>
                                        <div>
                                            <h4 className="font-medium text-white mb-1">Print & Go</h4>
                                            <p className="text-gray-400">
                                                Download and print the QR code for wallet or keychain.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Right Column - Info & History */}
                    <div className="space-y-6">
                        {/* Check-in Status */}
                        <Card className="bg-gray-800/30 border-gray-700">
                            <CardHeader>
                                <CardTitle className="text-white">Check-in Status</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-4">
                                    <div className="flex justify-between items-center">
                                        <span className="text-gray-400">Last Check-in</span>
                                        <span className="text-white">
                                            {lastCheckIn ? formatDate(lastCheckIn) : 'No check-ins yet'}
                                        </span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-gray-400">Monthly Visits</span>
                                        <Badge className="bg-green-500/20 text-green-400">12 visits</Badge>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-gray-400">Next Renewal</span>
                                        <span className="text-white flex items-center">
                                            <Clock className="h-4 w-4 mr-1" />
                                            In 15 days
                                        </span>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Quick Tips */}
                        <Card className="bg-gray-800/30 border-gray-700">
                            <CardHeader>
                                <CardTitle className="text-white">Quick Tips</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-3">
                                <div className="text-sm text-gray-400">
                                    • QR code refreshes every 24 hours for security
                                </div>
                                <div className="text-sm text-gray-400">
                                    • Ensure screen brightness is max for scanning
                                </div>
                                <div className="text-sm text-gray-400">
                                    • Contact front desk if code doesn't scan
                                </div>
                                <div className="text-sm text-gray-400">
                                    • Lost phone? Use backup check-in at front desk
                                </div>
                            </CardContent>
                        </Card>

                        {/* Emergency Contact */}
                        <Card className="bg-gray-800/30 border-gray-700">
                            <CardHeader>
                                <CardTitle className="text-white">Need Help?</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-gray-400 text-sm mb-4">
                                    Having issues with your QR code?
                                </p>
                                <Button
                                    variant="outline"
                                    className="w-full border-gray-600 text-gray-300 hover:bg-gray-700"
                                    onClick={() => router.push('/help')}
                                >
                                    Contact Support
                                </Button>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
}