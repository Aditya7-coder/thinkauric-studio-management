



"use client";

import Link from "next/link";
import { ReactNode, useState } from "react";
import { usePathname } from "next/navigation";
import {
    Menu,
    X,
    Home,
    Shield,
    User,
    Settings,
    LogOut,
    ChevronDown,
    Dumbbell,
    Calendar,
    Users,
    CreditCard,
    Bell,
    Package,
    FileText,
    QrCode,
    BarChart
} from "lucide-react";

type Props = {
    title: string;
    userEmail: string;
    role: string;
    onLogout: () => void;
    children: ReactNode;
};

export default function AppLayout({
    title,
    userEmail,
    role,
    onLogout,
    children,
}: Props) {
    const pathname = usePathname();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [userMenuOpen, setUserMenuOpen] = useState(false);
    const [openDropdown, setOpenDropdown] = useState<string | null>(null);




    // const navItems = [
    //     // Dashboard - everyone sees
    //     // { name: "Dashboard", href: "/dashboard", icon: <Home className="h-5 w-5" /> },

    //     ...(role !== "SUPER_ADMIN" ? [
    //         { name: "Dashboard", href: "/dashboard", icon: <Home className="h-5 w-5" /> },
    //     ] : []),

    //     // SUPER ADMIN navigation (ONLY for role = "SUPER_ADMIN")

    //     ... (role === "SUPER_ADMIN" ? [
    //         { name: "Dashboard", href: "/super-admin", icon: <Home className="h-5 w-5" /> },
    //         // { name: "All Users", href: "/admin/users", icon: <Shield className="h-5 w-5" /> },
    //         // { name: "Analytics", href: "/admin/analytics", icon: <BarChart className="h-5 w-5" /> },
    //         { name: "All Users", href: "/super-admin/users", icon: <Shield className="h-5 w-5" /> },
    //         { name: "Analytics", href: "/super-admin/analytics", icon: <BarChart className="h-5 w-5" /> },

    //     ] : []),
    //     // ADMIN navigation
    //     ...(role === "ADMIN" ? [
    //         { name: "Members", href: "/admin/members", icon: <Users className="h-5 w-5" /> },
    //         { name: "Calendar", href: "/admin/calendar", icon: <Calendar className="h-5 w-5" /> },
    //         { name: "Products", href: "/admin/products", icon: <Package className="h-5 w-5" /> },
    //         { name: "Signup Forms", href: '/admin/signup-forms', icon: <FileText className="h-5 w-5" /> },
    //         { name: "Payments", href: "/admin/payments", icon: <CreditCard className="h-5 w-5" /> },
    //         { name: "Admin Panel", href: "/admin", icon: <Shield className="h-5 w-5" /> },
    //     ] : []),

    //     // MEMBER navigation
    //     ...(role === "MEMBER" ? [
    //         { name: "My QR Code", href: "/dashboard/qr", icon: <QrCode className="h-5 w-5" /> },
    //         { name: "Class Schedule", href: "/dashboard/calendar", icon: <Calendar className="h-5 w-5" /> },
    //         { name: "Payments", href: "/dashboard/payments", icon: <CreditCard className="h-5 w-5" /> },
    //         { name: "My Waivers", href: "/dashboard/waivers", icon: <FileText className="h-5 w-5" /> },
    //     ] : []),

    //     // TRAINER navigation
    //     ...(role === "TRAINER" ? [
    //         // { name: "Schedule", href: "/schedule", icon: <Calendar className="h-5 w-5" /> },
    //         { name: "My Schedule", href: "/dashboard/trainer/schedule", icon: <Calendar className="h-5 w-5" /> },
    //     ] : []),

    //     // Settings - everyone sees
    //     { name: "Settings", href: "/settings", icon: <Settings className="h-5 w-5" /> },
    // ];




    let finalNavItems: any[] = [];

    if (role === "SUPER_ADMIN") {
        finalNavItems = [
            { name: "Dashboard", href: "/super-admin", icon: <Home className="h-5 w-5" /> },
            { name: "All Users", href: "/super-admin/users", icon: <Shield className="h-5 w-5" /> },
            { name: "Analytics", href: "/super-admin/analytics", icon: <BarChart className="h-5 w-5" /> },
            { name: "Settings", href: "/settings", icon: <Settings className="h-5 w-5" /> },
        ];
    }

    else if (role === "ADMIN") {
        finalNavItems = [
            { name: "Dashboard", href: "/dashboard", icon: <Home className="h-5 w-5" /> },
            { name: "Members", href: "/admin/members", icon: <Users className="h-5 w-5" /> },
            { name: "Calendar", href: "/admin/calendar", icon: <Calendar className="h-5 w-5" /> },
            {
                name: "Management",
                icon: <Package className="h-5 w-5" />,
                dropdown: [
                    { name: "Products", href: "/admin/products", icon: <Package className="h-4 w-4" /> },
                    { name: "Signup Forms", href: "/admin/signup-forms", icon: <FileText className="h-4 w-4" /> },
                    { name: "Payments", href: "/admin/payments", icon: <CreditCard className="h-4 w-4" /> },
                ]
            },
            {
                name: "System",
                icon: <Shield className="h-5 w-5" />,
                dropdown: [
                    { name: "Admin Panel", href: "/admin", icon: <Shield className="h-4 w-4" /> },
                ]
            },
            { name: "Settings", href: "/settings", icon: <Settings className="h-5 w-5" /> },
        ];
    }

    else if (role === "MANAGER") {
        finalNavItems = [
            { name: "Dashboard", href: "/dashboard", icon: <Home className="h-5 w-5" /> },
            { name: "Members", href: "/admin/members", icon: <Users className="h-5 w-5" /> },
            { name: "Calendar", href: "/admin/calendar", icon: <Calendar className="h-5 w-5" /> },
            { name: "Settings", href: "/settings", icon: <Settings className="h-5 w-5" /> },
        ];
    }

    else if (role === "MEMBER") {
        finalNavItems = [
            { name: "Dashboard", href: "/dashboard", icon: <Home className="h-5 w-5" /> },
            { name: "Settings", href: "/settings", icon: <Settings className="h-5 w-5" /> },
        ];
    }







    const roleColors: Record<string, string> = {
        "ADMIN": "text-red-400",
        "MANAGER": "text-amber-400",
        "TRAINER": "text-green-400",
        "MEMBER": "text-blue-400",
    };

    const roleBgColors: Record<string, string> = {
        "ADMIN": "bg-red-600/20",
        "MANAGER": "bg-amber-600/20",
        "TRAINER": "bg-green-600/20",
        "MEMBER": "bg-blue-600/20",
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800">
            {/* ---------- Header ---------- */}
            <header className="sticky top-0 z-50 bg-gray-900/80 backdrop-blur-md border-b border-gray-800">
                <div className="container mx-auto px-4 sm:px-6">
                    <div className="flex items-center justify-between h-16">
                        {/* Left: Logo and Navigation */}
                        <div className="flex items-center space-x-4">
                            {/* Logo */}

                            {/* <Link href="/dashboard" className="flex items-center space-x-2 group"> */}
                            <Link href={role === "SUPER_ADMIN" ? "/super-admin" : "/dashboard"} className="flex items-center space-x-2 group">
                                <div className="p-2 bg-blue-600 rounded-lg group-hover:bg-blue-700 transition-colors">
                                    <Dumbbell className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-lg sm:text-xl font-bold tracking-tight text-white">
                                        Thinkauric
                                    </span>
                                    <span className="text-blue-400 text-xs font-medium">
                                        Studio Management
                                    </span>
                                </div>
                            </Link>

                            {/* Desktop Navigation */}
                            <nav className="hidden md:flex items-center space-x-1 ml-6">




                                {/* {navItems.map((item) => (
                                    <Link
                                        key={item.name}
                                        href={item.href}
                                        className="flex items-center space-x-2 px-3 py-2 rounded-lg text-gray-300 hover:text-white hover:bg-gray-800 transition-colors"
                                    >
                                        {item.icon}
                                        <span className="font-medium">{item.name}</span>
                                    </Link>
                                ))} */}
                                {/* {navItems.map((item) => {
                                    // ✅ FIX: Exact match for root, startsWith for others but with check
                                    const isActive = pathname === item.href ||
                                        (item.href !== '/' &&
                                            item.href !== '/admin' &&
                                            pathname.startsWith(item.href + '/'));

                                    return (
                                        <Link
                                            key={item.name}
                                            href={item.href}
                                            className={`
                    flex items-center space-x-2 px-4 py-2 rounded-lg 
                    transition-all duration-200 ease-in-out
                    ${isActive
                                                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-600/30'
                                                    : 'text-gray-300 hover:bg-gray-700 hover:text-white hover:shadow-md hover:scale-105'
                                                }
                `}
                                        >
                                            {item.icon}
                                            <span className="font-medium">{item.name}</span>
                                        </Link>
                                    );
                                })} */}



                                {finalNavItems.map((item) => {
                                    if (item.dropdown) {
                                        return (
                                            <div key={item.name} className="relative">
                                                <button
                                                    onClick={() => setOpenDropdown(openDropdown === item.name ? null : item.name)}
                                                    className="flex items-center space-x-2 px-4 py-2 rounded-lg text-gray-300 hover:bg-gray-700 hover:text-white transition-colors"
                                                >
                                                    {item.icon}
                                                    <span className="font-medium">{item.name}</span>
                                                    <ChevronDown className={`h-4 w-4 transition-transform ${openDropdown === item.name ? 'rotate-180' : ''}`} />
                                                </button>

                                                {openDropdown === item.name && (
                                                    <div className="absolute top-full left-0 mt-2 w-56 bg-gray-900 border border-gray-700 rounded-xl shadow-2xl py-2 z-50">
                                                        {item.dropdown.map((subItem: any) => (
                                                            <Link
                                                                key={subItem.name}
                                                                href={subItem.href}
                                                                className="flex items-center space-x-3 px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 hover:text-white"
                                                                onClick={() => setOpenDropdown(null)}
                                                            >
                                                                {subItem.icon}
                                                                <span>{subItem.name}</span>
                                                            </Link>
                                                        ))}
                                                    </div>
                                                )}
                                            </div>
                                        );
                                    }

                                    const isActive = pathname === item.href;

                                    return (
                                        <Link
                                            key={item.name}
                                            href={item.href}
                                            className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${isActive
                                                ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white"
                                                : "text-gray-300 hover:bg-gray-700 hover:text-white"
                                                }`}
                                        >
                                            {item.icon}
                                            <span className="font-medium">{item.name}</span>
                                        </Link>
                                    );
                                })}





                            </nav>
                        </div>

                        {/* Right: User Menu & Mobile Menu Button */}
                        <div className="flex items-center space-x-4">
                            {/* Notifications */}
                            <button className="p-2 text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg transition-colors relative">
                                <Bell className="h-5 w-5" />
                                <span className="absolute -top-1 -right-1 h-3 w-3 bg-red-500 rounded-full border border-gray-900"></span>
                            </button>

                            {/* User Menu */}
                            <div className="relative">
                                <button
                                    onClick={() => setUserMenuOpen(!userMenuOpen)}
                                    className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-800 transition-colors"
                                >
                                    <div className="hidden sm:flex flex-col items-end">
                                        <span className="text-sm font-semibold text-gray-100 drop-shadow-lg">
                                            {userEmail.split('@')[0]}
                                        </span>
                                        <span className={`text-xs text-gray-100 font-medium ${roleColors[role]}`}>
                                            {role.charAt(0) + role.slice(1).toLowerCase()}
                                        </span>
                                    </div>
                                    <div className={`p-2 rounded-lg ${roleBgColors[role]}`}>
                                        <User className={`h-5 text-gray-100 w-5 ${roleColors[role]}`} />
                                    </div>
                                    <ChevronDown className={`h-4 w-4 text-gray-400 transition-transform ${userMenuOpen ? 'rotate-180' : ''}`} />
                                </button>

                                {/* User Dropdown Menu */}
                                {userMenuOpen && (
                                    <div className="absolute right-0 mt-2 w-56 bg-gray-800 border border-gray-700 rounded-xl shadow-2xl py-2 z-50">
                                        <div className="px-4 py-3 border-b border-gray-700">
                                            <p className="text-sm font-medium text-white">{userEmail}</p>
                                            <p className={`text-xs text-gray-100 mt-1 ${roleColors[role]}`}>
                                                {role.charAt(0) + role.slice(1).toLowerCase()} Role
                                            </p>
                                        </div>
                                        <div className="py-2">
                                            <Link
                                                href="/profile"
                                                className="flex items-center px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 hover:text-white"
                                                onClick={() => setUserMenuOpen(false)}
                                            >
                                                <User className="h-4 w-4 mr-3" />
                                                My Profile
                                            </Link>
                                            <Link
                                                href="/settings"
                                                className="flex items-center px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 hover:text-white"
                                                onClick={() => setUserMenuOpen(false)}
                                            >
                                                <Settings className="h-4 w-4 mr-3" />
                                                Settings
                                            </Link>
                                        </div>

                                        {/* <Link href="/admin/signup-forms" className="flex items-center gap-3">
                                            <FileText className="h-5 w-5" />
                                            Signup Forms
                                        </Link> */}

                                        <div className="border-t border-gray-700 pt-2">
                                            <button
                                                onClick={() => {
                                                    setUserMenuOpen(false);
                                                    onLogout();
                                                }}
                                                className="flex items-center w-full px-4 py-2 text-sm text-red-400 hover:bg-gray-700"
                                            >
                                                <LogOut className="h-4 w-4 mr-3" />
                                                Sign Out
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Mobile Menu Button */}
                            <button
                                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                                className="md:hidden p-2 text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg transition-colors"
                            >
                                {mobileMenuOpen ? (
                                    <X className="h-6 w-6" />
                                ) : (
                                    <Menu className="h-6 w-6" />
                                )}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile Navigation Menu */}
                {mobileMenuOpen && (
                    <div className="md:hidden bg-gray-900/95 backdrop-blur-md border-b border-gray-800">
                        <div className="px-4 py-3 space-y-1">
                            {finalNavItems.map((item) => (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    className="flex items-center space-x-3 px-3 py-3 rounded-lg text-gray-300 hover:text-white hover:bg-gray-800 transition-colors"
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    {item.icon}
                                    <span className="font-medium">{item.name}</span>
                                </Link>
                            ))}
                            <div className="border-t border-gray-800 pt-3 mt-3">
                                <button
                                    onClick={() => {
                                        setMobileMenuOpen(false);
                                        onLogout();
                                    }}
                                    className="flex items-center space-x-3 w-full px-3 py-3 rounded-lg text-red-400 hover:bg-gray-800"
                                >
                                    <LogOut className="h-5 w-5" />
                                    <span className="font-medium">Sign Out</span>
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </header>

            {/* ---------- Page Content ---------- */}
            <main className="container mx-auto px-4 sm:px-6 py-6">
                {/* Page Header */}
                <div className="mb-8">
                    <h1 className="text-2xl sm:text-3xl font-bold text-white mb-2">
                        {title}
                    </h1>
                    <div className="flex items-center text-sm text-gray-400">
                        <Home className="h-4 w-4 mr-2" />
                        <span>Dashboard</span>
                        <span className="mx-2">/</span>
                        <span>{title}</span>
                    </div>
                </div>

                {/* Main Content */}
                <div className="bg-gray-800/30 backdrop-blur-sm rounded-2xl border border-gray-700 overflow-hidden">
                    {children}
                </div>

                {/* Footer */}
                <footer className="mt-8 text-center text-gray-500 text-sm">
                    <p>© {new Date().getFullYear()} Thinkauric Studio Management System</p>
                    <p className="mt-1">
                        Logged in as <span className={roleColors[role]}>{role}</span> •
                        Version 2.0 • {new Date().toLocaleDateString()}
                    </p>
                </footer>
            </main>
        </div>
    );
}