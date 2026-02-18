



// "use client";

// import { useEffect, useState } from "react";
// import { useRouter } from "next/navigation";
// import { api } from "@/lib/api";
// import AppLayout from "@/components/AppLayout";

// type User = {
//     _id: string;
//     email: string;
//     role: string;
// };

// type Invite = {
//     _id: string;
//     email: string;
//     role: string;
//     used: boolean;
// };

// export default function AdminPage() {
//     const router = useRouter();

//     const [me, setMe] = useState<{ email: string; role: string } | null>(null);
//     const [users, setUsers] = useState<User[]>([]);
//     const [invites, setInvites] = useState<Invite[]>([]);
//     const [loading, setLoading] = useState(true);

//     const [email, setEmail] = useState("");
//     const [role, setRole] = useState("TRAINER");
//     const [creating, setCreating] = useState(false);
//     const [inviteLink, setInviteLink] = useState<string | null>(null);
//     const [error, setError] = useState<string | null>(null);

//     const [showInviteLink, setShowInviteLink] = useState(false);
//     const [copied, setCopied] = useState(false);


//     /* ----------------------------------
//        Auth + initial data load
//     -----------------------------------*/
//     useEffect(() => {
//         let cancelled = false;

//         api("/api/auth/me", "GET")
//             .then((user) => {
//                 if (user.role !== "ADMIN") {
//                     router.replace("/dashboard");
//                     return Promise.reject("Not admin");
//                 }

//                 if (!cancelled) {
//                     setMe(user);
//                 }

//                 return Promise.all([
//                     api("/api/admin/users", "GET"),
//                     api("/api/admin/invites", "GET"),
//                 ]);
//             })
//             .then(([usersRes, invitesRes]) => {
//                 if (!cancelled) {
//                     setUsers(usersRes);
//                     setInvites(invitesRes);
//                 }
//             })
//             .catch(() => {
//                 router.replace("/login");
//             })
//             .finally(() => {
//                 if (!cancelled) setLoading(false);
//             });

//         return () => {
//             cancelled = true;
//         };
//     }, [router]);

//     /* ----------------------------------
//        Clear stale UI when inputs change
//     -----------------------------------*/
//     // useEffect(() => {
//     //     setInviteLink(null);
//     //     setError(null);
//     // }, [email, role]);

//     const handleCreateInvite = async () => {
//         setCreating(true);
//         setError(null);


//         try {
//             const res = await api("/api/invites", "POST", {
//                 email,
//                 role,
//             });

//             const link =
//                 res.inviteUrl ??
//                 (res.token
//                     ? `${window.location.origin}/invite/${res.token}`
//                     : null);

//             if (!link) {
//                 throw new Error("Invite created but no link returned");
//             }

//             setInviteLink(link);
//             setShowInviteLink(true);

//             const updatedInvites = await api("/api/admin/invites", "GET");
//             setInvites(updatedInvites);

//             setEmail("");
//         } catch (err: any) {
//             setError(err.message || "Failed to create invite");
//         } finally {
//             setCreating(false);
//         }
//     };

//     const handleLogout = async () => {
//         try {
//             await api("/api/auth/logout", "POST");
//         } finally {
//             router.replace("/login");
//         }
//     };

//     if (loading || !me) {
//         return <div className="p-4">Loading admin panel...</div>;
//     }

//     return (
//         <AppLayout
//             title="Admin Panel"
//             userEmail={me.email}
//             role={me.role}
//             onLogout={handleLogout}
//         >
//             {/* ---------- Create Invite ---------- */}
//             <section style={{ marginBottom: 32 }}>
//                 <h2>Create Invite</h2>

//                 <div style={{ maxWidth: 400 }}>
//                     <input
//                         type="email"
//                         placeholder="Email"
//                         value={email}
//                         disabled={creating}
//                         onChange={(e) => setEmail(e.target.value)}
//                         style={{ width: "100%", marginBottom: 8 }}
//                     />

