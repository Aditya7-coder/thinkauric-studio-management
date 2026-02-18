// "use client";

// import { useEffect, useState } from "react";
// import { useRouter } from "next/navigation";
// import { api } from "@/lib/api";
// import { useAuth } from "@/context/AuthContext";


// export default function LoginPage() {
//     const [email, setEmail] = useState("");
//     const [password, setPassword] = useState("");
//     const [show, setShow] = useState(false);
//     const router = useRouter();
//     const { refresh } = useAuth();

//     useEffect(() => {
//         api("/api/auth/me", "GET")
//             .then(() => {
//                 // already logged in
//                 router.replace("/dashboard");
//             })
//             .catch(() => {
//                 // not logged in → stay on login
//             });
//     }, [router]);


//     const submit = async () => {
//         try {
//             await api("/api/auth/login", "POST", { email, password });
//             await refresh();
//             router.push("/dashboard");
//         } catch (err: any) {
//             alert(err.message);
//         }
//     };

//     return (
//         <div className="h-screen flex items-center justify-center">
//             <div className="bg-white p-6 rounded shadow w-80">
//                 <h1 className="text-xl mb-4">Login</h1>
//                 <input
//                     className="border w-full mb-2 p-2"
//                     placeholder="Email"
//                     onChange={(e) => setEmail(e.target.value)}
//                 />
//                 <input
//                     className="border w-full mb-2 p-2"
//                     type={show ? "text" : "password"}
//                     placeholder="Password"
//                     onChange={(e) => setPassword(e.target.value)}
//                 />
//                 <button
//                     onClick={() => setShow(!show)}
//                     className="text-sm mb-2"
//                 >
//                     Toggle Password
//                 </button>
//                 <button
//                     onClick={submit}
//                     className="bg-black text-white w-full p-2 rounded"
//                 >
//                     Login
//                 </button>
//             </div>
//         </div>
//     );
// }




"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";
import { useAuth } from "@/context/AuthContext";
import { Eye, EyeOff, Lock, Mail, Shield, Dumbbell, AlertCircle } from "lucide-react";
import Link from "next/link";

