


// "use client";

// import { useEffect, useState } from "react";
// import { useRouter } from "next/navigation";
// import { api } from "@/lib/api";
// import AppLayout from "@/components/AppLayout";

// export default function DashboardLayout({
//     children,
// }: {
//     children: React.ReactNode;
// }) {
//     const router = useRouter();
//     const [user, setUser] = useState<{ email: string; role: string } | null>(null);
//     const [loading, setLoading] = useState(true);

//     useEffect(() => {
//         api("/api/auth/me", "GET")
//             .then((me) => {
//                 setUser(me);
//             })
//             .catch(() => {
//                 router.replace("/login");
//             })
//             .finally(() => {
//                 setLoading(false);
//             });
//     }, [router]);

//     const handleLogout = async () => {
//         try {
//             await api("/api/auth/logout", "POST");
//         } finally {
//             router.replace("/login");
//         }
//     };

//     if (loading || !user) {
//         return (
//             <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 flex items-center justify-center">
//                 <div className="text-center">
//                     <div className="h-8 w-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
//                     <p className="text-gray-400">Checking authentication...</p>
//                 </div>
//             </div>
//         );
//     }

//     return (
//         <main className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800">
//             <AppLayout
//                 title="Dashboard"
//                 userEmail={user.email}
//                 role={user.role}
//                 onLogout={handleLogout}
//             >
//                 <div className="text-white">
//                     {children}
//                 </div>
//             </AppLayout>
//         </main>
//     );
// }







"use client";

import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import AppLayout from "@/components/AppLayout";

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const router = useRouter();
    const { user, loading, logout } = useAuth();

    if (loading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 flex items-center justify-center">
                <div className="text-center">
                    <div className="h-8 w-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-gray-400">Checking authentication...</p>
                </div>
            </div>
        );
    }

    if (!user) {
        router.replace("/login");
        return null;
    }

    return (
        <AppLayout
            title="Dashboard"
            userEmail={user.email}
            role={user.role}
            onLogout={logout}
        >
            {children}
        </AppLayout>
    );
}
