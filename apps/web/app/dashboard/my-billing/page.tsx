'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { CreditCard, DollarSign, Calendar, Download, FileText, AlertCircle } from 'lucide-react';
import AppLayout from '@/components/AppLayout';
import { useAuth } from '@/context/AuthContext';

export default function MyBillingPage() {
    const { user } = useAuth();

    const invoices = [
        { id: 'INV-001', date: 'Feb 15, 2026', amount: '$49.99', status: 'Paid', plan: 'Monthly Membership' },
        { id: 'INV-002', date: 'Jan 15, 2026', amount: '$49.99', status: 'Paid', plan: 'Monthly Membership' },
        { id: 'INV-003', date: 'Dec 15, 2025', amount: '$49.99', status: 'Paid', plan: 'Monthly Membership' },
    ];

    return (
        
            <div className="p-6 space-y-6">
                {/* Header */}
                <div>
                    <h1 className="text-2xl font-bold text-white">My Billing</h1>
                    <p className="text-gray-400 mt-1">Manage your subscription and payment methods</p>
                </div>

                {/* Current Plan Card */}
                <Card className="bg-gradient-to-br from-blue-600/20 to-purple-600/20 border-blue-700">
                    <CardContent className="pt-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-blue-300">Current Plan</p>
                                <p className="text-2xl font-bold text-white mt-1">Monthly Membership</p>
                                <p className="text-sm text-gray-400 mt-2">$49.99 / month</p>
                            </div>
                            <div className="p-3 bg-blue-600/20 rounded-full">
                                <DollarSign className="h-6 w-6 text-blue-400" />
                            </div>
                        </div>
                        <div className="mt-4 flex gap-3">
                            <Button variant="outline" className="border-blue-700 text-blue-400 hover:bg-blue-900/20">
                                Change Plan
                            </Button>
                            <Button variant="outline" className="border-red-700 text-red-400 hover:bg-red-900/20">
                                Cancel
                            </Button>
                        </div>
                    </CardContent>
                </Card>

                {/* Payment Methods Card */}
                <Card className="bg-gray-800/30 border-gray-700">
                    <CardHeader>
                        <CardTitle className="text-white">Payment Methods</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="bg-gray-900/50 p-4 rounded-lg border border-gray-700">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <CreditCard className="h-5 w-5 text-gray-400" />
                                    <div>
                                        <p className="text-white font-medium">•••• •••• •••• 4242</p>
                                        <p className="text-sm text-gray-400">Expires 12/25</p>
                                    </div>
                                </div>
                                <Badge className="bg-green-600/20 text-green-400 border-green-700">
                                    Default
                                </Badge>
                            </div>
                        </div>
                        <Button variant="outline" className="w-full mt-4 border-gray-700 text-gray-300">
                            Add New Payment Method
                        </Button>
                    </CardContent>
                </Card>

                {/* Billing History */}
                <Card className="bg-gray-800/30 border-gray-700">
                    <CardHeader>
                        <CardTitle className="text-white">Billing History</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-3">
                            {invoices.map((invoice) => (
                                <div key={invoice.id} className="flex items-center justify-between p-3 bg-gray-900/50 rounded-lg">
                                    <div>
                                        <p className="text-white font-medium">{invoice.plan}</p>
                                        <div className="flex items-center gap-4 mt-1 text-sm text-gray-400">
                                            <span className="flex items-center gap-1">
                                                <Calendar className="h-3 w-3" />
                                                {invoice.date}
                                            </span>
                                            <span>{invoice.amount}</span>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Badge className="bg-green-600/20 text-green-400 border-green-700">
                                            {invoice.status}
                                        </Badge>
                                        <Button size="sm" variant="ghost" className="text-blue-400">
                                            <Download className="h-4 w-4" />
                                        </Button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                {/* Coming Soon Message */}
                <Card className="bg-gray-800/30 border-gray-700">
                    <CardContent className="pt-6 text-center py-6">
                        <FileText className="h-8 w-8 text-gray-500 mx-auto mb-2" />
                        <p className="text-gray-400">Payment history and receipts will be available here</p>
                    </CardContent>
                </Card>
            </div>
    
    );
}