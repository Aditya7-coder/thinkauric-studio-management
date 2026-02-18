// "use client";

// import { useEffect, useState } from "react";
// import { useRouter } from "next/navigation";
// import { api } from "@/lib/api";
// import AppLayout from "@/components/AppLayout";

// export default function AdminLayout({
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
//                 if (me.role !== "ADMIN") {
//                     router.replace("/dashboard");
//                     return;
//                 }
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
//         return <div className="p-4">Checking admin access...</div>;
//     }

//     return (
//         <AppLayout
//             title="Admin Panel"
//             userEmail={user.email}
//             role={user.role}
//             onLogout={handleLogout}
//         >
//             {children}
//         </AppLayout>
//     );
// }






"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";
import AppLayout from "@/components/AppLayout";
import { Loader2 } from "lucide-react";

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const router = useRouter();
    const [user, setUser] = useState<{ email: string; role: string } | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api("/api/auth/me", "GET")
            .then((me) => {
                if (me.role !== "ADMIN" && me.role !== "MANAGER") {
            router.replace("/dashboard");
            return;
        }
        setUser(me);
    })
        .catch(() => {
            router.replace("/login");
        })
        .finally(() => {
            setLoading(false);
        });
}, [router]);

const handleLogout = async () => {
    try {
        await api("/api/auth/logout", "POST");
    } finally {
        router.replace("/login");
    }
};

if (loading || !user) {
    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 flex items-center justify-center">
            <div className="text-center">
                <Loader2 className="h-8 w-8 animate-spin text-blue-500 mx-auto mb-4" />
                <p className="text-gray-400">Checking admin access...</p>
            </div>
        </div>
    );
}

return (
    <AppLayout
        title="Admin Panel"
        userEmail={user.email}
        role={user.role}
        onLogout={handleLogout}
    >
        {children}
    </AppLayout>
);
}