//                     <select
//                         value={role}
//                         disabled={creating}
//                         onChange={(e) => setRole(e.target.value)}
//                         style={{ width: "100%", marginBottom: 8 }}
//                     >
//                         <option value="TRAINER">Trainer</option>
//                         <option value="MANAGER">Manager</option>
//                     </select>

//                     {/* <button
//                         onClick={handleCreateInvite}
//                         disabled={creating || !email}
//                     >
//                         {creating ? "Creating..." : "Create Invite"}
//                     </button> */}

//                     <button
//                         onClick={handleCreateInvite}
//                         disabled={creating || !email}
//                     >
//                         {creating ? "Creating invite..." : "Create Invite"}
//                     </button>


//                     {error && (
//                         <p style={{ color: "red", marginTop: 8 }}>{error}</p>
//                     )}

//                     {/* {inviteLink && (
//                         <div style={{ marginTop: 8 }}>
//                             <p>Invite Link:</p>
//                             <code>{inviteLink}</code>
//                             <br />
//                             <button
//                                 onClick={() =>
//                                     navigator.clipboard.writeText(inviteLink)
//                                 }
//                             >
//                                 Copy
//                             </button>
//                         </div>
//                     )} */}

//                     {inviteLink && showInviteLink && (
//                         <div style={{ marginTop: 12, padding: 8, border: "1px solid #ccc" }}>
//                             <p><strong>Invite Link</strong></p>

//                             <code style={{ wordBreak: "break-all" }}>{inviteLink}</code>

//                             <div style={{ marginTop: 8 }}>
//                                 <button
//                                     onClick={() => {
//                                         navigator.clipboard.writeText(inviteLink);
//                                         setCopied(true);
//                                         setTimeout(() => setCopied(false), 1500);
//                                     }}
//                                 >
//                                     Copy
//                                 </button>

//                                 {copied && (
//                                     <span style={{ marginLeft: 8, color: "green" }}>
//                                         Copied!
//                                     </span>
//                                 )}

//                                 <button
//                                     style={{ marginLeft: 8 }}
//                                     onClick={() => setShowInviteLink(false)}
//                                 >
//                                     Dismiss
//                                 </button>
//                             </div>
//                         </div>
//                     )}


//                 </div>
//             </section>

//             {/* ---------- Users ---------- */}
//             <section style={{ marginBottom: 32 }}>
//                 <h2>Users</h2>
//                 {users.length === 0 && <p>No users found.</p>}
//                 {users.map((u) => (
//                     <div key={u._id}>
//                         {u.email} – {u.role}
//                     </div>
//                 ))}
//             </section>

//             {/* ---------- Invites ---------- */}
//             <section>
//                 <h2>Invites</h2>
//                 {invites.length === 0 && <p>No invites found.</p>}
//                 {/* {invites.map((i) => (
//                     <div key={i._id}>
//                         {i.email} – {i.role} –{" "}
//                         {i.used ? "Used" : "Pending"}
//                     </div>
//                 ))} */}
//                 {invites.map((i) => (
//                     <div key={i._id} style={{ marginBottom: 4 }}>
//                         {i.email} – {i.role} –{" "}
//                         <span
//                             style={{
//                                 color: i.used ? "gray" : "orange",
//                                 fontWeight: 600,
//                             }}
//                         >
//                             {i.used ? "Used" : "Pending"}
//                         </span>
//                     </div>
//                 ))}
//             </section>
//         </AppLayout>
//     );
// }







// "use client";

// import { useEffect, useState } from "react";
// import { api } from "@/lib/api";

// type User = {
//     _id: string;
//     email: string;
//     role: string;
// };

// type Invite = {
//     _id: string;
//     email: string;
//     role: string;
//     used: boolean;
// };

// export default function AdminPage() {
//     const [users, setUsers] = useState<User[]>([]);
//     const [invites, setInvites] = useState<Invite[]>([]);
//     const [loading, setLoading] = useState(true);

