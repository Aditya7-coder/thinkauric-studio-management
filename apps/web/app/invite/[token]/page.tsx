// "use client";

// import { useParams, useRouter } from "next/navigation";
// // import router from "next/router";
// import { useState } from "react";

// export default function InviteRegisterPage() {
//     const params = useParams();
//     const router = useRouter();
//     // console.log("INVITE PAGE PARAMS:", useParams());

//     // const token = params.token as string;
//     const token =
//         typeof params.token === "string"
//             ? params.token
//             : Array.isArray(params.token)
//                 ? params.token[0]
//                 : "";

//     const [password, setPassword] = useState("");
//     const [confirmPassword, setConfirmPassword] = useState("");
//     const [loading, setLoading] = useState(false);

//     const handleSubmit = async () => {
//         // console.log("TOKEN BEING SENT:", token);

//         if (!password || !confirmPassword) {
//             alert("Please fill all fields");
//             return;
//         }

//         if (password !== confirmPassword) {
//             alert("Passwords do not match");
//             return;
//         }

//         try {
//             setLoading(true);

//             const res = await fetch(
//                 `${process.env.NEXT_PUBLIC_API_URL}/api/auth/register-invite`,
//                 {
//                     method: "POST",
//                     headers: {
//                         "Content-Type": "application/json",
//                     },
//                     credentials: "include",
//                     body: JSON.stringify({
//                         token,
//                         password,
//                     }),
//                 }
//             );

//             const data = await res.json();

//             if (!res.ok) {
//                 throw new Error(data.message || "Registration failed");
//             }

//             // backend sets cookie → user is logged in
//             router.push("/dashboard");
//         } catch (err: any) {
//             alert(err.message);
//         } finally {
//             setLoading(false);
//         }
//     };

//     return (
//         <div className="min-h-screen flex items-center justify-center bg-gray-100">
//             <div className="bg-white p-6 rounded-lg shadow w-80">
//                 <h1 className="text-xl font-semibold mb-4 text-center">
//                     Complete Your Registration
//                 </h1>

//                 <input
//                     type="password"
//                     placeholder="Password"
//                     className="border w-full mb-2 p-2 rounded"
//                     value={password}
//                     onChange={(e) => setPassword(e.target.value)}
//                 />

//                 <input
//                     type="password"
//                     placeholder="Confirm Password"
//                     className="border w-full mb-4 p-2 rounded"
//                     value={confirmPassword}
//                     onChange={(e) => setConfirmPassword(e.target.value)}
//                 />

//                 <button
//                     onClick={handleSubmit}
//                     disabled={loading}
//                     className="w-full bg-black text-white py-2 rounded disabled:opacity-50"
//                 >
//                     {loading ? "Registering..." : "Register"}
//                 </button>
//             </div>
//         </div>
//     );
// }








"use client";