export default function LoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const router = useRouter();
    const { refresh } = useAuth();

    useEffect(() => {
        api("/api/auth/me", "GET")
            .then(() => {
                // already logged in
                router.replace("/dashboard");
            })
            .catch(() => {
                // not logged in → stay on login
            });
    }, [router]);

    // const handleSubmit = async (e: React.FormEvent) => {
    //     e.preventDefault();
    //     setError(null);
    //     setLoading(true);

    //     try {
    //         await api("/api/auth/login", "POST", { email, password });
    //         await refresh();
    //         router.push("/dashboard");
    //     } catch (err: any) {
    //         const errorMessage = err.message || "Login failed. Please check your credentials.";
    //         setError(errorMessage);
    //     } finally {
    //         setLoading(false);
    //     }
    // };


    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setLoading(true);

        try {
            // ✅ Direct fetch use karo taaki token mil sake
            const response = await fetch(
                `${process.env.NEXT_PUBLIC_API_URL}/api/auth/login`,
                {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    credentials: 'include',
                    body: JSON.stringify({ email, password })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Login failed');
            }

            // ✅ TOKEN STORE KARO - YEH MISSING THA!
            if (data.token) {
                localStorage.setItem('token', data.token);
                console.log('✅ Token stored successfully');
            }

            // ✅ Refresh user data
            await refresh();

            // ✅ Role-based redirect
            if (data.user?.role === 'SUPER_ADMIN') {
                router.push('/super-admin');
            } else {
                router.push('/dashboard');
            }

        } catch (err: any) {
            const errorMessage = err.message || "Login failed. Please check your credentials.";
            setError(errorMessage);
            console.error('❌ Login error:', err);
        } finally {
            setLoading(false);
        }
    };




    return (
        <main className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 text-white">
            {/* Navigation */}
            <nav className="container mx-auto px-4 sm:px-6 py-4">
                <div className="flex items-center justify-between">
                    <Link href="/" className="flex items-center space-x-2 group">
                        <div className="p-2 bg-blue-600 rounded-lg group-hover:bg-blue-700 transition-colors">
                            <Dumbbell className="h-5 w-5 sm:h-6 sm:w-6" />
                        </div>
                        <div className="flex flex-col">
                            <span className="text-lg sm:text-xl font-bold tracking-tight">Thinkauric</span>
                            <span className="text-blue-400 text-xs sm:text-sm font-medium">Studio</span>
                        </div>
                    </Link>
                    <Link
                        href="/"
                        className="text-sm text-gray-400 hover:text-white transition-colors"
                    >
                        ← Back to Home
                    </Link>
                </div>
            </nav>

            {/* Login Section */}
            <div className="container mx-auto px-4 sm:px-6 py-8 md:py-16">
                <div className="max-w-md mx-auto">
                    {/* Login Card */}
                    <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-700 p-6 sm:p-8 md:p-10 shadow-2xl">
                        {/* Header */}
                        <div className="text-center mb-8">
                            <div className="inline-flex items-center justify-center p-3 bg-blue-600/20 rounded-full mb-4">
                                <Shield className="h-7 w-7 sm:h-8 sm:w-8 text-blue-400" />
                            </div>
                            <h1 className="text-2xl sm:text-3xl font-bold mb-2">Welcome Back</h1>
                            <p className="text-gray-400 text-sm sm:text-base">
                                Sign in to access your studio dashboard
                            </p>
                        </div>

                        {/* Error Message */}
                        {error && (
                            <div className="mb-6 p-4 bg-red-900/30 border border-red-800 rounded-lg flex items-start gap-3">
                                <AlertCircle className="h-5 w-5 text-red-400 mt-0.5 flex-shrink-0" />
                                <p className="text-red-200 text-sm">{error}</p>
                            </div>
                        )}

                        {/* Login Form */}
                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* Email Input */}
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">
                                    Email Address
                                </label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <Mail className="h-5 w-5 text-gray-500" />
                                    </div>
                                    <input
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className="w-full pl-10 pr-4 py-3 bg-gray-900/70 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                        placeholder="Enter studio email"
                                        required
                                        disabled={loading}
                                    />
                                </div>
                            </div>

                            {/* Password Input */}
                            <div>
                                <div className="flex items-center justify-between mb-2">
                                    <label className="block text-sm font-medium text-gray-300">
                                        Password
                                    </label>
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="text-sm text-blue-400 hover:text-blue-300 transition-colors flex items-center gap-1"
                                        disabled={loading}
                                    >
                                        {showPassword ? (
                                            <>
                                                <EyeOff className="h-4 w-4" />
                                                <span className="hidden sm:inline">Hide</span>
                                            </>
                                        ) : (
                                            <>
                                                <Eye className="h-4 w-4" />
                                                <span className="hidden sm:inline">Show</span>
                                            </>
                                        )}
                                    </button>
                                </div>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <Lock className="h-5 w-5 text-gray-500" />
                                    </div>
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className="w-full pl-10 pr-12 py-3 bg-gray-900/70 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                        placeholder="Enter your password"
                                        required
                                        disabled={loading}
                                    />
                                </div>
                            </div>

                            {/* Submit Button */}
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full py-3 px-4 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 rounded-lg font-medium text-white flex items-center justify-center gap-2 transition-all duration-200 hover:shadow-lg hover:shadow-blue-500/25 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {loading ? (
                                    <>
                                        <div className="h-5 w-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                        <span>Signing in...</span>
                                    </>
                                ) : (
                                    <>
                                        <Shield className="h-5 w-5" />
                                        <span>Sign In to Dashboard</span>
                                    </>
                                )}
                            </button>
                        </form>

                        {/* Divider */}
                        <div className="relative my-8">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t border-gray-700"></div>
                            </div>
                            <div className="relative flex justify-center text-sm">
                                <span className="px-3 bg-gray-800 text-gray-400">
                                    Platform Access
                                </span>
                            </div>
                        </div>

                        {/* Role Information */}
                        <div className="space-y-4">
                            <div className="p-4 bg-gray-900/50 rounded-lg border border-gray-700">
                                <h3 className="font-medium mb-2 text-blue-300">Staff Access</h3>
                                <p className="text-sm text-gray-400">
                                    Admins, managers, and trainers use this portal for studio operations.
                                </p>
                            </div>

                            <div className="p-4 bg-gray-900/50 rounded-lg border border-gray-700">
                                <h3 className="font-medium mb-2 text-green-300">Studio Members</h3>
                                <p className="text-sm text-gray-400">
                                    Members can access their accounts via the mobile app or member portal.
                                </p>
                                <Link
                                    href="/member-request"
                                    className="inline-block mt-2 text-sm text-blue-400 hover:text-blue-300 transition-colors"
                                >
                                    Request member access →
                                </Link>
                            </div>
                        </div>

                        {/* Support Info */}
                        <div className="mt-8 pt-6 border-t border-gray-700">
                            <p className="text-sm text-gray-500 text-center">
                                Need assistance? Contact studio administration
                            </p>
                            <p className="text-sm text-blue-400 text-center mt-1">
                                admin@thinkauric-studio.com
                            </p>
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="mt-8 text-center text-gray-500 text-sm">
                        <p>© {new Date().getFullYear()} Thinkauric Studio</p>
                        <p className="mt-1">Secure Access Only • v2.0</p>
                    </div>
                </div>
            </div>
        </main>
    );
}