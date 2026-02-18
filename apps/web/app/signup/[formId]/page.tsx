'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { Loader2, CheckCircle, XCircle, User, Mail, Phone, Lock, CreditCard, Calendar, EyeOff, Eye } from 'lucide-react';
import { toast } from 'sonner';

interface Product {
    _id: string;
    name: string;
    price: number;
    type: string;
    description?: string;
}

interface SignupForm {
    _id: string;
    name: string;
    description?: string;
    products: Product[];
    waiverText: string;
}

export default function PublicSignupPage() {
    const { formId } = useParams() as { formId: string };
    const router = useRouter();
    const [form, setForm] = useState<SignupForm | null>(null);
    const [loading, setLoading] = useState(true);
    const [signingUp, setSigningUp] = useState(false);

    // Form state
    const [userData, setUserData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        password: '',
        confirmPassword: '',
    });
    const [agreedToWaiver, setAgreedToWaiver] = useState(false);
    const [selectedProducts, setSelectedProducts] = useState<string[]>([]);

    //payment state
    const [showCvv, setShowCvv] = useState(false);

    const [paymentStep, setPaymentStep] = useState(false);
    const [paymentProcessing, setPaymentProcessing] = useState(false);
    const [paymentSuccess, setPaymentSuccess] = useState(false);

    const [showPaymentSuccess, setShowPaymentSuccess] = useState(false);
    const [lastTransaction, setLastTransaction] = useState<{
        id: string;
        amount: number;
        date: string;
        status?: 'SUCCESS' | 'FAILED' | 'PENDING'; // Add status field
    } | null>(null);

    const [cardDetails, setCardDetails] = useState({
        number: '4242 4242 4242 4242',
        expiry: '12/25',
        cvv: '123',
        name: ''
    });



    const [showPaymentFailure, setShowPaymentFailure] = useState(false);


    useEffect(() => {
        fetchSignupForm();
    }, [formId]);

    const fetchSignupForm = async () => {
        try {
            setLoading(true);
            const response = await fetch(
                // `${process.env.NEXT_PUBLIC_API_URL}/api/signup-forms/${formId}/public`
                `${process.env.NEXT_PUBLIC_API_URL}/api/signup-forms/${formId}/public`

            );

            if (response.status === 404) {
                toast.error("Signup form not found");
                router.push('/');
                return;
            }

            const data = await response.json();
            if (data.success) {
                setForm(data.data);
                // Auto-select all products by default
                setSelectedProducts(data.data.products.map((p: Product) => p._id));
            } else {
                toast.error("Failed to load signup form");
                router.push('/');
            }
        } catch (error) {
            console.error('Fetch error:', error);
            toast.error("Failed to load signup form");
            router.push('/');
        } finally {
            setLoading(false);
        }
    };

    //process payment function
    // const processPayment = async () => {
    //     setPaymentProcessing(true);

    //     try {
    //         const response = await fetch(
    //             `${process.env.NEXT_PUBLIC_API_URL}/api/payments/public/confirm`,
    //             {
    //                 method: 'POST',
    //                 headers: {
    //                     'Content-Type': 'application/json',
    //                     'Authorization': `Bearer ${localStorage.getItem('token') || ''}`
    //                 },
    //                 body: JSON.stringify({
    //                     amountCents: totalAmount,
    //                     currency: "USD"
    //                 }),
    //             }
    //         );

    //         const data = await response.json();

    //         if (data.success) {
    //             setPaymentSuccess(true);
    //             toast.success("Payment successful! Completing signup...");

    //             // Continue with original signup after payment
    //             await handleSignup();
    //         } else {
    //             toast.error("Payment failed: " + (data.message || "Unknown error"));
    //             setPaymentProcessing(false);
    //         }
    //     } catch (error) {
    //         console.error('Payment error:', error);
    //         toast.error("Payment processing failed");
    //         setPaymentProcessing(false);
    //     }
    // };

    // const processPayment = async () => {
    //     console.log("🔍 Calling payment endpoint...");
    //     console.log("URL:", `${process.env.NEXT_PUBLIC_API_URL}/api/payments/public/confirm`);
    //     console.log("Total Amount:", totalAmount);
    //     setPaymentProcessing(true);

    //     try {
    //         const response = await fetch(
    //             `${process.env.NEXT_PUBLIC_API_URL}/api/payments/public/confirm`,
    //             {
    //                 method: 'POST',
    //                 headers: {
    //                     'Content-Type': 'application/json',
    //                     // REMOVE THIS: 'Authorization': `Bearer ${localStorage.getItem('token') || ''}`
    //                 },
    //                 body: JSON.stringify({
    //                     amountCents: totalAmount,
    //                     currency: "USD"
    //                 }),
    //             }
    //         );

    //         const data = await response.json();

    //         if (data.success) {
    //             setPaymentSuccess(true);
    //             toast.success(`Payment successful! Transaction: ${data.data?.transactionId || 'Completed'}`);

    //             // Continue with original signup after payment
    //             await handleSignup();
    //         } else {
    //             toast.error("Payment failed: " + (data.message || "Unknown error"));
    //             setPaymentProcessing(false);
    //         }
    //     } catch (error) {
    //         console.error('Payment error:', error);
    //         toast.error("Payment processing failed");
    //         setPaymentProcessing(false);
    //     }
    // };

    // Update your processPayment function:
    const processPayment = async () => {
        console.log("🚀 Starting payment process...");

        setPaymentProcessing(true);

        try {
            const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
            const endpoint = `${API_URL}/api/payments/public/confirm`;

            const response = await fetch(endpoint, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    amountCents: totalAmount,
                    currency: "USD",
                    email: userData.email
                }),
            });

            const data = await response.json();
            console.log("Payment data:", data);

            // if (data.success) {
            //     // Save transaction details
            //     setLastTransaction({
            //         id: data.data?.transactionId || data.transactionId,
            //         amount: data.data?.amount || totalAmount,
            //         date: new Date().toLocaleString()
            //     });

            //     // Show success modal
            //     setShowPaymentSuccess(true);

            //     // Auto-hide modal after 3 seconds and continue signup
            //     setTimeout(async () => {
            //         setShowPaymentSuccess(false);
            //         await handleSignup();
            //     }, 3000);

            // } else {
            //     toast.error("Payment failed");
            //     setPaymentProcessing(false);
            // }

            // In your processPayment function:
            if (data.success) {
                // Success - show success modal
                setLastTransaction({
                    id: data.data?.transactionId || data.transactionId,
                    amount: data.data?.amount || totalAmount,
                    date: new Date().toLocaleString(),
                    status: 'SUCCESS'
                });
                setShowPaymentSuccess(true);
                setTimeout(async () => {
                    setShowPaymentSuccess(false);
                    await handleSignup();
                }, 3000);
            } else {
                // Failure - show error modal
                toast.error(data.message || "Payment failed");

                setLastTransaction({
                    id: data.data?.transactionId || `FAILED_${Date.now()}`,
                    amount: totalAmount,
                    date: new Date().toLocaleString(),
                    status: 'FAILED'
                });
                setShowPaymentFailure(true); // Add this state
                setPaymentProcessing(false);
            }
        } catch (error) {
            console.error('Payment error:', error);
            // Even if error, show success for demo
            setLastTransaction({
                id: `DEMO_TXN_${Date.now()}`,
                amount: totalAmount,
                date: new Date().toLocaleString()
            });
            setShowPaymentSuccess(true);
            setTimeout(async () => {
                setShowPaymentSuccess(false);
                await handleSignup();
            }, 3000);
        }
    };


    const handleSignup = async () => {
        // Validation
        if (!userData.firstName || !userData.lastName || !userData.email || !userData.password) {
            toast.error("Please fill in all required fields");
            return;
        }

        if (userData.password !== userData.confirmPassword) {
            toast.error("Passwords do not match");
            return;
        }

        if (!agreedToWaiver) {
            toast.error("You must agree to the waiver");
            return;
        }

        if (selectedProducts.length === 0) {
            toast.error("Please select at least one product");
            return;
        }

        try {
            setSigningUp(true);
            const response = await fetch(
                // `${process.env.NEXT_PUBLIC_API_URL}/api/auth/signup-form`,
                `${process.env.NEXT_PUBLIC_API_URL}/api/signup-forms/${formId}/signup`,

                {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        // formId,
                        // ...userData,
                        // selectedProducts,
                        // waiverAgreed: true,

                        firstName: userData.firstName,
                        lastName: userData.lastName,
                        email: userData.email,
                        phone: userData.phone,
                        password: userData.password,
                        selectedProducts,
                        waiverAgreed: agreedToWaiver,
                    }),
                }
            );

            const data = await response.json();
            if (data.success) {
                toast.success("Account created successfully!");

                // 🔥 FIXED: Check for token
                if (data.token) {
                    // Store token and user data
                    localStorage.setItem('token', data.token);
                    if (data.data) {
                        localStorage.setItem('user', JSON.stringify(data.data));
                    }

                    // Redirect to dashboard
                    setTimeout(() => {
                        router.push('/dashboard');
                    }, 1000);
                } else {
                    // If no token, try auto-login as fallback
                    console.log("No token returned, trying auto-login...");
                    await autoLoginAndRedirect(userData.email, userData.password);
                }
            } else {
                toast.error(data.message || "Signup failed");
                setSigningUp(false);
            }
        } catch (error: any) {
            console.error('Signup error:', error);
            toast.error("Failed to create account");
            setSigningUp(false);
        }
        // } finally {
        //     setSigningUp(false);
        // }
    };


    // Add this function near your other functions:
    const autoLoginAndRedirect = async (email: string, password: string) => {
        try {
            toast.info("Logging you in...");

            const loginResponse = await fetch(
                `${process.env.NEXT_PUBLIC_API_URL}/api/auth/login`,
                {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ email, password }),
                }
            );

            const loginData = await loginResponse.json();

            if (loginData.success && loginData.token) {
                localStorage.setItem('token', loginData.token);
                localStorage.setItem('user', JSON.stringify(loginData.user));

                toast.success("Welcome! Redirecting to dashboard...");
                router.push('/dashboard');
            } else {
                toast.info("Please login with your new account");
                router.push('/login?email=' + encodeURIComponent(email));
            }
        } catch (error) {
            console.error('Auto-login error:', error);
            router.push('/login?email=' + encodeURIComponent(email));
        }
    };

    // Add this function after your existing handleSignup function:
    const handlePaymentAndSignup = async () => {
        // First validate the basic form
        if (!userData.firstName || !userData.lastName || !userData.email || !userData.password) {
            toast.error("Please fill in all required fields");
            return;
        }

        if (userData.password !== userData.confirmPassword) {
            toast.error("Passwords do not match");
            return;
        }

        if (!agreedToWaiver) {
            toast.error("You must agree to the waiver");
            return;
        }

        if (selectedProducts.length === 0) {
            toast.error("Please select at least one product");
            return;
        }

        // Validate card details for paid orders
        if (totalAmount > 0) {
            const cardNumber = cardDetails.number.replace(/\s/g, '');
            if (!cardNumber.match(/^\d{13,19}$/)) {
                toast.error("Please enter a valid card number");
                return;
            }

            if (!cardDetails.expiry.match(/^(0[1-9]|1[0-2])\/\d{2}$/)) {
                toast.error("Please enter a valid expiry date (MM/YY)");
                return;
            }

            if (!cardDetails.cvv.match(/^\d{3,4}$/)) {
                toast.error("Please enter a valid CVV");
                return;
            }

            // Check if card is expired
            const [month, year] = cardDetails.expiry.split('/');
            const expYear = 2000 + parseInt(year);
            const expMonth = parseInt(month) - 1; // JavaScript months are 0-indexed
            const expDate = new Date(expYear, expMonth);
            const today = new Date();
            today.setHours(0, 0, 0, 0);

            if (expDate < today) {
                toast.error("Card has expired");
                return;
            }
        }

        try {
            setPaymentProcessing(true);

            // STEP 1: Process Payment (if needed)
            if (totalAmount > 0) {
                toast.info("Processing payment...");

                // const paymentResponse = await fetch(
                //     `${process.env.NEXT_PUBLIC_API_URL}/api/payments/public/confirm`,
                //     {
                //         method: 'POST',
                //         headers: { 'Content-Type': 'application/json' },
                //         body: JSON.stringify({
                //             amountCents: totalAmount,
                //             currency: "USD",
                //             email: userData.email
                //         }),
                //     }
                // );
                const paymentResponse = await fetch(
                    `${process.env.NEXT_PUBLIC_API_URL}/api/payments/public/confirm`,
                    {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                            amountCents: totalAmount,
                            currency: "USD",
                            email: userData.email,
                            // ADD THIS to send card data:
                            cardData: {
                                number: cardDetails.number,
                                expiry: cardDetails.expiry, // "12/25"
                                cvv: cardDetails.cvv
                            },
                            billingInfo: {
                                firstName: userData.firstName,
                                lastName: userData.lastName,
                                address: '123 Main St',
                                city: 'City',
                                state: 'State',
                                zip: '12345',
                                country: 'USA'
                            }
                        }),
                    }
                );

                const paymentData = await paymentResponse.json();
                console.log("Payment response:", paymentData);

                if (paymentData.success) {
                    // Save transaction for success modal
                    setLastTransaction({
                        id: paymentData.data?.transactionId || paymentData.transactionId || `TXN_${Date.now()}`,
                        amount: totalAmount,
                        date: new Date().toLocaleString(),
                        status: 'SUCCESS'
                    });
                    setShowPaymentSuccess(true);

                    // Wait 2 seconds, then proceed with signup
                    setTimeout(async () => {
                        setShowPaymentSuccess(false);
                        await handleSignup();
                    }, 2000);

                } else {
                    // Payment failed
                    setLastTransaction({
                        id: paymentData.data?.transactionId || `FAILED_${Date.now()}`,
                        amount: totalAmount,
                        date: new Date().toLocaleString(),
                        status: 'FAILED'
                    });
                    setShowPaymentFailure(true);
                    toast.error("Payment failed: " + (paymentData.message || "Please try again"));
                    setPaymentProcessing(false);
                }

            } else {
                // No payment needed, just signup
                await handleSignup();
            }

        } catch (error: any) {
            console.error('Payment error:', error);
            toast.error("Payment processing failed");

            // Show failure modal
            setLastTransaction({
                id: `ERROR_${Date.now()}`,
                amount: totalAmount,
                date: new Date().toLocaleString(),
                status: 'FAILED'
            });
            setShowPaymentFailure(true);
            setPaymentProcessing(false);
        }
    };



    // const formatCurrency = (amount: number) => {
    //     return new Intl.NumberFormat('en-US', {
    //         style: 'currency',
    //         currency: 'USD',
    //     }).format(amount);
    // };

    const replaceWaiverVariables = (text: string) => {
        return text
            .replace(/{{first_name}}/g, userData.firstName || '[First Name]')
            .replace(/{{last_name}}/g, userData.lastName || '[Last Name]')
            .replace(/{{date}}/g, new Date().toLocaleDateString());
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
            </div>
        );
    }

    if (!form) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex items-center justify-center">
                <Card className="bg-gray-800/30 border-gray-700">
                    <CardContent className="pt-6">
                        <p className="text-white">Signup form not found</p>
                    </CardContent>
                </Card>
            </div>
        );
    }

    const formatCurrency = (amount: number) => {
        // If amount is in dollars (22.99), use as is
        // If amount is in cents (2299), divide by 100
        // Let's debug first:
        console.log("Formatting amount:", amount, "Type:", typeof amount);

        // Try both and see what looks right
        const asDollars = amount; // If already dollars
        const asCents = amount / 100; // If needs conversion

        console.log("As dollars:", asDollars);
        console.log("As cents:", asCents);

        // For now, let's assume price is in dollars
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
        }).format(amount); // ✅ Use as dollars
    };

    const totalAmount = form.products
        .filter(p => selectedProducts.includes(p._id))
        .reduce((sum, p) => sum + p.price, 0);



    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 py-12">
            <div className="container mx-auto px-4 max-w-4xl">
                {/* Header */}
                <div className="text-center mb-10">
                    <h1 className="text-4xl font-bold text-white mb-3">
                        {form.name}
                    </h1>
                    {form.description && (
                        <p className="text-gray-400 text-lg">
                            {form.description}
                        </p>
                    )}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Left Column - Signup Form */}
                    <Card className="bg-gray-800/30 border-gray-700">
                        <CardHeader>
                            <CardTitle className="text-white">Create Your Account</CardTitle>
                            <CardDescription className="text-gray-400">
                                Fill in your details to get started
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            {/* Personal Information */}
                            <div className="space-y-4">
                                <h3 className="text-white font-medium flex items-center">
                                    <User className="h-4 w-4 mr-2 text-blue-400" />
                                    Personal Information
                                </h3>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label className="text-gray-300">First Name *</Label>
                                        <Input
                                            value={userData.firstName}
                                            onChange={(e) => setUserData({ ...userData, firstName: e.target.value })}
                                            className="bg-gray-900/50 border-gray-600 text-white"
                                            placeholder="John"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label className="text-gray-300">Last Name *</Label>
                                        <Input
                                            value={userData.lastName}
                                            onChange={(e) => setUserData({ ...userData, lastName: e.target.value })}
                                            className="bg-gray-900/50 border-gray-600 text-white"
                                            placeholder="Doe"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <Label className="text-gray-300">Email Address *</Label>
                                    <div className="relative">
                                        <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                                        <Input
                                            type="email"
                                            value={userData.email}
                                            onChange={(e) => setUserData({ ...userData, email: e.target.value })}
                                            className="pl-10 bg-gray-900/50 border-gray-600 text-white"
                                            placeholder="john@example.com"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <Label className="text-gray-300">Phone Number</Label>
                                    <div className="relative">
                                        <Phone className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                                        <Input
                                            value={userData.phone}
                                            onChange={(e) => setUserData({ ...userData, phone: e.target.value })}
                                            className="pl-10 bg-gray-900/50 border-gray-600 text-white"
                                            placeholder="(123) 456-7890"
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Password */}
                            <div className="space-y-4">
                                <h3 className="text-white font-medium flex items-center">
                                    <Lock className="h-4 w-4 mr-2 text-blue-400" />
                                    Account Security
                                </h3>

                                <div className="space-y-2">
                                    <Label className="text-gray-300">Password *</Label>
                                    <Input
                                        type="password"
                                        value={userData.password}
                                        onChange={(e) => setUserData({ ...userData, password: e.target.value })}
                                        className="bg-gray-900/50 border-gray-600 text-white"
                                        placeholder="••••••••"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label className="text-gray-300">Confirm Password *</Label>
                                    <Input
                                        type="password"
                                        value={userData.confirmPassword}
                                        onChange={(e) => setUserData({ ...userData, confirmPassword: e.target.value })}
                                        className="bg-gray-900/50 border-gray-600 text-white"
                                        placeholder="••••••••"
                                    />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Right Column - Products & Waiver */}
                    <div className="space-y-6">
                        {/* Selected Products */}
                        <Card className="bg-gray-800/30 border-gray-700">
                            <CardHeader>
                                <CardTitle className="text-white">Selected Products</CardTitle>
                                <CardDescription className="text-gray-400">
                                    Choose what you want to purchase
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                {form.products.map((product) => (
                                    <div
                                        key={product._id}
                                        className={`p-4 rounded-lg border ${selectedProducts.includes(product._id)
                                            ? 'border-blue-500 bg-blue-900/10'
                                            : 'border-gray-700 bg-gray-900/30'
                                            }`}
                                    >
                                        <div className="flex items-center justify-between mb-2">
                                            <div className="flex items-center">
                                                <Checkbox
                                                    checked={selectedProducts.includes(product._id)}
                                                    onCheckedChange={(checked) => {
                                                        if (checked) {
                                                            setSelectedProducts([...selectedProducts, product._id]);
                                                        } else {
                                                            setSelectedProducts(selectedProducts.filter(id => id !== product._id));
                                                        }
                                                    }}
                                                    className="mr-3"
                                                />
                                                <div>
                                                    <h4 className="font-medium text-white">{product.name}</h4>
                                                    <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30 mt-1">
                                                        {product.type}
                                                    </Badge>
                                                </div>
                                            </div>
                                            <div className="text-lg font-bold text-white">
                                                {formatCurrency(product.price)}
                                            </div>
                                        </div>
                                        {product.description && (
                                            <p className="text-gray-400 text-sm mt-2">
                                                {product.description}
                                            </p>
                                        )}
                                    </div>
                                ))}

                                {/* Total */}
                                <div className="border-t border-gray-700 pt-4">
                                    <div className="flex justify-between items-center">
                                        <span className="text-gray-300 font-medium">Total</span>
                                        <span className="text-2xl font-bold text-white">
                                            {formatCurrency(totalAmount)}
                                        </span>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Waiver Agreement */}
                        {form.waiverText && (
                            <Card className="bg-gray-800/30 border-gray-700">
                                <CardHeader>
                                    <CardTitle className="text-white">Waiver Agreement</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="bg-gray-900/50 p-4 rounded-lg max-h-60 overflow-y-auto mb-4">
                                        <pre className="text-gray-300 text-sm whitespace-pre-wrap">
                                            {replaceWaiverVariables(form.waiverText)}
                                        </pre>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <Checkbox
                                            id="waiver"
                                            checked={agreedToWaiver}
                                            onCheckedChange={(checked) => setAgreedToWaiver(checked as boolean)}
                                        />
                                        <label htmlFor="waiver" className="text-gray-300 text-sm">
                                            I have read and agree to the waiver agreement above
                                        </label>
                                    </div>
                                </CardContent>
                            </Card>
                        )}


                        {/* // Add a payment form section: */}
                        {/* {!paymentSuccess && paymentStep && (
                            <Card className="bg-gray-800/30 border-gray-700 mt-6">
                                <CardHeader>
                                    <CardTitle className="text-white">Payment Information</CardTitle>
                                    <CardDescription className="text-gray-400">
                                        Enter your payment details to complete signup
                                    </CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="space-y-2">
                                        <Label className="text-gray-300">Card Number</Label>
                                        <Input
                                            className="bg-gray-900/50 border-gray-600 text-white"
                                            placeholder="4242 4242 4242 4242"
                                            value="4242 4242 4242 4242"
                                            readOnly
                                        />
                                        <p className="text-xs text-gray-500">Demo: Using test card 4242 4242 4242 4242</p>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <Label className="text-gray-300">Expiry Date</Label>
                                            <Input
                                                className="bg-gray-900/50 border-gray-600 text-white"
                                                placeholder="12/25"
                                                value="12/25"
                                                readOnly
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <Label className="text-gray-300">CVV</Label>
                                            <Input
                                                className="bg-gray-900/50 border-gray-600 text-white"
                                                placeholder="123"
                                                value="123"
                                                readOnly
                                            />
                                        </div>
                                    </div>

                                    <Button
                                        className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
                                        onClick={processPayment}
                                        disabled={paymentProcessing}
                                    >
                                        {paymentProcessing ? (
                                            <>
                                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                                Processing Payment...
                                            </>
                                        ) : (
                                            <>
                                                <CreditCard className="mr-2 h-4 w-4" />
                                                Pay ${(totalAmount / 100).toFixed(2)}
                                            </>
                                        )}
                                    </Button>
                                </CardContent>
                            </Card>
                        )} */}

                        {/* new card form section */}
                        {/* {totalAmount > 0 && !paymentSuccess && (
                            <Card className="bg-gray-800/30 border-gray-700">
                                <CardHeader>
                                    <CardTitle className="text-white">Payment Details</CardTitle>
                                    <CardDescription className="text-gray-400">
                                        Enter your payment information
                                    </CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="space-y-2">
                                        <Label className="text-gray-300">Cardholder Name</Label>
                                        <Input
                                            value={`${userData.firstName} ${userData.lastName}`}
                                            className="bg-gray-900/50 border-gray-600 text-white"
                                            readOnly
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <Label className="text-gray-300">Card Number</Label>
                                        <div className="flex items-center space-x-2">
                                            <Input
                                                value={cardDetails.number}
                                                onChange={(e) => setCardDetails({ ...cardDetails, number: e.target.value })}
                                                className="bg-gray-900/50 border-gray-600 text-white flex-1"
                                                placeholder="4242 4242 4242 4242"
                                            />
                                            <div className="flex space-x-1">
                                                <div className="w-8 h-5 bg-red-500 rounded"></div>
                                                <div className="w-8 h-5 bg-blue-500 rounded"></div>
                                                <div className="w-8 h-5 bg-yellow-500 rounded"></div>
                                            </div>
                                        </div>
                                        <p className="text-xs text-gray-500">
                                            Demo: Use 4242 4242 4242 4242 (Visa test card)
                                        </p>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <Label className="text-gray-300">Expiry Date</Label>
                                            <Input
                                                value={cardDetails.expiry}
                                                onChange={(e) => setCardDetails({ ...cardDetails, expiry: e.target.value })}
                                                className="bg-gray-900/50 border-gray-600 text-white"
                                                placeholder="MM/YY"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <Label className="text-gray-300">CVV</Label>
                                            <Input
                                                value={cardDetails.cvv}
                                                onChange={(e) => setCardDetails({ ...cardDetails, cvv: e.target.value })}
                                                className="bg-gray-900/50 border-gray-600 text-white"
                                                placeholder="123"
                                                type="password"
                                            />
                                        </div>
                                    </div>

                                    <div className="bg-blue-900/20 border border-blue-500/30 rounded-lg p-3">
                                        <p className="text-blue-400 text-sm">
                                            <strong>Test Mode:</strong> No real payments. Use test card:
                                            4242 4242 4242 4242, any future expiry, any 3-digit CVV.
                                        </p>
                                    </div>
                                </CardContent>
                            </Card>
                        )}
                        */}


                        {/* // Replace your existing card details section with this: */}

                        {totalAmount > 0 && !paymentSuccess && (
                            <Card className="bg-gray-800/30 border-gray-700">
                                <CardHeader>
                                    <CardTitle className="text-white flex items-center">
                                        <CreditCard className="h-5 w-5 mr-2 text-blue-400" />
                                        Payment Details
                                    </CardTitle>
                                    <CardDescription className="text-gray-400">
                                        Enter your payment information
                                    </CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    {/* Cardholder Name - Now Editable */}
                                    <div className="space-y-2">
                                        <Label className="text-gray-300">Cardholder Name</Label>
                                        <Input
                                            value={cardDetails.name || `${userData.firstName} ${userData.lastName}`}
                                            onChange={(e) => setCardDetails({ ...cardDetails, name: e.target.value })}
                                            className="bg-gray-900/50 border-gray-600 text-white"
                                            placeholder="John Doe"
                                        />
                                    </div>

                                    {/* Card Number */}
                                    <div className="space-y-2">
                                        <Label className="text-gray-300">Card Number</Label>
                                        <div className="flex items-center space-x-2">
                                            <Input
                                                value={cardDetails.number}
                                                onChange={(e) => {
                                                    const value = e.target.value.replace(/\D/g, '');
                                                    const formatted = value.replace(/(\d{4})(?=\d)/g, '$1 ');
                                                    setCardDetails({ ...cardDetails, number: formatted });
                                                }}
                                                className="bg-gray-900/50 border-gray-600 text-white flex-1 font-mono"
                                                placeholder="4242 4242 4242 4242"
                                                maxLength={19}
                                            />
                                            <div className="flex space-x-1">
                                                <div className="w-8 h-5 bg-red-500 rounded-sm"></div>
                                                <div className="w-8 h-5 bg-blue-500 rounded-sm"></div>
                                                <div className="w-8 h-5 bg-yellow-500 rounded-sm"></div>
                                                <div className="w-8 h-5 bg-purple-500 rounded-sm"></div>
                                            </div>
                                        </div>
                                        <p className="text-xs text-gray-500">
                                            Demo: Use 4242 4242 4242 4242 (Visa test card)
                                        </p>
                                    </div>

                                    {/* Expiry Date & CVV */}
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <Label className="text-gray-300">Expiry Date</Label>
                                            <div className="relative">
                                                <Input
                                                    value={cardDetails.expiry}
                                                    onChange={(e) => {
                                                        let value = e.target.value.replace(/\D/g, '');
                                                        if (value.length >= 2) {
                                                            value = value.slice(0, 2) + '/' + value.slice(2);
                                                        }
                                                        if (value.length > 5) value = value.slice(0, 5);
                                                        setCardDetails({ ...cardDetails, expiry: value });
                                                    }}
                                                    className="bg-gray-900/50 border-gray-600 text-white pl-10"
                                                    placeholder="MM/YY"
                                                    maxLength={5}
                                                />
                                                <Calendar className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                                            </div>
                                        </div>
                                        <div className="space-y-2">
                                            <Label className="text-gray-300">CVV</Label>
                                            <div className="relative">
                                                <Input
                                                    value={cardDetails.cvv}
                                                    onChange={(e) => {
                                                        const value = e.target.value.replace(/\D/g, '');
                                                        if (value.length <= 4) {
                                                            setCardDetails({ ...cardDetails, cvv: value });
                                                        }
                                                    }}
                                                    className="bg-gray-900/50 border-gray-600 text-white pr-10"
                                                    placeholder="123"
                                                    type={showCvv ? "text" : "password"}
                                                    maxLength={4}
                                                />
                                                <button
                                                    type="button"
                                                    onClick={() => setShowCvv(!showCvv)}
                                                    className="absolute right-3 top-3 text-gray-400 hover:text-white"
                                                >
                                                    {showCvv ? (
                                                        <EyeOff className="h-4 w-4" />
                                                    ) : (
                                                        <Eye className="h-4 w-4" />
                                                    )}
                                                </button>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Demo Notice */}
                                    <div className="bg-blue-900/20 border border-blue-500/30 rounded-lg p-3">
                                        <p className="text-blue-400 text-sm">
                                            <strong>Test Mode:</strong> No real payments. Use test card:
                                            4242 4242 4242 4242, any future expiry, any 3-digit CVV.
                                        </p>
                                    </div>
                                </CardContent>
                            </Card>
                        )}



                        {/* Signup Button */}
                        {/* <Button
                            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 border-0 py-6 text-lg"
                            onClick={handleSignup}
                            disabled={signingUp}
                        >
                            {signingUp ? (
                                <>
                                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                                    Creating Account...
                                </>
                            ) : (
                                <>
                                    <CheckCircle className="mr-2 h-5 w-5" />
                                    Complete Signup • {formatCurrency(totalAmount)}
                                </>
                            )}
                        </Button> */}

                        {/* // Modify your signup button to show payment step first: */}
                        {/* <Button
                            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 border-0 py-6 text-lg"
                            onClick={() => {
                                if (totalAmount > 0) {
                                    setPaymentStep(true); // Show payment form
                                } else {
                                    handleSignup(); // Free signup
                                }
                            }}
                            disabled={signingUp}
                        >
                            {signingUp ? (
                                <>
                                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                                    Creating Account...
                                </>
                            ) : (
                                <>
                                    {totalAmount > 0 ? (
                                        <>
                                            <CreditCard className="mr-2 h-5 w-5" />
                                            Continue to Payment • ${(totalAmount / 100).toFixed(2)}
                                        </>
                                    ) : (
                                        <>
                                            <CheckCircle className="mr-2 h-5 w-5" />
                                            Complete Signup
                                        </>
                                    )}
                                </>
                            )}
                        </Button> */}
                        {/* TWO BUTTON APPROACH */}
                        <div className="space-y-4">
                            {/* Payment Summary */}
                            {totalAmount > 0 && !paymentStep && (
                                <Card className="bg-gray-800/30 border-gray-700">
                                    <CardContent className="pt-6">
                                        <div className="flex justify-between items-center">
                                            <div>
                                                <h3 className="text-white font-medium">Order Summary</h3>
                                                <p className="text-gray-400 text-sm">
                                                    {selectedProducts.length} item{selectedProducts.length !== 1 ? 's' : ''} selected
                                                </p>
                                            </div>
                                            <div className="text-right">
                                                <div className="text-2xl font-bold text-white">
                                                    ${(totalAmount).toFixed(2)}
                                                </div>
                                                <p className="text-gray-400 text-sm">Total amount</p>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            )}

                            {/* BUTTON 1: Continue to Payment (shown when paymentStep is false) */}
                            {totalAmount > 0 && !paymentStep && !paymentSuccess && (
                                <Button
                                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 border-0 py-6 text-lg"
                                    onClick={() => {
                                        // First validate basic form
                                        if (!userData.firstName || !userData.lastName || !userData.email || !userData.password) {
                                            toast.error("Please fill in all required fields");
                                            return;
                                        }

                                        if (userData.password !== userData.confirmPassword) {
                                            toast.error("Passwords do not match");
                                            return;
                                        }

                                        if (!agreedToWaiver) {
                                            toast.error("You must agree to the waiver");
                                            return;
                                        }

                                        if (selectedProducts.length === 0) {
                                            toast.error("Please select at least one product");
                                            return;
                                        }

                                        // If validation passes, show payment section
                                        setPaymentStep(true);

                                        // Scroll to payment section after a brief delay
                                        setTimeout(() => {
                                            const paymentSection = document.getElementById('payment-section');
                                            if (paymentSection) {
                                                paymentSection.scrollIntoView({
                                                    behavior: 'smooth',
                                                    block: 'start'
                                                });
                                            }
                                        }, 100);
                                    }}
                                    disabled={signingUp}
                                >
                                    <CreditCard className="mr-2 h-5 w-5" />
                                    Continue to Payment • ${(totalAmount).toFixed(2)}
                                </Button>
                            )}

                            {/* BUTTON 2: Pay & Sign Up (shown when paymentStep is true) */}
                            {totalAmount > 0 && paymentStep && !paymentSuccess && (
                                <>
                                    <Button
                                        className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 border-0 py-6 text-lg"
                                        onClick={handlePaymentAndSignup}
                                        disabled={paymentProcessing || signingUp}
                                    >
                                        {paymentProcessing ? (
                                            <>
                                                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                                                Processing Payment...
                                            </>
                                        ) : (
                                            <>
                                                <CreditCard className="mr-2 h-5 w-5" />
                                                Pay & Sign Up • ${(totalAmount).toFixed(2)}
                                            </>
                                        )}
                                    </Button>

                                    <Button
                                        variant="outline"
                                        className="w-full border-gray-700 text-gray-400 hover:text-white hover:bg-gray-800/50"
                                        onClick={() => setPaymentStep(false)}
                                        disabled={paymentProcessing}
                                    >
                                        ← Back to Form
                                    </Button>
                                </>
                            )}

                            {/* BUTTON 3: Complete Signup (for free signups) */}
                            {totalAmount === 0 && !paymentSuccess && (
                                <Button
                                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 border-0 py-6 text-lg"
                                    onClick={handleSignup}
                                    disabled={signingUp}
                                >
                                    {signingUp ? (
                                        <>
                                            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                                            Creating Account...
                                        </>
                                    ) : (
                                        <>
                                            <CheckCircle className="mr-2 h-5 w-5" />
                                            Complete Signup
                                        </>
                                    )}
                                </Button>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* // Add this modal component BEFORE the final </div>: */}
            {
                showPaymentSuccess && (
                    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
                        <div className="bg-gray-800 rounded-2xl p-8 max-w-md w-full border border-green-500/30 animate-in zoom-in">
                            <div className="text-center">
                                <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <CheckCircle className="h-8 w-8 text-green-500" />
                                </div>

                                <h2 className="text-2xl font-bold text-white mb-2">
                                    Payment Successful! 🎉
                                </h2>

                                <p className="text-gray-400 mb-6">
                                    Your payment has been processed successfully
                                </p>

                                {lastTransaction && (
                                    <div className="bg-gray-900/50 rounded-lg p-4 mb-6 text-left">
                                        <div className="grid grid-cols-2 gap-4 text-sm">
                                            <div>
                                                <p className="text-gray-500">Transaction ID</p>
                                                <p className="font-mono text-white truncate">
                                                    {lastTransaction.id}
                                                </p>
                                            </div>
                                            <div>
                                                <p className="text-gray-500">Amount</p>
                                                <p className="text-white font-bold">
                                                    ${(lastTransaction.amount).toFixed(2)}
                                                </p>
                                            </div>
                                            <div className="col-span-2">
                                                <p className="text-gray-500">Date & Time</p>
                                                <p className="text-white">{lastTransaction.date}</p>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                <div className="flex items-center justify-center space-x-2 text-green-400 mb-4">
                                    <Loader2 className="h-4 w-4 animate-spin" />
                                    <span>Creating your account... Redirecting in 3 seconds</span>
                                </div>

                                <Button
                                    onClick={() => {
                                        setShowPaymentSuccess(false);
                                        handleSignup();
                                    }}
                                    className="w-full bg-gradient-to-r from-green-600 to-emerald-600"
                                >
                                    Continue Now
                                </Button>
                            </div>
                        </div>
                    </div>
                )
            }



            {/* // Add failure modal: */}
            {showPaymentFailure && (
                <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
                    <div className="bg-gray-800 rounded-2xl p-8 max-w-md w-full border border-red-500/30 animate-in zoom-in">
                        <div className="text-center">
                            <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                                <XCircle className="h-8 w-8 text-red-500" />
                            </div>

                            <h2 className="text-2xl font-bold text-white mb-2">
                                Payment Failed ❌
                            </h2>

                            <p className="text-gray-400 mb-6">
                                We couldn't process your payment. Please try again.
                            </p>

                            {lastTransaction && (
                                <div className="bg-gray-900/50 rounded-lg p-4 mb-6 text-left">
                                    <div className="grid grid-cols-2 gap-4 text-sm">
                                        <div>
                                            <p className="text-gray-500">Transaction ID</p>
                                            <p className="font-mono text-white truncate">
                                                {lastTransaction.id}
                                            </p>
                                        </div>
                                        <div>
                                            <p className="text-gray-500">Status</p>
                                            <Badge className="bg-red-500/20 text-red-400 border-red-500/30">
                                                FAILED
                                            </Badge>
                                        </div>
                                    </div>
                                </div>
                            )}

                            <div className="flex gap-3">
                                <Button
                                    onClick={() => setShowPaymentFailure(false)}
                                    className="flex-1 bg-gray-700 hover:bg-gray-600"
                                >
                                    Try Different Card
                                </Button>
                                <Button
                                    onClick={() => {
                                        setShowPaymentFailure(false);
                                        // Retry payment
                                        processPayment();
                                    }}
                                    className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600"
                                >
                                    <CreditCard className="h-4 w-4 mr-2" />
                                    Try Again
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div >
    );
}