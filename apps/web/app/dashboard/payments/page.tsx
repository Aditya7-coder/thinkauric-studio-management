'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { CreditCard, DollarSign, Calendar, Download } from 'lucide-react';
import { toast } from 'sonner';

interface Payment {
    _id: string;
    transactionId: string;
    amountCents: number;
    currency: string;
    status: string;
    productId?: {
        name: string;
        price: number;
    };
    createdAt: string;
}

export default function MemberPaymentsPage() {
    const [payments, setPayments] = useState<Payment[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchPayments();
    }, []);

    const fetchPayments = async () => {
        try {
            const response = await fetch(
                `${process.env.NEXT_PUBLIC_API_URL}/api/payments/my-payments`,
                { credentials: 'include' }
            );
            const data = await response.json();
            setPayments(data.payments || []);
        } catch (error) {
            toast.error('Failed to load payment history');
        } finally {
            setLoading(false);
        }
    };

    const formatCurrency = (cents: number) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD'
        }).format(cents / 100);
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-bold text-white">Payment History</h1>
                <p className="text-gray-400 mt-2">View all your past transactions</p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card className="bg-gray-800/30 border-gray-700">
                    <CardContent className="pt-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-400">Total Spent</p>
                                <p className="text-2xl font-bold text-white">
                                    {formatCurrency(payments
                                        .filter(p => p.status === 'SUCCESS')
                                        .reduce((sum, p) => sum + p.amountCents, 0)
                                    )}
                                </p>
                            </div>
                            <DollarSign className="h-8 w-8 text-green-500" />
                        </div>
                    </CardContent>
                </Card>

                <Card className="bg-gray-800/30 border-gray-700">
                    <CardContent className="pt-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-400">Transactions</p>
                                <p className="text-2xl font-bold text-white">{payments.length}</p>
                            </div>
                            <CreditCard className="h-8 w-8 text-blue-500" />
                        </div>
                    </CardContent>
                </Card>

                <Card className="bg-gray-800/30 border-gray-700">
                    <CardContent className="pt-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-400">Member Since</p>
                                <p className="text-lg font-bold text-white">
                                    {new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                                </p>
                            </div>
                            <Calendar className="h-8 w-8 text-purple-500" />
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Payments Table */}
            <Card className="bg-gray-800/30 border-gray-700">
                <CardHeader>
                    <div className="flex items-center justify-between">
                        <CardTitle className="text-white">Recent Transactions</CardTitle>
                        <Badge variant="outline" className="border-blue-700 text-blue-400">
                            {payments.length} total
                        </Badge>
                    </div>
                </CardHeader>
                <CardContent>
                    {loading ? (
                        <div className="text-center py-8">
                            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mx-auto"></div>
                        </div>
                    ) : payments.length === 0 ? (
                        <div className="text-center py-12">
                            <CreditCard className="h-12 w-12 mx-auto text-gray-500 mb-4" />
                            <h3 className="text-lg font-medium text-white mb-2">No payments yet</h3>
                            <p className="text-gray-400">Your payment history will appear here</p>
                        </div>
                    ) : (
                        <Table>
                            <TableHeader className="bg-gray-900/50">
                                <TableRow className="border-gray-700">
                                    <TableHead className="text-gray-400">Date</TableHead>
                                    <TableHead className="text-gray-400">Product</TableHead>
                                    <TableHead className="text-gray-400">Amount</TableHead>
                                    <TableHead className="text-gray-400">Status</TableHead>
                                    <TableHead className="text-gray-400">Transaction ID</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {payments.map((payment) => (
                                    <TableRow key={payment._id} className="border-gray-700">
                                        <TableCell className="text-white">
                                            {new Date(payment.createdAt).toLocaleDateString()}
                                        </TableCell>
                                        <TableCell className="text-gray-300">
                                            {payment.productId?.name || 'Membership'}
                                        </TableCell>
                                        <TableCell className="font-bold text-white">
                                            {formatCurrency(payment.amountCents)}
                                        </TableCell>
                                        <TableCell>
                                            <Badge className={
                                                payment.status === 'SUCCESS'
                                                    ? 'bg-green-900/30 text-green-400'
                                                    : 'bg-yellow-900/30 text-yellow-400'
                                            }>
                                                {payment.status}
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="font-mono text-sm text-gray-400">
                                            {payment.transactionId?.slice(-8)}
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}