//     const [email, setEmail] = useState("");
//     const [role, setRole] = useState("TRAINER");
//     const [creating, setCreating] = useState(false);

//     const [inviteLink, setInviteLink] = useState<string | null>(null);
//     const [showInviteLink, setShowInviteLink] = useState(false);
//     const [copied, setCopied] = useState(false);
//     const [error, setError] = useState<string | null>(null);

//     /* ----------------------------------
//        Initial admin data load
//     -----------------------------------*/
//     useEffect(() => {
//         Promise.all([
//             api("/api/admin/users", "GET"),
//             api("/api/admin/invites", "GET"),
//         ])
//             .then(([usersRes, invitesRes]) => {
//                 setUsers(usersRes);
//                 setInvites(invitesRes);
//             })
//             .catch(() => {
//                 setError("Failed to load admin data");
//             })
//             .finally(() => {
//                 setLoading(false);
//             });
//     }, []);

//     /* ----------------------------------
//        Create Invite
//     -----------------------------------*/
//     const handleCreateInvite = async () => {
//         setCreating(true);
//         setError(null);
//         setCopied(false);

//         try {
//             const res = await api("/api/invites", "POST", {
//                 email,
//                 role,
//             });

//             const link =
//                 res.inviteUrl ??
//                 (res.token
//                     ? `${window.location.origin}/invite/${res.token}`
//                     : null);

//             if (!link) {
//                 throw new Error("Invite created but no link returned");
//             }

//             setInviteLink(link);
//             setShowInviteLink(true);

//             const updatedInvites = await api("/api/admin/invites", "GET");
//             setInvites(updatedInvites);

//             setEmail("");
//         } catch (err: any) {
//             setError(err.message || "Failed to create invite");
//         } finally {
//             setCreating(false);
//         }
//     };

//     if (loading) {
//         return <div>Loading admin data...</div>;
//     }

//     return (
//         <>
//             {/* ---------- Create Invite ---------- */}
//             <section style={{ marginBottom: 32 }}>
//                 <h2>Create Invite</h2>

//                 <div style={{ maxWidth: 400 }}>
//                     <input
//                         type="email"
//                         placeholder="Email"
//                         value={email}
//                         disabled={creating}
//                         onChange={(e) => setEmail(e.target.value)}
//                         style={{ width: "100%", marginBottom: 8 }}
//                     />

//                     <select
//                         value={role}
//                         disabled={creating}
//                         onChange={(e) => setRole(e.target.value)}
//                         style={{ width: "100%", marginBottom: 8 }}
//                     >
//                         <option value="TRAINER">Trainer</option>
//                         <option value="MANAGER">Manager</option>
//                     </select>

//                     <button
//                         onClick={handleCreateInvite}
//                         disabled={creating || !email}
//                     >
//                         {creating ? "Creating invite..." : "Create Invite"}
//                     </button>

//                     {error && (
//                         <p style={{ color: "red", marginTop: 8 }}>{error}</p>
//                     )}

//                     {inviteLink && showInviteLink && (
//                         <div
//                             style={{
//                                 marginTop: 12,
//                                 padding: 8,
//                                 border: "1px solid #ccc",
//                             }}
//                         >
//                             <p><strong>Invite Link</strong></p>

//                             <code style={{ wordBreak: "break-all" }}>
//                                 {inviteLink}
//                             </code>

//                             <div style={{ marginTop: 8 }}>
//                                 <button
//                                     onClick={() => {
//                                         navigator.clipboard.writeText(inviteLink);
//                                         setCopied(true);
//                                         setTimeout(() => setCopied(false), 1500);
//                                     }}
//                                 >
//                                     Copy
//                                 </button>

//                                 {copied && (
//                                     <span
//                                         style={{
//                                             marginLeft: 8,
//                                             color: "green",
//                                         }}
//                                     >
//                                         Copied!
//                                     </span>
//                                 )}

//                                 <button
//                                     style={{ marginLeft: 8 }}
//                                     onClick={() => setShowInviteLink(false)}
//                                 >
//                                     Dismiss
//                                 </button>
//                             </div>
//                         </div>
//                     )}
//                 </div>
//             </section>

