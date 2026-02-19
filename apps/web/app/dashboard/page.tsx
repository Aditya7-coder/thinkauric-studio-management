





"use client";
import { QRCodeSVG } from 'qrcode.react';

import { useEffect, useState } from "react";
import Link from "next/link";
import { api } from "@/lib/api";
import {
    Users,
    UserCog,
    MailWarning,
    ArrowRight,
    TrendingUp,
    Calendar,
    CreditCard,
    Activity,
    Shield,
    Loader2,
    Package,
    FileText,
    CalculatorIcon,
    CalendarDays
} from "lucide-react";
import { Card, CardContent } from '@/components/ui/card';

type Summary = {
    totalUsers: number;
    totalTrainers: number;
    pendingInvites: number;
    activeMemberships?: number;
    upcomingClasses?: number;
    recentPayments?: number;
};

export default function DashboardPage() {
    const [role, setRole] = useState<string | null>(null);
    const [summary, setSummary] = useState<Summary | null>(null);
    const [loading, setLoading] = useState(true);
    const [user, setUser] = useState<any>(null);
    const [todayCheckins, setTodayCheckins] = useState(0);





    // Add this inside your existing useEffect

    useEffect(() => {
        // ✅ 1. PEHLE CHECK-IN DATA FETCH KARO
        const fetchTodayCheckins = async () => {
            try {
                const token = localStorage.getItem('token');
                const response = await fetch(
                    `${process.env.NEXT_PUBLIC_API_URL}/api/checkins/today`,
                    {
                        credentials: 'include',
                        headers: {
                            'Authorization': `Bearer ${token}`
                        }
                    }
                );
                const data = await response.json();
                setTodayCheckins(data.total || 0);
            } catch (error) {
                console.error('Failed to fetch checkins:', error);
            }
        };

        fetchTodayCheckins();

        // ✅ 2. FIR AUTH DATA FETCH KARO (YEH PEHLE SE THA)
        api("/api/auth/me", "GET")
            .then((me) => {
                if (me.role === "SUPER_ADMIN") {
                    window.location.href = "/super-admin";
                    return;
                }

                setRole(me.role);

                if (me.role === "ADMIN" || me.role === "MANAGER") {
                    return Promise.all([
                        api("/api/admin/users", "GET"),
                        api("/api/admin/invites", "GET"),
                    ]);
                }
            })
            .then((res) => {
                if (!res) return;

                const [users, invites] = res;

                const trainers = users.filter((u: any) => u.role === "TRAINER");
                const pending = invites.filter((i: any) => !i.used);
                const activeMemberships = users.filter(
                    (u: any) => u.membership && u.isActive
                ).length;

                setSummary({
                    totalUsers: users.length,
                    totalTrainers: trainers.length,
                    pendingInvites: pending.length,
                    activeMemberships,
                    upcomingClasses: 8,
                    recentPayments: 12,
                });
            })
            .catch(() => { })
            .finally(() => {
                setLoading(false);
            });
    }, []);




    /* ---------------- Trainer Dashboard ---------------- */
    if (role === "TRAINER") {
        return (
            <div className="p-6">
                <h2 className="text-2xl font-bold text-white mb-2">Trainer Dashboard</h2>
                <p className="text-gray-400 mb-6">Your workspace is ready.</p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                    <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-xl border border-gray-700">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="font-semibold text-white">Today's Schedule</h3>
                            <Calendar className="h-5 w-5 text-blue-400" />
                        </div>
                        <p className="text-gray-400">No classes scheduled for today.</p>
                        <button className="mt-4 text-blue-400 hover:text-blue-300 text-sm flex items-center gap-1">
                            View full schedule <ArrowRight className="h-4 w-4" />
                        </button>
                    </div>

                    <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-xl border border-gray-700">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="font-semibold text-white">Assigned Members</h3>
                            <Users className="h-5 w-5 text-green-400" />
                        </div>
                        <p className="text-gray-400">You have 5 active clients.</p>
                        <button className="mt-4 text-blue-400 hover:text-blue-300 text-sm flex items-center gap-1">
                            Manage clients <ArrowRight className="h-4 w-4" />
                        </button>
                    </div>
                </div>
            </div>
        );
    }


    /* ---------------- NEW: Member Dashboard ---------------- */
    if (role === "MEMBER") {
        return (
            <div className="p-6">
                <div className="mb-8">
                    <h1 className="text-2xl sm:text-3xl font-bold text-white mb-2">
                        Member Dashboard
                    </h1>
                    <p className="text-gray-400">
                        Welcome to your personal dashboard
                    </p>
                </div>

                {/* Stats Grid for Members */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                    {/* Active Membership Card */}
                    <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-xl border border-gray-700 hover:border-gray-600 transition-colors">
                        <div className="flex items-center justify-between mb-4">
                            <div>
                                <p className="text-sm text-gray-400 mb-1">Active Membership</p>
                                <p className="text-2xl sm:text-3xl font-bold text-white">
                                    Active
                                </p>
                            </div>
                            <div className="p-3 bg-green-600/20 rounded-lg">
                                <Activity className="h-6 w-6 text-green-400" />
                            </div>
                        </div>
                        <div className="text-sm text-gray-400">
                            Monthly plan • Renews in 15 days
                        </div>
                    </div>

                    {/* Classes Booked Card */}
                    <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-xl border border-gray-700 hover:border-gray-600 transition-colors">
                        <div className="flex items-center justify-between mb-4">
                            <div>
                                <p className="text-sm text-gray-400 mb-1">Classes This Month</p>
                                <p className="text-2xl sm:text-3xl font-bold text-white">
                                    8
                                </p>
                            </div>
                            <div className="p-3 bg-blue-600/20 rounded-lg">
                                <Calendar className="h-6 w-6 text-blue-400" />
                            </div>
                        </div>
                        <div className="text-sm text-gray-400">
                            2 classes scheduled this week
                        </div>
                    </div>

                    {/* Check-ins Card */}
                    <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-xl border border-gray-700 hover:border-gray-600 transition-colors">
                        <div className="flex items-center justify-between mb-4">
                            <div>
                                <p className="text-sm text-gray-400 mb-1">Monthly Check-ins</p>
                                <p className="text-2xl sm:text-3xl font-bold text-white">
                                    12
                                </p>
                            </div>
                            <div className="p-3 bg-purple-600/20 rounded-lg">
                                <Users className="h-6 w-6 text-purple-400" />
                            </div>
                        </div>
                        <div className="text-sm text-gray-400">
                            Last visit: Today
                        </div>
                    </div>



                    {/* // Add stats card */}
                    <Card className="bg-gray-800/30 border-gray-700">
                        <CardContent className="pt-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-gray-400">Today's Check-ins</p>
                                    <p className="text-3xl font-bold text-white">{todayCheckins}</p>
                                </div>
                                <Activity className="h-8 w-8 text-green-500" />
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Quick Actions for Members */}
                <div className="mt-8">
                    <h2 className="text-xl font-semibold text-white mb-6">Quick Actions</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

                        <Link
                            href="/dashboard/book-class"
                            className="group bg-gray-800/30 hover:bg-gray-800/50 p-6 rounded-xl border border-gray-700 hover:border-blue-500 transition-all duration-200"
                        >
                            <div className="flex items-center justify-between mb-3">
                                <Calendar className="h-6 w-6 text-blue-400 group-hover:text-blue-300" />
                                <ArrowRight className="h-5 w-5 text-gray-500 group-hover:text-blue-400 transition-transform group-hover:translate-x-1" />
                            </div>
                            <h3 className="font-medium text-white mb-2">Book a Class</h3>
                            <p className="text-sm text-gray-400">
                                View schedule and book classes
                            </p>
                        </Link>

                        <Link
                            href="/dashboard/my-billing"
                            className="group bg-gray-800/30 hover:bg-gray-800/50 p-6 rounded-xl border border-gray-700 hover:border-green-500 transition-all duration-200"
                        >
                            <div className="flex items-center justify-between mb-3">
                                <CreditCard className="h-6 w-6 text-green-400 group-hover:text-green-300" />
                                <ArrowRight className="h-5 w-5 text-gray-500 group-hover:text-green-400 transition-transform group-hover:translate-x-1" />
                            </div>
                            <h3 className="font-medium text-white mb-2">My Billing</h3>
                            <p className="text-sm text-gray-400">
                                View payments and update billing
                            </p>
                        </Link>

                        <Link
                            href="/dashboard/my-profile"
                            className="group bg-gray-800/30 hover:bg-gray-800/50 p-6 rounded-xl border border-gray-700 hover:border-purple-500 transition-all duration-200"
                        >
                            <div className="flex items-center justify-between mb-3">
                                <UserCog className="h-6 w-6 text-purple-400 group-hover:text-purple-300" />
                                <ArrowRight className="h-5 w-5 text-gray-500 group-hover:text-purple-400 transition-transform group-hover:translate-x-1" />
                            </div>
                            <h3 className="font-medium text-white mb-2">My Profile</h3>
                            <p className="text-sm text-gray-400">
                                Update personal information
                            </p>
                        </Link>



                        <Link
                            href="/check-in"
                            className="group bg-gray-800/30 hover:bg-gray-800/50 p-6 rounded-xl border border-gray-700 hover:border-amber-500 transition-all duration-200 relative overflow-hidden"
                        >
                            <div className="flex items-center justify-between mb-3">
                                <Activity className="h-6 w-6 text-amber-400 group-hover:text-amber-300" />
                                <ArrowRight className="h-5 w-5 text-gray-500 group-hover:text-amber-400 transition-transform group-hover:translate-x-1" />
                            </div>
                            <h3 className="font-medium text-white mb-2">Check-in QR</h3>
                            <p className="text-sm text-gray-400 mb-4">
                                View your check-in QR code
                            </p>


                            <div className="absolute bottom-2 right-2 text-xs text-amber-400 opacity-0 group-hover:opacity-100 transition-opacity">
                                Click to enlarge →
                            </div>
                        </Link>

                    </div>
                </div>

                {/* Recent Activity for Members */}
                <div className="mt-12">
                    <h2 className="text-xl font-semibold text-white mb-6">Recent Activity</h2>
                    <div className="bg-gray-800/30 rounded-xl border border-gray-700 p-6">
                        <div className="space-y-4">
                            <div className="flex items-center justify-between p-3 bg-gray-900/50 rounded-lg">
                                <div className="flex items-center">
                                    <Calendar className="h-5 w-5 text-blue-400 mr-3" />
                                    <div>
                                        <p className="text-white">Morning Yoga Class</p>
                                        <p className="text-sm text-gray-400">Booked for tomorrow</p>
                                    </div>
                                </div>
                                <span className="text-sm text-gray-400">Today</span>
                            </div>
                            <div className="flex items-center justify-between p-3 bg-gray-900/50 rounded-lg">
                                <div className="flex items-center">
                                    <CreditCard className="h-5 w-5 text-green-400 mr-3" />
                                    <div>
                                        <p className="text-white">Monthly Payment</p>
                                        <p className="text-sm text-gray-400">Payment processed</p>
                                    </div>
                                </div>
                                <span className="text-sm text-gray-400">2 days ago</span>
                            </div>
                            <div className="flex items-center justify-between p-3 bg-gray-900/50 rounded-lg">
                                <div className="flex items-center">
                                    <Users className="h-5 w-5 text-purple-400 mr-3" />
                                    <div>
                                        <p className="text-white">Gym Check-in</p>
                                        <p className="text-sm text-gray-400">Visited the gym</p>
                                    </div>
                                </div>
                                <span className="text-sm text-gray-400">3 days ago</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    }



    /* ---------------- Admin Dashboard ---------------- */
    if (role === "ADMIN") {
        return (
            <div className="p-4 sm:p-6">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-2xl sm:text-3xl font-bold text-white mb-2">
                        Admin Dashboard
                    </h1>
                    <p className="text-gray-400">
                        Manage your studio operations, users, and analytics
                    </p>
                </div>

                {loading ? (
                    <div className="flex items-center justify-center h-64">
                        <div className="text-center">
                            <Loader2 className="h-8 w-8 animate-spin text-blue-500 mx-auto mb-4" />
                            <p className="text-gray-400">Loading dashboard data...</p>
                        </div>
                    </div>
                ) : summary && (
                    <>
                        {/* Stats Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-8">
                            {/* Total Users Card */}
                            <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-xl border border-gray-700 hover:border-gray-600 transition-colors">
                                <div className="flex items-center justify-between mb-4">
                                    <div>
                                        <p className="text-sm text-gray-400 mb-1">Total Users</p>
                                        <p className="text-2xl sm:text-3xl font-bold text-white">
                                            {summary.totalUsers}
                                        </p>
                                    </div>
                                    <div className="p-3 bg-blue-600/20 rounded-lg">
                                        <Users className="h-6 w-6 text-blue-400" />
                                    </div>
                                </div>
                                <div className="flex items-center text-sm text-gray-400">
                                    <TrendingUp className="h-4 w-4 mr-1 text-green-400" />
                                    <span>+{Math.floor(summary.totalUsers * 0.12)} this month</span>
                                </div>
                            </div>

                            {/* Trainers Card */}
                            <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-xl border border-gray-700 hover:border-gray-600 transition-colors">
                                <div className="flex items-center justify-between mb-4">
                                    <div>
                                        <p className="text-sm text-gray-400 mb-1">Trainers</p>
                                        <p className="text-2xl sm:text-3xl font-bold text-white">
                                            {summary.totalTrainers}
                                        </p>
                                    </div>
                                    <div className="p-3 bg-green-600/20 rounded-lg">
                                        <UserCog className="h-6 w-6 text-green-400" />
                                    </div>
                                </div>
                                <div className="text-sm text-gray-400">
                                    {summary.totalTrainers === 0 ? "No trainers" :
                                        summary.totalTrainers === 1 ? "1 active trainer" :
                                            `${summary.totalTrainers} active trainers`}
                                </div>
                            </div>

                            {/* Pending Invites Card */}
                            <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-xl border border-gray-700 hover:border-gray-600 transition-colors">
                                <div className="flex items-center justify-between mb-4">
                                    <div>
                                        <p className="text-sm text-gray-400 mb-1">Pending Invites</p>
                                        <p className="text-2xl sm:text-3xl font-bold text-white">
                                            {summary.pendingInvites}
                                        </p>
                                    </div>
                                    <div className="p-3 bg-amber-600/20 rounded-lg">
                                        <MailWarning className="h-6 w-6 text-amber-400" />
                                    </div>
                                </div>
                                <div className="text-sm text-gray-400">
                                    {summary.pendingInvites === 0 ? "All invites processed" :
                                        "Needs attention"}
                                </div>
                            </div>

                            {/* Additional Stats */}
                            <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-xl border border-gray-700 hover:border-gray-600 transition-colors">
                                <div className="flex items-center justify-between mb-4">
                                    <div>
                                        <p className="text-sm text-gray-400 mb-1">Active Memberships</p>
                                        <p className="text-2xl sm:text-3xl font-bold text-white">
                                            {summary.activeMemberships || 0}
                                        </p>
                                    </div>
                                    <div className="p-3 bg-purple-600/20 rounded-lg">
                                        <Activity className="h-6 w-6 text-purple-400" />
                                    </div>
                                </div>
                                <div className="text-sm text-gray-400">
                                    Active subscription plans
                                </div>
                            </div>

                            <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-xl border border-gray-700 hover:border-gray-600 transition-colors">
                                <div className="flex items-center justify-between mb-4">
                                    <div>
                                        <p className="text-sm text-gray-400 mb-1">Upcoming Classes</p>
                                        <p className="text-2xl sm:text-3xl font-bold text-white">
                                            {summary.upcomingClasses || 0}
                                        </p>
                                    </div>
                                    <div className="p-3 bg-cyan-600/20 rounded-lg">
                                        <Calendar className="h-6 w-6 text-cyan-400" />
                                    </div>
                                </div>
                                <div className="text-sm text-gray-400">
                                    Scheduled for next 7 days
                                </div>
                            </div>

                            <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-xl border border-gray-700 hover:border-gray-600 transition-colors">
                                <div className="flex items-center justify-between mb-4">
                                    <div>
                                        <p className="text-sm text-gray-400 mb-1">Recent Payments</p>
                                        <p className="text-2xl sm:text-3xl font-bold text-white">
                                            {summary.recentPayments || 0}
                                        </p>
                                    </div>
                                    <div className="p-3 bg-emerald-600/20 rounded-lg">
                                        <CreditCard className="h-6 w-6 text-emerald-400" />
                                    </div>
                                </div>
                                <div className="text-sm text-gray-400">
                                    Last 30 days
                                </div>
                            </div>
                        </div>

                        {/* Quick Actions */}
                        <div className="mt-12">
                            <h2 className="text-xl font-semibold text-white mb-6">Quick Actions</h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">


                                <Link
                                    href="/admin"
                                    className="group bg-gray-800/30 hover:bg-gray-800/50 p-6 rounded-xl border border-gray-700 hover:border-blue-500 transition-all duration-200"
                                >
                                    <div className="flex items-center justify-between mb-3">
                                        <Users className="h-6 w-6 text-blue-400 group-hover:text-blue-300" />
                                        <ArrowRight className="h-5 w-5 text-gray-500 group-hover:text-blue-400 transition-transform group-hover:translate-x-1" />
                                    </div>
                                    <h3 className="font-medium text-white mb-2">Member Directory</h3>
                                    <p className="text-sm text-gray-400">
                                        View and manage all registered studio members
                                    </p>
                                </Link>



                                <Link
                                    href="admin/members?role=trainer"
                                    className="group bg-gray-800/30 hover:bg-gray-800/50 p-6 rounded-xl border border-gray-700 hover:border-amber-500 transition-all duration-200"
                                >
                                    <div className="flex items-center justify-between mb-3">
                                        <UserCog className="h-6 w-6 text-amber-400 group-hover:text-amber-300" />
                                        <ArrowRight className="h-5 w-5 text-gray-500 group-hover:text-amber-400 transition-transform group-hover:translate-x-1" />
                                    </div>
                                    <h3 className="font-medium text-white mb-2">Trainer Directory</h3>
                                    <p className="text-sm text-gray-400">
                                        View all trainers and their account details
                                    </p>
                                </Link>



                                <Link
                                    href="/admin/products"
                                    className="group bg-gray-800/30 hover:bg-gray-800/50 p-6 rounded-xl border border-gray-700 hover:border-green-500 transition-all duration-200"
                                >
                                    <div className="flex items-center justify-between mb-3">
                                        <Package className="h-6 w-6 text-green-400 group-hover:text-green-300" />
                                        <ArrowRight className="h-5 w-5 text-gray-500 group-hover:text-green-400 transition-transform group-hover:translate-x-1" />
                                    </div>
                                    <h3 className="font-medium text-white mb-2">Product Catalog</h3>
                                    <p className="text-sm text-gray-400">
                                        View and manage available membership products
                                    </p>
                                </Link>



                                <Link
                                    href="/admin/payments"
                                    className="group bg-gray-800/30 hover:bg-gray-800/50 p-6 rounded-xl border border-gray-700 hover:border-purple-500 transition-all duration-200"
                                >
                                    <div className="flex items-center justify-between mb-3">
                                        <CreditCard className="h-6 w-6 text-purple-400 group-hover:text-purple-300" />
                                        <ArrowRight className="h-5 w-5 text-gray-500 group-hover:text-purple-400 transition-transform group-hover:translate-x-1" />
                                    </div>
                                    <h3 className="font-medium text-white mb-2">Payment Records</h3>
                                    <p className="text-sm text-gray-400">
                                        View transaction history and payment activity
                                    </p>
                                </Link>





                                <Link
                                    href="/admin/signup-forms"
                                    className="group bg-gray-800/30 hover:bg-gray-800/50 p-6 rounded-xl border border-gray-700 hover:border-indigo-500 transition-all duration-200"
                                >
                                    <div className="flex items-center justify-between mb-3">
                                        <FileText className="h-6 w-6 text-indigo-400 group-hover:text-indigo-300" />
                                        <ArrowRight className="h-5 w-5 text-gray-500 group-hover:text-indigo-400 transition-transform group-hover:translate-x-1" />
                                    </div>
                                    <h3 className="font-medium text-white mb-2">Signup Forms</h3>
                                    <p className="text-sm text-gray-400">
                                        View and manage member registration forms
                                    </p>
                                </Link>



                                <Link
                                    href="/admin/calendar"
                                    className="group bg-gray-800/30 hover:bg-gray-800/50 p-6 rounded-xl border border-gray-700 hover:border-orange-500 transition-all duration-200"
                                >
                                    <div className="flex items-center justify-between mb-3">
                                        <Calendar className="h-6 w-6 text-orange-400 group-hover:text-orange-300" />
                                        <ArrowRight className="h-5 w-5 text-gray-500 group-hover:text-orange-400 transition-transform group-hover:translate-x-1" />
                                    </div>
                                    <h3 className="font-medium text-white mb-2">Class Schedule</h3>
                                    <p className="text-sm text-gray-400">
                                        View and manage upcoming classes and sessions
                                    </p>
                                </Link>



                                {/* Today's Check-ins */}
                                <Link
                                    href="/admin/checkins"
                                    className="group bg-gray-800/30 hover:bg-gray-800/50 p-6 rounded-xl border border-gray-700 hover:border-green-500 transition-all duration-200"
                                >
                                    <div className="flex items-center justify-between mb-3">
                                        <Activity className="h-6 w-6 text-green-400 group-hover:text-green-300" />
                                        <ArrowRight className="h-5 w-5 text-gray-500 group-hover:text-green-400 transition-transform group-hover:translate-x-1" />
                                    </div>

                                    <h3 className="font-medium text-white mb-2">
                                        Today's Check-ins
                                    </h3>

                                    <p className="text-sm text-gray-400">
                                        View all member check-ins for today
                                    </p>
                                </Link>



                            </div>
                        </div>




                        {/* Recent Activity (Placeholder) */}
                        <div className="mt-12">
                            <h2 className="text-xl font-semibold text-white mb-6">Recent Activity</h2>
                            <div className="bg-gray-800/30 rounded-xl border border-gray-700 p-6">
                                <div className="text-center py-8">
                                    <Activity className="h-12 w-12 text-gray-600 mx-auto mb-4" />
                                    <h3 className="text-lg font-medium text-gray-300 mb-2">
                                        Activity Feed
                                    </h3>
                                    <p className="text-gray-500 max-w-md mx-auto">
                                        User registrations, class bookings, and payments will appear here.
                                    </p>
                                    <button className="mt-4 text-blue-400 hover:text-blue-300 text-sm">
                                        Configure activity tracking →
                                    </button>
                                </div>
                            </div>
                        </div>
                    </>
                )}
            </div>
        );
    }



    /* ---------------- Manager Dashboard ---------------- */
    if (role === "MANAGER") {
        return (
            <div className="p-4 sm:p-6">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-2xl sm:text-3xl font-bold text-white mb-2">
                        Manager Dashboard
                    </h1>
                    <p className="text-gray-400">
                        View studio operations (read-only access)
                    </p>
                </div>

                {loading ? (
                    <div className="flex items-center justify-center h-64">
                        <div className="text-center">
                            <Loader2 className="h-8 w-8 animate-spin text-blue-500 mx-auto mb-4" />
                            <p className="text-gray-400">Loading dashboard data...</p>
                        </div>
                    </div>
                ) : (
                    summary && (
                        <>
                            {/* Stats Grid */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-8">
                                {/* Total Users */}
                                <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-xl border border-gray-700 hover:border-gray-600 transition-colors">
                                    <div className="flex items-center justify-between mb-4">
                                        <div>
                                            <p className="text-sm text-gray-400 mb-1">Total Users</p>
                                            <p className="text-2xl sm:text-3xl font-bold text-white">
                                                {summary.totalUsers}
                                            </p>
                                        </div>
                                        <div className="p-3 bg-blue-600/20 rounded-lg">
                                            <Users className="h-6 w-6 text-blue-400" />
                                        </div>
                                    </div>
                                </div>

                                {/* Trainers */}
                                <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-xl border border-gray-700 hover:border-gray-600 transition-colors">
                                    <div className="flex items-center justify-between mb-4">
                                        <div>
                                            <p className="text-sm text-gray-400 mb-1">Trainers</p>
                                            <p className="text-2xl sm:text-3xl font-bold text-white">
                                                {summary.totalTrainers}
                                            </p>
                                        </div>
                                        <div className="p-3 bg-green-600/20 rounded-lg">
                                            <UserCog className="h-6 w-6 text-green-400" />
                                        </div>
                                    </div>
                                </div>

                                {/* Active Memberships */}
                                <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-xl border border-gray-700 hover:border-gray-600 transition-colors">
                                    <div className="flex items-center justify-between mb-4">
                                        <div>
                                            <p className="text-sm text-gray-400 mb-1">
                                                Active Memberships
                                            </p>
                                            <p className="text-2xl sm:text-3xl font-bold text-white">
                                                {summary.activeMemberships || 0}
                                            </p>
                                        </div>
                                        <div className="p-3 bg-purple-600/20 rounded-lg">
                                            <Activity className="h-6 w-6 text-purple-400" />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Quick Actions */}
                            <div className="mt-12">
                                <h2 className="text-xl font-semibold text-white mb-6">
                                    Quick Actions
                                </h2>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {/* View Members */}
                                    <Link
                                        href="/admin/members?role=member"
                                        className="group bg-gray-800/30 hover:bg-gray-800/50 p-6 rounded-xl border border-gray-700 hover:border-blue-500 transition-all duration-200"
                                    >
                                        <div className="flex items-center justify-between mb-3">
                                            <Users className="h-6 w-6 text-blue-400 group-hover:text-blue-300" />
                                            <ArrowRight className="h-5 w-5 text-gray-500 group-hover:text-blue-400 transition-transform group-hover:translate-x-1" />
                                        </div>

                                        <h3 className="font-medium text-white mb-2">
                                            View Members
                                        </h3>
                                        <p className="text-sm text-gray-400">
                                            Browse all studio members
                                        </p>
                                    </Link>

                                    {/* View Trainers */}
                                    <Link
                                        href="/admin/members?role=trainer"
                                        className="group bg-gray-800/30 hover:bg-gray-800/50 p-6 rounded-xl border border-gray-700 hover:border-green-500 transition-all duration-200"
                                    >
                                        <div className="flex items-center justify-between mb-3">
                                            <UserCog className="h-6 w-6 text-green-400 group-hover:text-green-300" />
                                            <ArrowRight className="h-5 w-5 text-gray-500 group-hover:text-green-400 transition-transform group-hover:translate-x-1" />
                                        </div>

                                        <h3 className="font-medium text-white mb-2">
                                            View Trainers
                                        </h3>
                                        <p className="text-sm text-gray-400">
                                            View all trainers
                                        </p>
                                    </Link>

                                    {/* View Payments */}
                                    <Link
                                        href="/admin/payments"
                                        className="group bg-gray-800/30 hover:bg-gray-800/50 p-6 rounded-xl border border-gray-700 hover:border-yellow-500 transition-all duration-200"
                                    >
                                        <div className="flex items-center justify-between mb-3">
                                            <CreditCard className="h-6 w-6 text-yellow-400 group-hover:text-yellow-300" />
                                            <ArrowRight className="h-5 w-5 text-gray-500 group-hover:text-yellow-400 transition-transform group-hover:translate-x-1" />
                                        </div>

                                        <h3 className="font-medium text-white mb-2">
                                            View Payments
                                        </h3>
                                        <p className="text-sm text-gray-400">
                                            View all payments
                                        </p>
                                    </Link>

                                    {/* View Products */}
                                    <Link
                                        href="/admin/products"
                                        className="group bg-gray-800/30 hover:bg-gray-800/50 p-6 rounded-xl border border-gray-700 hover:border-purple-500 transition-all duration-200"
                                    >
                                        <div className="flex items-center justify-between mb-3">
                                            <Package className="h-6 w-6 text-purple-400 group-hover:text-purple-300" />
                                            <ArrowRight className="h-5 w-5 text-white-500 group-hover:text-purple-400 transition-transform group-hover:translate-x-1" />
                                        </div>

                                        <h3 className="font-medium text-white mb-2">
                                            View Products
                                        </h3>
                                        <p className="text-sm text-gray-400">
                                            View all products
                                        </p>
                                    </Link>

                                    {/* View Classes */}
                                    <Link
                                        href="/admin/calendar"
                                        className="group bg-gray-800/30 hover:bg-gray-800/50 p-6 rounded-xl border border-gray-700 hover:border-pink-500 transition-all duration-200"
                                    >
                                        <div className="flex items-center justify-between mb-3">
                                            <CalendarDays className="h-6 w-6 text-pink-400 group-hover:text-pink-300" />
                                            <ArrowRight className="h-5 w-5 text-gray-500 group-hover:text-pink-400 transition-transform group-hover:translate-x-1" />
                                        </div>

                                        <h3 className="font-medium text-white mb-2">
                                            View Classes
                                        </h3>
                                        <p className="text-sm text-gray-400">
                                            View all classes
                                        </p>
                                    </Link>


                                </div>
                            </div>
                        </>
                    )
                )}
            </div>
        );
    }







    return (
        <div className="p-6 flex items-center justify-center h-64">
            <div className="text-center">
                <Loader2 className="h-8 w-8 animate-spin text-blue-500 mx-auto mb-4" />
                <p className="text-gray-400">Loading dashboard...</p>
            </div>
        </div>
    );
}