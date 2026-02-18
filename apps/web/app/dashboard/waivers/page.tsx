'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FileText, Calendar, Download, Eye } from 'lucide-react';
import { toast } from 'sonner';
import { Badge } from '@/components/ui/badge';

interface Waiver {
    _id: string;
    waiverText: string;
    signedAt: string;
    formName?: string;
}

export default function MemberWaiversPage() {
    const [waivers, setWaivers] = useState<Waiver[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedWaiver, setSelectedWaiver] = useState<Waiver | null>(null);

    useEffect(() => {
        fetchWaivers();
    }, []);

    const fetchWaivers = async () => {
        try {
            const response = await fetch(
                `${process.env.NEXT_PUBLIC_API_URL}/api/users/me/waivers`,
                { credentials: 'include' }
            );
            const data = await response.json();
            setWaivers(data.waivers || []);
        } catch (error) {
            toast.error('Failed to load waivers');
        } finally {
            setLoading(false);
        }
    };

    const formatDate = (date: string) => {
        return new Date(date).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold text-white">My Signed Waivers</h1>
                <p className="text-gray-400 mt-2">View all waivers you have signed</p>
            </div>

            {loading ? (
                <div className="text-center py-12">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mx-auto"></div>
                </div>
            ) : waivers.length === 0 ? (
                <Card className="bg-gray-800/30 border-gray-700">
                    <CardContent className="py-12">
                        <div className="text-center">
                            <FileText className="h-12 w-12 mx-auto text-gray-500 mb-4" />
                            <h3 className="text-lg font-medium text-white mb-2">No waivers signed</h3>
                            <p className="text-gray-400">
                                You haven't signed any waivers yet
                            </p>
                        </div>
                    </CardContent>
                </Card>
            ) : (
                <div className="space-y-4">
                    {waivers.map((waiver) => (
                        <Card key={waiver._id} className="bg-gray-800/30 border-gray-700">
                            <CardContent className="pt-6">
                                <div className="flex items-start justify-between">
                                    <div className="flex items-start gap-3">
                                        <div className="p-2 bg-blue-600/20 rounded-lg">
                                            <FileText className="h-5 w-5 text-blue-400" />
                                        </div>
                                        <div>
                                            <div className="flex items-center gap-2">
                                                <h3 className="font-medium text-white">
                                                    {waiver.formName || 'Liability Waiver'}
                                                </h3>
                                                <Badge className="bg-green-600/20 text-green-400">
                                                    Signed
                                                </Badge>
                                            </div>
                                            <div className="flex items-center gap-2 mt-1 text-sm text-gray-400">
                                                <Calendar className="h-4 w-4" />
                                                <span>Signed on {formatDate(waiver.signedAt)}</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex gap-2">
                                        <Button
                                            size="sm"
                                            variant="ghost"
                                            onClick={() => setSelectedWaiver(waiver)}
                                            className="text-blue-400 hover:text-blue-300"
                                        >
                                            <Eye className="h-4 w-4 mr-2" />
                                            View
                                        </Button>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            )}

            {/* Waiver View Modal */}
            {selectedWaiver && (
                <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
                    <Card className="bg-gray-800 border-gray-700 max-w-3xl w-full max-h-[80vh] overflow-y-auto">
                        <CardHeader>
                            <div className="flex items-center justify-between">
                                <CardTitle className="text-white">
                                    {selectedWaiver.formName || 'Liability Waiver'}
                                </CardTitle>
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => setSelectedWaiver(null)}
                                    className="text-gray-400 hover:text-white"
                                >
                                    ✕
                                </Button>
                            </div>
                            <p className="text-sm text-gray-400">
                                Signed on {formatDate(selectedWaiver.signedAt)}
                            </p>
                        </CardHeader>
                        <CardContent>
                            <div className="bg-gray-900/50 p-4 rounded-lg border border-gray-700">
                                <pre className="text-gray-300 whitespace-pre-wrap font-sans">
                                    {selectedWaiver.waiverText}
                                </pre>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            )}
        </div>
    );
}