//             {/* ---------- Users ---------- */}
//             <section style={{ marginBottom: 32 }}>
//                 <h2>Users</h2>
//                 {users.length === 0 && <p>No users found.</p>}
//                 {users.map((u) => (
//                     <div key={u._id}>
//                         {u.email} – {u.role}
//                     </div>
//                 ))}
//             </section>

//             {/* ---------- Invites ---------- */}
//             <section>
//                 <h2>Invites</h2>
//                 {invites.length === 0 && <p>No invites found.</p>}
//                 {invites.map((i) => (
//                     <div key={i._id} style={{ marginBottom: 4 }}>
//                         {i.email} – {i.role} –{" "}
//                         <span
//                             style={{
//                                 color: i.used ? "gray" : "orange",
//                                 fontWeight: 600,
//                             }}
//                         >
//                             {i.used ? "Used" : "Pending"}
//                         </span>
//                     </div>
//                 ))}
//             </section>
//         </>
//     );
// }












"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import {
    Users,
    Mail,
    Shield,
    UserPlus,
    Copy,
    Check,
    X,
    Filter,
    Search,
    UserCog,
    RefreshCw,
    MoreVertical,
    Send,
    Clock,
    AlertCircle,
    Loader2
} from "lucide-react";

type User = {
    _id: string;
    email: string;
    role: string;
    createdAt?: string;
    isActive?: boolean;
};

type Invite = {
    _id: string;
    email: string;
    role: string;
    used: boolean;
    createdAt?: string;
    expiresAt?: string;
};

