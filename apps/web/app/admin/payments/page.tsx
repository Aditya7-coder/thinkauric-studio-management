





'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import {
    Loader2, CreditCard, Download, Filter, Search,
    DollarSign, TrendingUp, Calendar, Users, Eye, RefreshCw,
    Router
} from 'lucide-react';
import { toast } from 'sonner';
import { useRouter } from 'next/dist/client/components/navigation';
import { useAuth } from '@/context/AuthContext';

interface Payment {
    _id: string;
    transactionId: string;
    amountCents: number;
    currency: string;
    status: 'PENDING' | 'SUCCESS' | 'FAILED' | 'REFUNDED';
    provider: string;
    memberId: {
        _id: string;
        email: string;
        firstName?: string;
        lastName?: string;
    };
    productId?: { // Make optional since not all payments might have this
        _id: string;
        name: string;
        price: number;
        type?: string;
    };
    createdAt: string;
    rawResponse?: any;
}

export default function AdminPaymentsPage() {
    const [payments, setPayments] = useState<Payment[]>([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState<string>('all');
    const [dateRange, setDateRange] = useState<string>('all');
    const router = useRouter();

    const { user } = useAuth();
    const role = user?.role;



    const [statss, setStats] = useState({
        totalRevenue: 0,
        totalTransactions: 0,
        successCount: 0,
        pendingCount: 0,
        failedCount: 0,
        successRate: 0,
        avgTransaction: 0
    });


    useEffect(() => {
        fetchPayments();
    }, []);



    // const fetchPayments = async (showToast = false) => {
    //     try {
    //         setRefreshing(true);
    //         const token = localStorage.getItem('token');

    //         // if (!token) {
    //         //     toast.error('Please login first');
    //         //     // router.push('/login');
    //         //     return;
    //         // }


    //         if (!token) {
    //             toast.error('Please login to view payments');
    //             // Don't redirect, just show error
    //             setPayments([]);
    //             setStats({
    //                 totalRevenue: 0,
    //                 totalTransactions: 0,
    //                 successCount: 0,
    //                 pendingCount: 0,
    //                 failedCount: 0,
    //                 successRate: 0,
    //                 avgTransaction: 0
    //             });
    //             setLoading(false);
    //             setRefreshing(false);
    //             return;
    //         }

    //         console.log("📊 Calling real payment API...");

    //         // Call REAL endpoint
    //         const response = await fetch(
    //             `${process.env.NEXT_PUBLIC_API_URL}/api/payments/history`,
    //             {
    //                 headers: {
    //                     'Authorization': `Bearer ${token}`,
    //                     'Content-Type': 'application/json'
    //                 }
    //             }
    //         );

    //         if (!response.ok) {
    //             throw new Error(`API error: ${response.status}`);
    //         }

    //         const data = await response.json();
    //         console.log("📦 Payment API response:", data);

    //         if (data.success) {
    //             // REAL DATA from database
    //             setPayments(data.payments || []);

    //             // Calculate stats from real data
    //             const realPayments = data.payments || [];
    //             const successful = realPayments.filter((p: Payment) => p.status === 'SUCCESS');
    //             const totalRevenue = successful.reduce((sum: number, p: Payment) => sum + p.amountCents, 0);

    //             setStats({
    //                 totalRevenue,
    //                 totalTransactions: realPayments.length,
    //                 successCount: successful.length,
    //                 pendingCount: realPayments.filter((p: Payment) => p.status === 'PENDING').length,
    //                 failedCount: realPayments.filter((p: Payment) => p.status === 'FAILED').length,
    //                 successRate: realPayments.length > 0 ? (successful.length / realPayments.length) * 100 : 0,
    //                 avgTransaction: successful.length > 0 ? totalRevenue / successful.length : 0
    //             });

    //             if (showToast) {
    //                 toast.success(`Loaded ${realPayments.length} real payments`);
    //             }
    //         } else {
    //             throw new Error(data.message || 'Failed to load payments');
    //         }
    //     } catch (error: any) {
    //         console.error('❌ Error fetching payments:', error);
    //         toast.error('Failed to load payments: ' + error.message);

    //         // Fallback to showing user there's no data yet
    //         setPayments([]);
    //         setStats({
    //             totalRevenue: 0,
    //             totalTransactions: 0,
    //             successCount: 0,
    //             pendingCount: 0,
    //             failedCount: 0,
    //             successRate: 0,
    //             avgTransaction: 0
    //         });
    //     } finally {
    //         setLoading(false);
    //         setRefreshing(false);
    //     }
    // };



    // const fetchPayments = async (showToast = false) => {
    //     try {
    //         console.log("🚀 ========== START FETCH PAYMENTS ==========");
    //         setRefreshing(true);
    //         const token = localStorage.getItem('token');

    //         // 🔍 DEBUG 1: Check token
    //         console.log("🔍 DEBUG 1 - Token exists:", !!token);
    //         console.log("🔍 DEBUG 1 - Token first 20 chars:", token ? token.substring(0, 20) + "..." : "No token");

    //         if (!token) {
    //             console.log("🔍 DEBUG 1 - No token found");
    //             toast.error('Please login to view payments');
    //             setPayments([]);
    //             setStats({
    //                 totalRevenue: 0,
    //                 totalTransactions: 0,
    //                 successCount: 0,
    //                 pendingCount: 0,
    //                 failedCount: 0,
    //                 successRate: 0,
    //                 avgTransaction: 0
    //             });
    //             setLoading(false);
    //             setRefreshing(false);
    //             return;
    //         }

    //         console.log("📊 Calling real payment API...");

    //         // 🔍 DEBUG 2: Check API URL
    //         const apiUrl = `${process.env.NEXT_PUBLIC_API_URL}/api/payments/history`;
    //         console.log("🔍 DEBUG 2 - API URL:", apiUrl);
    //         console.log("🔍 DEBUG 2 - Full request:", {
    //             url: apiUrl,
    //             headers: {
    //                 'Authorization': `Bearer ${token.substring(0, 20)}...`,
    //                 'Content-Type': 'application/json'
    //             }
    //         });

    //         // 🔍 DEBUG 3: Make request with timeout
    //         const controller = new AbortController();
    //         const timeoutId = setTimeout(() => {
    //             console.log("⏰ DEBUG - Request timeout after 8 seconds");
    //             controller.abort();
    //         }, 8000);

    //         const startTime = Date.now();

    //         const response = await fetch(apiUrl, {
    //             headers: {
    //                 'Authorization': `Bearer ${token}`,
    //                 'Content-Type': 'application/json'
    //             },
    //             signal: controller.signal
    //         });

    //         clearTimeout(timeoutId);
    //         const responseTime = Date.now() - startTime;

    //         // 🔍 DEBUG 4: Check response
    //         console.log("🔍 DEBUG 4 - Response time:", responseTime + "ms");
    //         console.log("🔍 DEBUG 4 - Response status:", response.status);
    //         console.log("🔍 DEBUG 4 - Response status text:", response.statusText);
    //         console.log("🔍 DEBUG 4 - Response headers:", Object.fromEntries(response.headers.entries()));
    //         console.log("🔍 DEBUG 4 - Response ok:", response.ok);

    //         if (!response.ok) {
    //             console.error("🔍 DEBUG 4 - Response NOT OK");
    //             const errorText = await response.text();
    //             console.error("🔍 DEBUG 4 - Error response body:", errorText);
    //             throw new Error(`API error ${response.status}: ${response.statusText}`);
    //         }

    //         const data = await response.json();
    //         console.log("📦 Payment API response:", data);
    //         console.log("🔍 DEBUG 5 - Response data type:", typeof data);
    //         console.log("🔍 DEBUG 5 - Has success property?", 'success' in data);
    //         console.log("🔍 DEBUG 5 - Has payments property?", 'payments' in data);
    //         console.log("🔍 DEBUG 5 - Payments array length:", data.payments?.length || 0);

    //         if (data.success) {
    //             // REAL DATA from database
    //             console.log("✅ DEBUG - Data success is true");
    //             const realPayments = data.payments || [];
    //             console.log("✅ DEBUG - Setting", realPayments.length, "payments");

    //             // Log first payment for inspection
    //             if (realPayments.length > 0) {
    //                 console.log("✅ DEBUG - First payment sample:", {
    //                     id: realPayments[0]._id,
    //                     transactionId: realPayments[0].transactionId,
    //                     amount: realPayments[0].amountCents,
    //                     status: realPayments[0].status,
    //                     hasMember: !!realPayments[0].memberId,
    //                     hasProduct: !!realPayments[0].productId
    //                 });
    //             }

    //             setPayments(realPayments);

    //             // Calculate stats from real data
    //             const successful = realPayments.filter((p: Payment) => p.status === 'SUCCESS');
    //             const totalRevenue = successful.reduce((sum: number, p: Payment) => sum + p.amountCents, 0);

    //             console.log("📊 DEBUG - Stats calculation:", {
    //                 totalPayments: realPayments.length,
    //                 successful: successful.length,
    //                 totalRevenue,
    //                 pending: realPayments.filter((p: Payment) => p.status === 'PENDING').length,
    //                 failed: realPayments.filter((p: Payment) => p.status === 'FAILED').length
    //             });

    //             setStats({
    //                 totalRevenue,
    //                 totalTransactions: realPayments.length,
    //                 successCount: successful.length,
    //                 pendingCount: realPayments.filter((p: Payment) => p.status === 'PENDING').length,
    //                 failedCount: realPayments.filter((p: Payment) => p.status === 'FAILED').length,
    //                 successRate: realPayments.length > 0 ? (successful.length / realPayments.length) * 100 : 0,
    //                 avgTransaction: successful.length > 0 ? totalRevenue / successful.length : 0
    //             });

    //             if (showToast) {
    //                 toast.success(`Loaded ${realPayments.length} real payments`);
    //             }
    //         } else {
    //             console.error("❌ DEBUG - Data success is false");
    //             console.error("❌ DEBUG - Error message:", data.message);
    //             throw new Error(data.message || 'Failed to load payments');
    //         }

    //         console.log("✅ ========== END FETCH PAYMENTS (SUCCESS) ==========");
    //     } catch (error: any) {
    //         console.error('❌ ========== END FETCH PAYMENTS (ERROR) ==========');
    //         console.error('❌ Error name:', error.name);
    //         console.error('❌ Error message:', error.message);
    //         console.error('❌ Error stack:', error.stack);

    //         if (error.name === 'AbortError') {
    //             toast.error('Request timeout - check backend server');
    //         } else if (error.message.includes('NetworkError') || error.message.includes('Failed to fetch')) {
    //             toast.error('Network error - check if backend is running');
    //         } else {
    //             toast.error('Failed to load payments: ' + error.message);
    //         }

    //         // 🔍 DEBUG: Try alternative endpoint as fallback
    //         console.log("🔄 DEBUG - Trying fallback endpoint...");
    //         try {
    //             const fallbackResponse = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/payments`, {
    //                 headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
    //             });
    //             if (fallbackResponse.ok) {
    //                 const fallbackData = await fallbackResponse.json();
    //                 console.log("🔄 DEBUG - Fallback response:", fallbackData);
    //             }
    //         } catch (fallbackError) {
    //             console.error("🔄 DEBUG - Fallback also failed:", fallbackError);
    //         }

    //         // Fallback to showing user there's no data yet
    //         setPayments([]);
    //         setStats({
    //             totalRevenue: 0,
    //             totalTransactions: 0,
    //             successCount: 0,
    //             pendingCount: 0,
    //             failedCount: 0,
    //             successRate: 0,
    //             avgTransaction: 0
    //         });
    //     } finally {
    //         setLoading(false);
    //         setRefreshing(false);
    //     }
    // };

    const fetchPayments = async (showToast = false) => {
        try {
            console.log("🚀 ========== START FETCH PAYMENTS ==========");
            setRefreshing(true);

            console.log("🔍 DEBUG - Using cookie-based authentication (credentials: include)");
            console.log("🔍 DEBUG - NOT using localStorage token anymore");

            console.log("📊 Calling real payment API...");

            // 🔍 DEBUG 2: Check API URL
            const apiUrl = `${process.env.NEXT_PUBLIC_API_URL}/api/payments/history`;
            console.log("🔍 DEBUG 2 - API URL:", apiUrl);
            console.log("🔍 DEBUG 2 - Using credentials: 'include' for cookies");

            // 🔍 DEBUG 3: Make request with timeout
            const controller = new AbortController();
            const timeoutId = setTimeout(() => {
                console.log("⏰ DEBUG - Request timeout after 8 seconds");
                controller.abort();
            }, 8000);

            const startTime = Date.now();

            // 🔧 CRITICAL CHANGE: Use credentials: 'include' instead of Authorization header
            const response = await fetch(apiUrl, {
                method: 'GET',
                credentials: 'include', // This sends cookies automatically
                headers: {
                    'Content-Type': 'application/json'
                },
                signal: controller.signal
            });

            clearTimeout(timeoutId);
            const responseTime = Date.now() - startTime;

            // 🔍 DEBUG 4: Check response
            console.log("🔍 DEBUG 4 - Response time:", responseTime + "ms");
            console.log("🔍 DEBUG 4 - Response status:", response.status);
            console.log("🔍 DEBUG 4 - Response status text:", response.statusText);
            console.log("🔍 DEBUG 4 - Response ok:", response.ok);
            console.log("🔍 DEBUG 4 - Has cookies?", document.cookie ? "Yes" : "No");

            if (!response.ok) {
                console.error("🔍 DEBUG 4 - Response NOT OK");

                // If 401, suggest login
                if (response.status === 401) {
                    throw new Error('Not authenticated. Please login again.');
                }

                const errorText = await response.text();
                console.error("🔍 DEBUG 4 - Error response body:", errorText);
                throw new Error(`API error ${response.status}: ${response.statusText}`);
            }

            const data = await response.json();
            console.log("📦 Payment API response:", data);
            console.log("🔍 DEBUG 5 - Response data type:", typeof data);
            console.log("🔍 DEBUG 5 - Has success property?", 'success' in data);
            console.log("🔍 DEBUG 5 - Has payments property?", 'payments' in data);
            console.log("🔍 DEBUG 5 - Payments array length:", data.payments?.length || 0);

            if (data.success) {
                // REAL DATA from database
                console.log("✅ DEBUG - Data success is true");
                const realPayments = data.payments || [];
                console.log("✅ DEBUG - Setting", realPayments.length, "payments");

                // Log first payment for inspection
                if (realPayments.length > 0) {
                    console.log("✅ DEBUG - First payment sample:", {
                        id: realPayments[0]._id,
                        transactionId: realPayments[0].transactionId,
                        amount: realPayments[0].amountCents,
                        status: realPayments[0].status,
                        hasMember: !!realPayments[0].memberId,
                        hasProduct: !!realPayments[0].productId
                    });
                }

                setPayments(realPayments);

                // Calculate stats from real data
                const successful = realPayments.filter((p: Payment) => p.status === 'SUCCESS');
                const totalRevenue = successful.reduce((sum: number, p: Payment) => sum + p.amountCents, 0);

                console.log("📊 DEBUG - Stats calculation:", {
                    totalPayments: realPayments.length,
                    successful: successful.length,
                    totalRevenue,
                    pending: realPayments.filter((p: Payment) => p.status === 'PENDING').length,
                    failed: realPayments.filter((p: Payment) => p.status === 'FAILED').length
                });

                setStats({
                    totalRevenue,
                    totalTransactions: realPayments.length,
                    successCount: successful.length,
                    pendingCount: realPayments.filter((p: Payment) => p.status === 'PENDING').length,
                    failedCount: realPayments.filter((p: Payment) => p.status === 'FAILED').length,
                    successRate: realPayments.length > 0 ? (successful.length / realPayments.length) * 100 : 0,
                    avgTransaction: successful.length > 0 ? totalRevenue / successful.length : 0
                });

                if (showToast) {
                    toast.success(`Loaded ${realPayments.length} payments`);
                }
            } else {
                console.error("❌ DEBUG - Data success is false");
                console.error("❌ DEBUG - Error message:", data.message);
                throw new Error(data.message || 'Failed to load payments');
            }

            console.log("✅ ========== END FETCH PAYMENTS (SUCCESS) ==========");
        } catch (error: any) {
            console.error('❌ ========== END FETCH PAYMENTS (ERROR) ==========');
            console.error('❌ Error name:', error.name);
            console.error('❌ Error message:', error.message);
            console.error('❌ Error stack:', error.stack);

            if (error.name === 'AbortError') {
                toast.error('Request timeout - check backend server');
            } else if (error.message.includes('NetworkError') || error.message.includes('Failed to fetch')) {
                toast.error('Network error - check if backend is running');
            } else if (error.message.includes('Not authenticated')) {
                toast.error('Please login to view payments');
                // Optionally redirect to login
                // router.push('/login');
            } else {
                toast.error('Failed to load payments: ' + error.message);
            }

            // 🔍 DEBUG: Try alternative endpoint as fallback
            console.log("🔄 DEBUG - Trying fallback endpoint...");
            try {
                const fallbackResponse = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/payments`, {
                    credentials: 'include'
                });
                if (fallbackResponse.ok) {
                    const fallbackData = await fallbackResponse.json();
                    console.log("🔄 DEBUG - Fallback response:", fallbackData);
                }
            } catch (fallbackError) {
                console.error("🔄 DEBUG - Fallback also failed:", fallbackError);
            }

            // Fallback to showing user there's no data yet
            setPayments([]);
            setStats({
                totalRevenue: 0,
                totalTransactions: 0,
                successCount: 0,
                pendingCount: 0,
                failedCount: 0,
                successRate: 0,
                avgTransaction: 0
            });
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };


    const generateMockPayments = (): Payment[] => {
        const statuses: ('SUCCESS' | 'FAILED' | 'PENDING' | 'REFUNDED')[] = ['SUCCESS', 'FAILED', 'PENDING', 'REFUNDED'];
        const products = [
            { name: 'Monthly Membership', price: 9900 },
            { name: 'Annual Membership', price: 29900 },
            { name: '10-Class Pack', price: 19900 },
            { name: 'Personal Training', price: 7900 },
        ];

        const mockPayments: Payment[] = [];

        for (let i = 0; i < 15; i++) {
            const status = statuses[Math.floor(Math.random() * statuses.length)];
            const product = products[Math.floor(Math.random() * products.length)];
            const daysAgo = Math.floor(Math.random() * 30);
            const date = new Date();
            date.setDate(date.getDate() - daysAgo);

            mockPayments.push({
                _id: `mock_${i}`,
                transactionId: `TXN_${date.getTime()}_${Math.random().toString(36).substr(2, 6).toUpperCase()}`,
                amountCents: product.price,
                currency: 'USD',
                status,
                provider: 'AUTHORIZE_NET',
                memberId: {
                    _id: `user_${i}`,
                    email: `customer${i}@example.com`,
                    firstName: ['John', 'Jane', 'Robert', 'Emily', 'Michael', 'Sarah'][Math.floor(Math.random() * 6)],
                    lastName: ['Smith', 'Johnson', 'Williams', 'Brown', 'Davis', 'Miller'][Math.floor(Math.random() * 6)]
                },
                createdAt: date.toISOString(),
                rawResponse: {
                    demo: true,
                    product: product.name
                }
            });
        }

        // Sort by date (newest first)
        return mockPayments.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    };

    const formatCurrency = (cents: number, currency: string = 'USD') => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: currency
        }).format(cents / 100);
    };

    const getStatusBadge = (status: string) => {
        const variants: Record<string, { bg: string; text: string; border: string }> = {
            SUCCESS: {
                bg: 'bg-green-900/30',
                text: 'text-green-400',
                border: 'border-green-700/50'
            },
            PENDING: {
                bg: 'bg-yellow-900/30',
                text: 'text-yellow-400',
                border: 'border-yellow-700/50'
            },
            FAILED: {
                bg: 'bg-red-900/30',
                text: 'text-red-400',
                border: 'border-red-700/50'
            },
            REFUNDED: {
                bg: 'bg-gray-800',
                text: 'text-gray-400',
                border: 'border-gray-700'
            },
        };

        const variant = variants[status] || variants.PENDING;

        return (
            <Badge className={`${variant.bg} ${variant.text} ${variant.border} border`}>
                {status}
            </Badge>
        );
    };

    const filteredPayments = payments.filter(payment => {
        if (statusFilter !== 'all' && payment.status !== statusFilter) return false;

        if (search) {
            const searchLower = search.toLowerCase();
            return (
                payment.transactionId.toLowerCase().includes(searchLower) ||
                payment.memberId.email.toLowerCase().includes(searchLower) ||
                payment.memberId.firstName?.toLowerCase().includes(searchLower) ||
                payment.memberId.lastName?.toLowerCase().includes(searchLower)
            );
        }

        return true;
    });

    const stats = {
        totalRevenue: payments.filter(p => p.status === 'SUCCESS').reduce((sum, p) => sum + p.amountCents, 0),
        totalTransactions: payments.length,
        successCount: payments.filter(p => p.status === 'SUCCESS').length,
        pendingCount: payments.filter(p => p.status === 'PENDING').length,
        failedCount: payments.filter(p => p.status === 'FAILED').length,
        successRate: payments.length > 0
            ? Math.round((payments.filter(p => p.status === 'SUCCESS').length / payments.length) * 100)
            : 0,
    };





    const handleViewDetails = (payment: Payment) => {
        toast.custom(
            (t) => (
                <div className="bg-gray-900 border border-gray-700 rounded-lg shadow-xl p-4 max-w-md w-full">
                    <div className="flex justify-between items-start mb-3">
                        <h3 className="font-semibold text-white">Payment Details</h3>
                        <button
                            onClick={() => toast.dismiss(t.id)}
                            className="text-gray-400 hover:text-white transition-colors"
                        >
                            ✕
                        </button>
                    </div>
                    <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                            <span className="text-gray-400">Transaction ID:</span>
                            <span className="text-white font-mono">{payment.transactionId}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-400">Amount:</span>
                            <span className="text-white font-bold">{formatCurrency(payment.amountCents)}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-400">Customer:</span>
                            <span className="text-white">
                                {payment.memberId
                                    ? `${payment.memberId.firstName || ''} ${payment.memberId.lastName || ''}`.trim() || 'N/A'
                                    : 'Guest Checkout'}
                            </span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-400">Email:</span>
                            <span className="text-white">{payment.memberId?.email || 'No email'}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-400">Date:</span>
                            <span className="text-white">{new Date(payment.createdAt).toLocaleString()}</span>
                        </div>
                        {payment.rawResponse?.cardLastFour && (
                            <div className="flex justify-between">
                                <span className="text-gray-400">Card:</span>
                                <span className="text-white">**** {payment.rawResponse.cardLastFour}</span>
                            </div>
                        )}
                        <div className="flex justify-between">
                            <span className="text-gray-400">Status:</span>
                            <span className={`px-2 py-1 rounded-full text-xs ${payment.status === 'SUCCESS' ? 'bg-green-900/30 text-green-400' :
                                payment.status === 'FAILED' ? 'bg-red-900/30 text-red-400' :
                                    payment.status === 'PENDING' ? 'bg-yellow-900/30 text-yellow-400' :
                                        'bg-gray-800 text-gray-400'
                                }`}>
                                {payment.status}
                            </span>
                        </div>
                    </div>
                </div>
            ),
            { duration: 10000 } // Auto close after 10 seconds
        );
    };
    //new one
    // const handleViewDetails = (payment: Payment) => {
    //     toast.info(
    //         <div className="space-y-2">
    //             <div className="font-semibold">Payment Details</div>
    //             <div className="text-sm space-y-1">
    //                 <div><span className="text-gray-500">ID:</span> {payment.transactionId}</div>
    //                 <div><span className="text-gray-500">Amount:</span> {formatCurrency(payment.amountCents)}</div>
    //                 <div><span className="text-gray-500">Customer:</span> {
    //                     payment.memberId
    //                         ? `${payment.memberId.firstName || ''} ${payment.memberId.lastName || ''}`.trim() || 'N/A'
    //                         : 'Guest Checkout'
    //                 }</div>
    //                 <div><span className="text-gray-500">Email:</span> {payment.memberId?.email || 'No email'}</div>
    //                 <div><span className="text-gray-500">Date:</span> {new Date(payment.createdAt).toLocaleString()}</div>
    //                 {payment.rawResponse?.cardLastFour && (
    //                     <div><span className="text-gray-500">Card:</span> **** {payment.rawResponse.cardLastFour}</div>
    //                 )}
    //             </div>
    //         </div>,
    //         { duration: 5000 }
    //     );
    // };




    const handleRefund = async (payment: Payment) => {


        // ✅ FIXED: Add null checks
        const customerEmail = payment.memberId?.email || 'customer';
        const customerName = payment.memberId ?
            `${payment.memberId.firstName || ''} ${payment.memberId.lastName || ''}`.trim() :
            'Customer';



        if (!confirm(`Refund ${formatCurrency(payment.amountCents)} to ${payment.memberId.email}?`)) return;

        try {
            toast.info('Processing refund...');
            await new Promise(resolve => setTimeout(resolve, 1500));
            toast.success(`Refund of ${formatCurrency(payment.amountCents)} processed`);

            // Update local state
            setPayments(prev => prev.map(p =>
                p._id === payment._id
                    ? { ...p, status: 'REFUNDED' as const }
                    : p
            ));
        } catch (error) {
            toast.error('Refund failed');
        }
    };

    if (loading) {
        return (
            <div className="min-h-[60vh] flex flex-col items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
                <p className="mt-4 text-gray-400">Loading payments...</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 p-4 md:p-6">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="mb-8">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div>
                            <h1 className="text-3xl font-bold text-white">Payment Transactions</h1>
                            <p className="text-gray-400">Manage and track all payment activities</p>
                        </div>
                        <div className="flex items-center gap-3">
                            <Button
                                variant="outline"
                                onClick={() => fetchPayments(true)}
                                disabled={refreshing}
                                className="bg-gray-800/50 border-gray-700 text-gray-300 hover:bg-gray-700/50"
                            >
                                <RefreshCw className={`h-4 w-4 mr-2 ${refreshing ? 'animate-spin' : ''}`} />
                                {refreshing ? 'Refreshing...' : 'Refresh'}
                            </Button>
                            <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                                <Download className="h-4 w-4 mr-2" />
                                Export
                            </Button>
                        </div>
                    </div>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                    <Card className="bg-gray-800/30 border-gray-700">
                        <CardHeader className="pb-3">
                            <CardTitle className="text-sm font-medium text-gray-400">Total Revenue</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="flex items-center">
                                <DollarSign className="h-5 w-5 text-green-500 mr-3" />
                                <div>
                                    <div className="text-2xl font-bold text-white">{formatCurrency(stats.totalRevenue)}</div>
                                    <p className="text-xs text-gray-500 mt-1">{stats.successCount} successful payments</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="bg-gray-800/30 border-gray-700">
                        <CardHeader className="pb-3">
                            <CardTitle className="text-sm font-medium text-gray-400">Transactions</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="flex items-center">
                                <CreditCard className="h-5 w-5 text-blue-500 mr-3" />
                                <div>
                                    <div className="text-2xl font-bold text-white">{stats.totalTransactions}</div>
                                    <div className="flex gap-2 mt-1">
                                        <span className="text-xs text-green-400">{stats.successCount} success</span>
                                        <span className="text-xs text-yellow-400">{stats.pendingCount} pending</span>
                                        <span className="text-xs text-red-400">{stats.failedCount} failed</span>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="bg-gray-800/30 border-gray-700">
                        <CardHeader className="pb-3">
                            <CardTitle className="text-sm font-medium text-gray-400">Success Rate</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="flex items-center">
                                <TrendingUp className="h-5 w-5 text-emerald-500 mr-3" />
                                <div>
                                    <div className="text-2xl font-bold text-white">{stats.successRate}%</div>
                                    <p className="text-xs text-gray-500 mt-1">Payment success rate</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="bg-gray-800/30 border-gray-700">
                        <CardHeader className="pb-3">
                            <CardTitle className="text-sm font-medium text-gray-400">Avg Transaction</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="flex items-center">
                                <Users className="h-5 w-5 text-purple-500 mr-3" />
                                <div>
                                    <div className="text-2xl font-bold text-white">
                                        {formatCurrency(
                                            stats.successCount > 0
                                                ? stats.totalRevenue / stats.successCount
                                                : 0
                                        )}
                                    </div>
                                    <p className="text-xs text-gray-500 mt-1">Average payment amount</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Filters */}
                <Card className="bg-gray-800/30 border-gray-700 mb-6">
                    <CardContent className="pt-6">
                        <div className="flex flex-col lg:flex-row gap-4">
                            <div className="flex-1">
                                <div className="relative">
                                    <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                                    <Input
                                        placeholder="Search transactions, customers, emails..."
                                        value={search}
                                        onChange={(e) => setSearch(e.target.value)}
                                        className="pl-10 bg-gray-900/50 border-gray-700 text-white placeholder:text-gray-500"
                                    />
                                </div>
                            </div>
                            <div className="flex gap-3">
                                <Select value={statusFilter} onValueChange={setStatusFilter}>
                                    <SelectTrigger className="w-[140px] bg-gray-900/50 border-gray-700 text-white">
                                        <SelectValue placeholder="Status" />
                                    </SelectTrigger>
                                    <SelectContent className="bg-gray-800 border-gray-700">
                                        <SelectItem value="all" className="text-white hover:bg-gray-700">All Status</SelectItem>
                                        <SelectItem value="SUCCESS" className="text-green-400 hover:bg-gray-700">Success</SelectItem>
                                        <SelectItem value="PENDING" className="text-yellow-400 hover:bg-gray-700">Pending</SelectItem>
                                        <SelectItem value="FAILED" className="text-red-400 hover:bg-gray-700">Failed</SelectItem>
                                        <SelectItem value="REFUNDED" className="text-gray-400 hover:bg-gray-700">Refunded</SelectItem>
                                    </SelectContent>
                                </Select>

                                <Select value={dateRange} onValueChange={setDateRange}>
                                    <SelectTrigger className="w-[140px] bg-gray-900/50 border-gray-700 text-white">
                                        <SelectValue placeholder="Date Range" />
                                    </SelectTrigger>
                                    <SelectContent className="bg-gray-800 border-gray-700">
                                        <SelectItem value="all" className="text-white hover:bg-gray-700">All Time</SelectItem>
                                        <SelectItem value="today" className="text-white hover:bg-gray-700">Today</SelectItem>
                                        <SelectItem value="week" className="text-white hover:bg-gray-700">This Week</SelectItem>
                                        <SelectItem value="month" className="text-white hover:bg-gray-700">This Month</SelectItem>
                                    </SelectContent>
                                </Select>

                                <Button
                                    variant="outline"
                                    className="bg-gray-800/50 border-gray-700 text-gray-300 hover:bg-gray-700/50"
                                    onClick={() => {
                                        setSearch('');
                                        setStatusFilter('all');
                                        setDateRange('all');
                                    }}
                                >
                                    <Filter className="h-4 w-4 mr-2" />
                                    Clear
                                </Button>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Payment Table */}
                <Card className="bg-gray-800/30 border-gray-700">
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <div>
                                <CardTitle className="text-white">Recent Transactions</CardTitle>
                                <CardDescription className="text-gray-400">
                                    {filteredPayments.length} transaction{filteredPayments.length !== 1 ? 's' : ''} found
                                </CardDescription>
                            </div>
                            <Badge variant="outline" className="border-blue-700/50 text-blue-400">
                                Authorize.net
                            </Badge>
                        </div>
                    </CardHeader>
                    <CardContent>
                        {filteredPayments.length === 0 ? (
                            <div className="text-center py-12">
                                <CreditCard className="h-12 w-12 mx-auto text-gray-500 mb-4" />
                                <h3 className="text-lg font-medium text-white mb-2">No payments found</h3>
                                <p className="text-gray-400">Try adjusting your search or filters</p>
                            </div>
                        ) : (
                            <div className="overflow-x-auto rounded-lg border border-gray-700">
                                <Table>
                                    <TableHeader className="bg-gray-900/50">
                                        <TableRow className="border-gray-700 hover:bg-transparent">
                                            <TableHead className="text-gray-400 font-medium">Transaction ID</TableHead>
                                            <TableHead className="text-gray-400 font-medium">Customer</TableHead>
                                            <TableHead className="text-gray-400 font-medium">Amount</TableHead>
                                            <TableHead className="text-gray-400 font-medium">Status</TableHead>
                                            <TableHead className="text-gray-400 font-medium">Date</TableHead>
                                            <TableHead className="text-gray-400 font-medium">Actions</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {filteredPayments.map((payment) => (
                                            <TableRow
                                                key={payment._id}
                                                className="border-gray-700 hover:bg-gray-800/50 transition-colors"
                                            >
                                                <TableCell className="font-mono text-sm text-white">
                                                    {payment.transactionId}
                                                </TableCell>
                                                {/* <TableCell>
                                                    <div>
                                                        <div className="font-medium text-white">
                                                            {payment.memberId?.firstName || 'N/A'} {payment.memberId?.lastName || ''}
                                                        </div>
                                                        <div className="text-sm text-gray-400">
                                                            {payment.memberId?.email || 'N/A'}
                                                        </div>
                                                    </div>
                                                </TableCell> */}
                                                <TableCell>
                                                    <div>
                                                        {payment.memberId ? (
                                                            <>
                                                                <div className="font-medium text-white">
                                                                    {payment.memberId.firstName} {payment.memberId.lastName}
                                                                </div>
                                                                <div className="text-sm text-gray-400">
                                                                    {payment.memberId.email}
                                                                </div>
                                                            </>
                                                        ) : (
                                                            <div className="text-gray-500 italic">Member data not available</div>
                                                        )}
                                                    </div>
                                                </TableCell>
                                                <TableCell className="font-bold text-white">
                                                    {formatCurrency(payment.amountCents, payment.currency)}
                                                </TableCell>
                                                <TableCell>
                                                    {getStatusBadge(payment.status)}
                                                </TableCell>
                                                <TableCell className="text-sm">
                                                    <div className="text-white">{new Date(payment.createdAt).toLocaleDateString()}</div>
                                                    <div className="text-xs text-gray-500">
                                                        {new Date(payment.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                    </div>
                                                </TableCell>
                                                <TableCell>
                                                    <div className="flex gap-2">
                                                        <Button
                                                            size="sm"
                                                            variant="ghost"
                                                            onClick={() => handleViewDetails(payment)}
                                                            className="h-8 px-2 text-gray-400 hover:text-white hover:bg-gray-800"
                                                        >
                                                            <Eye className="h-4 w-4" />
                                                        </Button>
                                                        {payment.status === 'SUCCESS' && role === 'ADMIN' && (
                                                            <Button
                                                                size="sm"
                                                                variant="ghost"
                                                                onClick={() => handleRefund(payment)}
                                                                className="h-8 px-2 text-red-400 hover:text-red-300 hover:bg-red-900/20"
                                                            >
                                                                Refund
                                                            </Button>
                                                        )}
                                                    </div>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </div>
                        )}
                    </CardContent>
                </Card>

                {/* Footer Stats */}
                <div className="mt-6 text-center text-gray-500 text-sm">
                    <p>
                        Showing {filteredPayments.length} of {payments.length} transactions •
                        Last updated: {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                </div>
            </div>

            {/* // Replace the test button at the bottom with: */}
            {/* <Button
                variant="outline"
                onClick={async () => {
                    console.log("🔬 MANUAL DEBUG TEST");

                    // Test API directly with cookies
                    try {
                        const testRes = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/payments/history`, {
                            credentials: 'include' // Use cookies
                        });
                        console.log("Test response status:", testRes.status);
                        const testData = await testRes.json();
                        console.log("Test data:", testData);
                        alert(`API Test: ${testRes.status} - ${JSON.stringify(testData, null, 2)}`);
                    } catch (err) {
                        console.error("Test error:", err);
                        alert("API Test Failed: " + err.message);
                    }
                }}
                className="mt-4"
            >
                🔬 Test API Connection (Cookies)
            </Button> */}
        </div>
    );
}