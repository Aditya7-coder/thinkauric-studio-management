'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Download, QrCode as QrIcon, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { useAuth } from '@/context/AuthContext';

export default function MemberQRPage() {
    const { user } = useAuth();
    const [loading, setLoading] = useState(true);
    const [qrCode, setQrCode] = useState<string | null>(null);

    useEffect(() => {
        generateQRCode();
    }, []);

    const generateQRCode = async () => {
        try {
            // Simple QR code using API - you can use any QR service
            const memberId = user?._id;
            const checkInData = JSON.stringify({
                id: memberId,
                name: user?.name,
                timestamp: new Date().toISOString()
            });

            // Using QR Server API (free, no key needed)
            const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(checkInData)}`;
            setQrCode(qrUrl);
        } catch (error) {
            toast.error('Failed to generate QR code');
        } finally {
            setLoading(false);
        }
    };

    const downloadQR = () => {
        if (!qrCode) return;

        const link = document.createElement('a');
        link.href = qrCode;
        link.download = `member-qr-${user?._id}.png`;
        link.click();
        toast.success('QR code downloaded');
    };

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold text-white">My Check-in QR Code</h1>
                <p className="text-gray-400 mt-2">
                    Show this QR code at the gym to check in
                </p>
            </div>

            <Card className="bg-gray-800/30 border-gray-700">
                <CardContent className="pt-6 flex flex-col items-center py-8">
                    {loading ? (
                        <Loader2 className="h-32 w-32 animate-spin text-blue-500" />
                    ) : qrCode ? (
                        <>
                            <div className="bg-white p-4 rounded-xl mb-6">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                    src={qrCode}
                                    alt="Member QR Code"
                                    className="w-64 h-64"
                                />
                            </div>
                            <div className="text-center mb-6">
                                <p className="text-white font-medium text-lg">
                                    {user?.name}
                                </p>
                                <p className="text-gray-400 text-sm">
                                    Member ID: {user?._id?.slice(-8)}
                                </p>
                            </div>
                            <Button
                                onClick={downloadQR}
                                className="bg-blue-600 hover:bg-blue-700"
                            >
                                <Download className="h-4 w-4 mr-2" />
                                Download QR Code
                            </Button>
                        </>
                    ) : (
                        <div className="text-center py-8">
                            <QrIcon className="h-16 w-16 mx-auto text-gray-500 mb-4" />
                            <p className="text-gray-400">Failed to generate QR code</p>
                            <Button
                                onClick={generateQRCode}
                                variant="outline"
                                className="mt-4"
                            >
                                Try Again
                            </Button>
                        </div>
                    )}
                </CardContent>
            </Card>

            <Card className="bg-gray-800/30 border-gray-700">
                <CardHeader>
                    <CardTitle className="text-white">How to use</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4 text-gray-300">
                        <div className="flex gap-3">
                            <div className="bg-blue-600/20 rounded-full w-6 h-6 flex items-center justify-center text-blue-400 font-bold text-sm">1</div>
                            <p>Open this page on your phone or print your QR code</p>
                        </div>
                        <div className="flex gap-3">
                            <div className="bg-blue-600/20 rounded-full w-6 h-6 flex items-center justify-center text-blue-400 font-bold text-sm">2</div>
                            <p>Present QR code at the gym check-in counter</p>
                        </div>
                        <div className="flex gap-3">
                            <div className="bg-blue-600/20 rounded-full w-6 h-6 flex items-center justify-center text-blue-400 font-bold text-sm">3</div>
                            <p>Staff will scan your code to verify membership and check you in</p>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div >
    );
}