export default function AdminPage() {
    // State Management
    const [users, setUsers] = useState<User[]>([]);
    const [invites, setInvites] = useState<Invite[]>([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState<string>("ALL");
    const [search, setSearch] = useState("");

    // Invite Creation
    const [email, setEmail] = useState("");
    const [role, setRole] = useState("TRAINER");
    const [creating, setCreating] = useState(false);
    const [inviteLink, setInviteLink] = useState<string | null>(null);
    const [showInviteLink, setShowInviteLink] = useState(false);
    const [copied, setCopied] = useState(false);
    const [error, setError] = useState<string | null>(null);
    // Initial admin data load
    useEffect(() => {
        loadAdminData();
    }, []);
    // Add this useEffect to debug when users changes
    useEffect(() => {
        console.log('👤 Current users state:', users);
        console.log('👤 Is users an array?', Array.isArray(users));
        console.log('👤 Users type:', typeof users);
    }, [users]);

    // const loadAdminData = async () => {
    //     setLoading(true);
    //     setError(null);
    //     try {
    //         const [usersRes, invitesRes] = await Promise.all([
    //             // api("/api/admin/users", "GET"),
    //             api("/api/members", "GET"),
    //             api("/api/admin/invites", "GET"),
    //         ]);
    //         setUsers(usersRes);
    //         setInvites(invitesRes);
    //     } catch (err: any) {
    //         setError("Failed to load admin data. Please try again.");
    //         console.error("Admin data load error:", err);
    //     } finally {
    //         setLoading(false);
    //     }
    // };

    // Create Invite


    const loadAdminData = async () => {
        setLoading(true);
        setError(null);
        try {
            console.log('🔍 Loading admin data...');

            const [membersRes, invitesRes] = await Promise.all([
                api("/api/members", "GET"),
                api("/api/admin/invites", "GET"),
            ]);

            console.log('📦 Members response:', membersRes);
            console.log('📦 Invites response:', invitesRes);

            // ✅ Handle members response correctly
            if (membersRes && membersRes.members && Array.isArray(membersRes.members)) {
                setUsers(membersRes.members);
                console.log('✅ Members loaded:', membersRes.members.length);
            } else if (Array.isArray(membersRes)) {
                setUsers(membersRes);
                console.log('✅ Members array loaded:', membersRes.length);
            } else {
                console.warn('⚠️ Unexpected members format:', membersRes);
                setUsers([]);
            }

            // ✅ Handle invites response
            setInvites(Array.isArray(invitesRes) ? invitesRes : invitesRes.invites || []);

        } catch (err: any) {
            setError("Failed to load admin data. Please try again.");
            console.error("Admin data load error:", err);
        } finally {
            setLoading(false);
        }
    };


    const handleCreateInvite = async () => {
        if (!email.trim() || !email.includes("@")) {
            setError("Please enter a valid email address");
            return;
        }

        setCreating(true);
        setError(null);
        setCopied(false);

        try {
            const res = await api("/api/invites", "POST", {
                email,
                role,
            });

            const link = res.inviteUrl ?? (res.token ? `${window.location.origin}/invite/${res.token}` : null);

            if (!link) {
                throw new Error("Invite created but no link returned");
            }

            setInviteLink(link);
            setShowInviteLink(true);

            const updatedInvites = await api("/api/admin/invites", "GET");
            setInvites(updatedInvites);

            setEmail("");
        } catch (err: any) {
            setError(err.message || "Failed to create invite. Please try again.");
        } finally {
            setCreating(false);
        }
    };

    // Filter and search functions
    const filteredUsers = users.filter(user => {
        const matchesFilter = filter === "ALL" || user.role === filter;
        const matchesSearch = user.email.toLowerCase().includes(search.toLowerCase()) ||
            user.role.toLowerCase().includes(search.toLowerCase());
        return matchesFilter && matchesSearch;
    });

    const filteredInvites = invites.filter(invite =>
        invite.email.toLowerCase().includes(search.toLowerCase()) ||
        invite.role.toLowerCase().includes(search.toLowerCase())
    );

    // Stats calculations
    const stats = {
        totalUsers: users.length,
        trainers: users.filter(u => u.role === "TRAINER").length,
        admins: users.filter(u => u.role === "ADMIN").length,
        pendingInvites: invites.filter(i => !i.used).length,
        usedInvites: invites.filter(i => i.used).length,
    };

    // Format date
    const formatDate = (dateString?: string) => {
        if (!dateString) return "N/A";
        return new Date(dateString).toLocaleDateString();
    };

    // Loading state
    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="text-center">
                    <Loader2 className="h-8 w-8 animate-spin text-blue-500 mx-auto mb-4" />
                    <p className="text-gray-400">Loading admin data...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-8">
            {/* Stats Overview */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-xl border border-gray-700">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-400">Total Users</p>
                            <p className="text-3xl font-bold text-white">{stats.totalUsers}</p>
                        </div>
                        <div className="p-3 bg-blue-600/20 rounded-lg">
                            <Users className="h-6 w-6 text-blue-400" />
                        </div>
                    </div>
                </div>

                <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-xl border border-gray-700">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-400">Trainers</p>
                            <p className="text-3xl font-bold text-white">{stats.trainers}</p>
                        </div>
                        <div className="p-3 bg-green-600/20 rounded-lg">
                            <UserCog className="h-6 w-6 text-green-400" />
                        </div>
                    </div>
                </div>

                <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-xl border border-gray-700">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-400">Pending Invites</p>
                            <p className="text-3xl font-bold text-white">{stats.pendingInvites}</p>
                        </div>
                        <div className="p-3 bg-amber-600/20 rounded-lg">
                            <Clock className="h-6 w-6 text-amber-400" />
                        </div>
                    </div>
                </div>

                <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-xl border border-gray-700">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-400">Admins</p>
                            <p className="text-3xl font-bold text-white">{stats.admins}</p>
                        </div>
                        <div className="p-3 bg-red-600/20 rounded-lg">
                            <Shield className="h-6 w-6 text-red-400" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Create Invite Section */}
            <div className="bg-gray-800/30 backdrop-blur-sm rounded-2xl border border-gray-700 p-6">
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h2 className="text-xl font-bold text-white flex items-center gap-2">
                            <UserPlus className="h-5 w-5 text-blue-400" />
                            Create New Invite
                        </h2>
                        <p className="text-gray-400 text-sm mt-1">
                            Invite new trainers or managers to the platform
                        </p>
                    </div>
                    <button
                        onClick={loadAdminData}
                        className="p-2 text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg transition-colors"
                    >
                        <RefreshCw className="h-5 w-5" />
                    </button>
                </div>

                {error && (
                    <div className="mb-6 p-4 bg-red-900/30 border border-red-800 rounded-lg flex items-center gap-3">
                        <AlertCircle className="h-5 w-5 text-red-400 shrink-0" />
                        <p className="text-red-200 text-sm">{error}</p>
                    </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                            Email Address
                        </label>
                        <div className="relative">
                            <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-500" />
                            <input
                                type="email"
                                value={email}
                                disabled={creating}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="person@studio.com"
                                className="w-full pl-10 pr-4 py-3 bg-gray-900/70 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:opacity-50"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                            Role
                        </label>
                        <div className="relative">
                            <Shield className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-500" />
                            <select
                                value={role}
                                disabled={creating}
                                onChange={(e) => setRole(e.target.value)}
                                className="w-full pl-10 pr-4 py-3 bg-gray-900/70 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:opacity-50"
                            >
                                <option value="TRAINER">Trainer</option>
                                <option value="MANAGER">Manager</option>
                                <option value="MEMBER">Member</option>
                            </select>
                        </div>
                    </div>

                    <div className="flex items-end">
                        <button
                            onClick={handleCreateInvite}
                            disabled={creating || !email}
                            className="w-full py-3 px-4 bg-linear-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 rounded-lg font-medium text-white flex items-center justify-center gap-2 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {creating ? (
                                <>
                                    <Loader2 className="h-5 w-5 animate-spin" />
                                    Creating...
                                </>
                            ) : (
                                <>
                                    <Send className="h-5 w-5" />
                                    Send Invite
                                </>
                            )}
                        </button>
                    </div>
                </div>

                {/* Invite Link Display */}
                {inviteLink && showInviteLink && (
                    <div className="mt-6 p-4 bg-gray-900/50 border border-gray-700 rounded-xl">
                        <div className="flex items-center justify-between mb-3">
                            <h3 className="font-medium text-white">Invite Link Created</h3>
                            <button
                                onClick={() => setShowInviteLink(false)}
                                className="p-1 hover:bg-gray-800 rounded"
                            >
                                <X className="h-5 w-5 text-gray-400" />
                            </button>
                        </div>
                        <div className="flex gap-2">
                            <code className="flex-1 p-3 bg-gray-800 text-gray-300 rounded-lg text-sm break-all">
                                {inviteLink}
                            </code>
                            <button
                                onClick={() => {
                                    navigator.clipboard.writeText(inviteLink);
                                    setCopied(true);
                                    setTimeout(() => setCopied(false), 2000);
                                }}
                                className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg font-medium text-white flex items-center gap-2"
                            >
                                {copied ? (
                                    <>
                                        <Check className="h-5 w-5 text-green-400" />
                                        Copied
                                    </>
                                ) : (
                                    <>
                                        <Copy className="h-5 w-5" />
                                        Copy
                                    </>
                                )}
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {/* Search and Filter */}
            <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-500" />
                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search users or invites..."
                        className="w-full pl-10 pr-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>
                <div className="flex gap-2">
                    <select
                        value={filter}
                        onChange={(e) => setFilter(e.target.value)}
                        className="px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                        <option value="ALL">All Roles</option>
                        <option value="ADMIN">Admins</option>
                        <option value="MANAGER">Managers</option>
                        <option value="TRAINER">Trainers</option>
                        <option value="MEMBER">Members</option>
                    </select>
                </div>
            </div>

            {/* Users and Invites Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Users Table */}
                <div className="bg-gray-800/30 backdrop-blur-sm rounded-2xl border border-gray-700 overflow-hidden">
                    <div className="p-6 border-b border-gray-700">
                        <h2 className="text-xl font-bold text-white flex items-center gap-2">
                            <Users className="h-5 w-5 text-blue-400" />
                            Users ({filteredUsers.length})
                        </h2>
                        <p className="text-gray-400 text-sm mt-1">
                            All registered platform users
                        </p>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-gray-900/50">
                                <tr>
                                    <th className="text-left p-4 text-sm font-medium text-gray-400">Email</th>
                                    <th className="text-left p-4 text-sm font-medium text-gray-400">Role</th>
                                    <th className="text-left p-4 text-sm font-medium text-gray-400">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-800">
                                {filteredUsers.length === 0 ? (
                                    <tr>
                                        <td colSpan={3} className="p-8 text-center text-gray-500">
                                            No users found
                                        </td>
                                    </tr>
                                ) : (
                                    filteredUsers.map((user) => (
                                        <tr key={user._id} className="hover:bg-gray-800/30 transition-colors">
                                            <td className="p-4">
                                                <div className="font-medium text-white">{user.email}</div>
                                                <div className="text-sm text-gray-500">
                                                    Joined {formatDate(user.createdAt)}
                                                </div>
                                            </td>
                                            <td className="p-4">
                                                <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${user.role === "ADMIN" ? "bg-red-500/20 text-red-400" :
                                                    user.role === "MANAGER" ? "bg-amber-500/20 text-amber-400" :
                                                        user.role === "TRAINER" ? "bg-green-500/20 text-green-400" :
                                                            "bg-blue-500/20 text-blue-400"
                                                    }`}>
                                                    {user.role}
                                                </span>
                                            </td>
                                            <td className="p-4">
                                                <button className="p-2 text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg transition-colors">
                                                    <MoreVertical className="h-5 w-5" />
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Invites Table */}
                <div className="bg-gray-800/30 backdrop-blur-sm rounded-2xl border border-gray-700 overflow-hidden">
                    <div className="p-6 border-b border-gray-700">
                        <h2 className="text-xl font-bold text-white flex items-center gap-2">
                            <Mail className="h-5 w-5 text-amber-400" />
                            Invites ({filteredInvites.length})
                        </h2>
                        <p className="text-gray-400 text-sm mt-1">
                            Sent invitations and their status
                        </p>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-gray-900/50">
                                <tr>
                                    <th className="text-left p-4 text-sm font-medium text-gray-400">Email</th>
                                    <th className="text-left p-4 text-sm font-medium text-gray-400">Role</th>
                                    <th className="text-left p-4 text-sm font-medium text-gray-400">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-800">
                                {filteredInvites.length === 0 ? (
                                    <tr>
                                        <td colSpan={3} className="p-8 text-center text-gray-500">
                                            No invites found
                                        </td>
                                    </tr>
                                ) : (
                                    filteredInvites.map((invite) => (
                                        <tr key={invite._id} className="hover:bg-gray-800/30 transition-colors">
                                            <td className="p-4 font-medium text-white">{invite.email}</td>
                                            <td className="p-4">
                                                <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${invite.role === "ADMIN" ? "bg-red-500/20 text-red-400" :
                                                    invite.role === "MANAGER" ? "bg-amber-500/20 text-amber-400" :
                                                        invite.role === "TRAINER" ? "bg-green-500/20 text-green-400" :
                                                            "bg-blue-500/20 text-blue-400"
                                                    }`}>
                                                    {invite.role}
                                                </span>
                                            </td>
                                            <td className="p-4">
                                                <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${invite.used
                                                    ? "bg-gray-500/20 text-gray-400"
                                                    : "bg-amber-500/20 text-amber-400"
                                                    }`}>
                                                    {invite.used ? (
                                                        <>
                                                            <Check className="h-3 w-3" />
                                                            Used
                                                        </>
                                                    ) : (
                                                        <>
                                                            <Clock className="h-3 w-3" />
                                                            Pending
                                                        </>
                                                    )}
                                                </span>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}