import { useParams, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import {
    Lock,
    Shield,
    Check,
    X,
    Eye,
    EyeOff,
    Loader2,
    Dumbbell,
    AlertCircle,
    Key
} from "lucide-react";
import Link from "next/link";

export default function InviteRegisterPage() {
    const params = useParams();
    const router = useRouter();
    const token = typeof params.token === "string"
        ? params.token
        : Array.isArray(params.token)
            ? params.token[0]
            : "";

    // Form state
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    // Password validation
    const [passwordStrength, setPasswordStrength] = useState(0);
    const [passwordChecks, setPasswordChecks] = useState({
        length: false,
        uppercase: false,
        lowercase: false,
        number: false,
        special: false,
    });

    // Validate password on change
    useEffect(() => {
        const checks = {
            length: password.length >= 8,
            uppercase: /[A-Z]/.test(password),
            lowercase: /[a-z]/.test(password),
            number: /\d/.test(password),
            special: /[!@#$%^&*(),.?":{}|<>]/.test(password),
        };

        setPasswordChecks(checks);

        const strength = Object.values(checks).filter(Boolean).length;
        setPasswordStrength(strength);
    }, [password]);

    const getPasswordStrengthColor = () => {
        if (passwordStrength >= 4) return "bg-green-500";
        if (passwordStrength >= 3) return "bg-amber-500";
        if (passwordStrength >= 2) return "bg-yellow-500";
        return "bg-red-500";
    };

    const getPasswordStrengthText = () => {
        if (passwordStrength >= 4) return "Strong";
        if (passwordStrength >= 3) return "Good";
        if (passwordStrength >= 2) return "Fair";
        return "Weak";
    };

    const handleSubmit = async () => {
        // Reset error
        setError(null);

        // Validation
        if (!password || !confirmPassword) {
            setError("Please fill in all fields");
            return;
        }

        if (password !== confirmPassword) {
            setError("Passwords do not match");
            return;
        }

        if (passwordStrength < 3) {
            setError("Please use a stronger password (at least 3 requirements met)");
            return;
        }

        try {
            setLoading(true);

            const res = await fetch(
                `${process.env.NEXT_PUBLIC_API_URL}/api/auth/register-invite`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    credentials: "include",
                    body: JSON.stringify({
                        token,
                        password,
                    }),
                }
            );

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.message || "Registration failed");
            }

            // Success - redirect to dashboard
            router.push("/dashboard");
        } catch (err: any) {
            setError(err.message || "Registration failed. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 text-white">
            {/* Navigation */}
            <nav className="container mx-auto px-4 sm:px-6 py-4">
                <Link href="/" className="flex items-center space-x-2 group">
                    <div className="p-2 bg-blue-600 rounded-lg group-hover:bg-blue-700 transition-colors">
                        <Dumbbell className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-lg sm:text-xl font-bold tracking-tight">Thinkauric</span>
                        <span className="text-blue-400 text-xs font-medium">Studio</span>
                    </div>
                </Link>
            </nav>

            {/* Main Content */}
            <div className="container mx-auto px-4 sm:px-6 py-8 md:py-16">
                <div className="max-w-md mx-auto">
                    {/* Registration Card */}
                    <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-700 p-6 sm:p-8 md:p-10 shadow-2xl">
                        {/* Header */}
                        <div className="text-center mb-8">
                            <div className="inline-flex items-center justify-center p-3 bg-blue-600/20 rounded-full mb-4">
                                <Shield className="h-8 w-8 text-blue-400" />
                            </div>
                            <h1 className="text-2xl sm:text-3xl font-bold mb-2">
                                Complete Your Registration
                            </h1>
                            <p className="text-gray-400">
                                Create your account to access Thinkauric Studio
                            </p>
                        </div>

                        {/* Error Message */}
                        {error && (
                            <div className="mb-6 p-4 bg-red-900/30 border border-red-800 rounded-lg flex items-start gap-3">
                                <AlertCircle className="h-5 w-5 text-red-400 mt-0.5 flex-shrink-0" />
                                <p className="text-red-200 text-sm">{error}</p>
                            </div>
                        )}

                        {/* Password Input */}
                        <div className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">
                                    Password
                                </label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <Lock className="h-5 w-5 text-gray-500" />
                                    </div>
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className="w-full pl-10 pr-12 py-3 bg-gray-900/70 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                        placeholder="Create a secure password"
                                        disabled={loading}
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500 hover:text-gray-400"
                                        disabled={loading}
                                    >
                                        {showPassword ? (
                                            <EyeOff className="h-5 w-5" />
                                        ) : (
                                            <Eye className="h-5 w-5" />
                                        )}
                                    </button>
                                </div>
                            </div>

                            {/* Password Strength */}
                            {password.length > 0 && (
                                <div className="space-y-3">
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm text-gray-400">Password strength</span>
                                        <span className={`text-sm font-medium ${getPasswordStrengthColor().replace('bg-', 'text-')}`}>
                                            {getPasswordStrengthText()}
                                        </span>
                                    </div>
                                    <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                                        <div
                                            className={`h-full transition-all duration-300 ${getPasswordStrengthColor()}`}
                                            style={{ width: `${(passwordStrength / 5) * 100}%` }}
                                        />
                                    </div>
                                    <div className="grid grid-cols-2 gap-2 text-sm">
                                        {Object.entries(passwordChecks).map(([key, met]) => (
                                            <div key={key} className="flex items-center gap-2">
                                                {met ? (
                                                    <Check className="h-4 w-4 text-green-500" />
                                                ) : (
                                                    <X className="h-4 w-4 text-gray-500" />
                                                )}
                                                <span className={met ? "text-green-400" : "text-gray-500"}>
                                                    {key === 'length' && '8+ characters'}
                                                    {key === 'uppercase' && 'Uppercase'}
                                                    {key === 'lowercase' && 'Lowercase'}
                                                    {key === 'number' && 'Number'}
                                                    {key === 'special' && 'Special char'}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Confirm Password */}
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">
                                    Confirm Password
                                </label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <Key className="h-5 w-5 text-gray-500" />
                                    </div>
                                    <input
                                        type={showConfirmPassword ? "text" : "password"}
                                        value={confirmPassword}
                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                        className="w-full pl-10 pr-12 py-3 bg-gray-900/70 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                        placeholder="Re-enter your password"
                                        disabled={loading}
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                        className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500 hover:text-gray-400"
                                        disabled={loading}
                                    >
                                        {showConfirmPassword ? (
                                            <EyeOff className="h-5 w-5" />
                                        ) : (
                                            <Eye className="h-5 w-5" />
                                        )}
                                    </button>
                                </div>
                                {password && confirmPassword && password !== confirmPassword && (
                                    <p className="mt-2 text-sm text-red-400">Passwords do not match</p>
                                )}
                            </div>

                            {/* Submit Button */}
                            <button
                                onClick={handleSubmit}
                                disabled={loading || !password || !confirmPassword}
                                className="w-full py-3 px-4 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 rounded-lg font-medium text-white flex items-center justify-center gap-2 transition-all duration-200 hover:shadow-lg hover:shadow-blue-500/25 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {loading ? (
                                    <>
                                        <Loader2 className="h-5 w-5 animate-spin" />
                                        Creating Account...
                                    </>
                                ) : (
                                    <>
                                        <Shield className="h-5 w-5" />
                                        Complete Registration
                                    </>
                                )}
                            </button>
                        </div>

                        {/* Security Note */}
                        <div className="mt-8 pt-6 border-t border-gray-700">
                            <div className="flex items-start gap-3">
                                <Shield className="h-5 w-5 text-blue-400 flex-shrink-0 mt-0.5" />
                                <div>
                                    <h4 className="font-medium text-white mb-1">Secure Registration</h4>
                                    <p className="text-sm text-gray-400">
                                        Your account is protected with industry-standard encryption.
                                        This invitation link can only be used once.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Terms */}
                        <div className="mt-6 text-center">
                            <p className="text-xs text-gray-500">
                                By registering, you agree to our{" "}
                                <Link href="/terms" className="text-blue-400 hover:text-blue-300">
                                    Terms of Service
                                </Link>{" "}
                                and{" "}
                                <Link href="/privacy" className="text-blue-400 hover:text-blue-300">
                                    Privacy Policy
                                </Link>
                            </p>
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="mt-8 text-center text-gray-500 text-sm">
                        <p>© {new Date().getFullYear()} Thinkauric Studio</p>
                        <p className="mt-1">Invitation-Based Access • v2.0</p>
                    </div>
                </div>
            </div>
        </main>
    );
}