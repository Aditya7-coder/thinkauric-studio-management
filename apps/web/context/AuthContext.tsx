// "use client";

// import { createContext, useContext, useEffect, useState } from "react";

// type User = {
//     _id: string;
//     email: string;
//     role: string;
// };

// type AuthContextType = {
//     user: User | null;
//     loading: boolean;
//     logout: () => Promise<void>;
//     refresh: () => Promise<void>;
// };

// const AuthContext = createContext<AuthContextType | null>(null);

// export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
//     const [user, setUser] = useState<User | null>(null);
//     const [loading, setLoading] = useState(true);

//     const fetchMe = async () => {
//         try {
//             const res = await fetch(
//                 `${process.env.NEXT_PUBLIC_API_URL}/api/auth/me`,
//                 { credentials: "include" }
//             );
//             if (res.ok) {
//                 const data = await res.json();
//                 setUser(data);
//             } else {
//                 setUser(null);
//             }
//         } finally {
//             setLoading(false);
//         }
//     };

//     const logout = async () => {
//         await fetch(
//             `${process.env.NEXT_PUBLIC_API_URL}/api/auth/logout`,
//             {
//                 method: "POST",
//                 credentials: "include"
//             }
//         );
//         setUser(null);
//     };

//     const refresh = async () => {
//         setLoading(true);
//         await fetchMe();
//     };


//     useEffect(() => {
//         fetchMe();
//     }, []);

//     return (
//         <AuthContext.Provider value={{ user, loading, logout, refresh }}>
//             {children}
//         </AuthContext.Provider>
//     );
// };

// export const useAuth = () => {
//     const ctx = useContext(AuthContext);
//     if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
//     return ctx;
// };





"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { usePathname } from "next/navigation";

type User = {
    _id: string;
    email: string;
    role: string;
    firstName?: string;
    lastName?: string;
};

type AuthContextType = {
    user: User | null;
    loading: boolean;
    logout: () => Promise<void>;
    refresh: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);
    const router = useRouter();
    const pathname = usePathname();

    const fetchMe = async () => {
        try {
            setLoading(true);

            // ✅ Token localStorage se lo
            const token = localStorage.getItem('token');
            console.log('🔑 Token exists:', !!token);

            if (!token) {
                console.log('❌ No token found');
                setUser(null);
                setLoading(false);
                return;
            }

            const res = await fetch(
                `${process.env.NEXT_PUBLIC_API_URL}/api/auth/me`,
                {
                    credentials: "include",
                    headers: {
                        'Authorization': `Bearer ${token}`,
                        'Content-Type': 'application/json'
                    }
                }
            );

            console.log('📡 Auth response status:', res.status);

            if (res.ok) {
                const data = await res.json();
                console.log('✅ User data:', data);
                setUser(data);
            } else {
                console.log('❌ Auth failed, removing token');
                localStorage.removeItem('token');
                setUser(null);

                // Agar 401 hai to login page redirect
                if (res.status === 401) {
                    router.push('/login');
                }
            }
        } catch (error) {
            console.error('❌ Auth fetch error:', error);
            setUser(null);
            localStorage.removeItem('token');
        } finally {
            setLoading(false);
        }
    };

    const logout = async () => {
        try {
            const token = localStorage.getItem('token');

            await fetch(
                `${process.env.NEXT_PUBLIC_API_URL}/api/auth/logout`,
                {
                    method: "POST",
                    credentials: "include",
                    headers: {
                        'Authorization': `Bearer ${token}`,
                        'Content-Type': 'application/json'
                    }
                }
            );
        } catch (error) {
            console.error('Logout error:', error);
        } finally {
            // ✅ Local storage se token hatao
            localStorage.removeItem('token');
            localStorage.removeItem('impersonating');
            localStorage.removeItem('originalUser');
            setUser(null);
            router.push('/login');
        }
    };

    const refresh = async () => {
        await fetchMe();
    };



    useEffect(() => {
        fetchMe();
    }, []);

    useEffect(() => {
        const publicRoutes = ['/login', '/register'];

        const isInviteRoute = pathname?.startsWith('/invite');

        if (!loading && !user && !publicRoutes.includes(pathname) && !isInviteRoute) {
            router.push('/login');
        }
    }, [loading, user, pathname]);

    return (
        <AuthContext.Provider value={{ user, loading, logout, refresh }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
    return ctx;
};