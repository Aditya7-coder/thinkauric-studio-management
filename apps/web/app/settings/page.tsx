'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import MemberSettings from '@/components/settings/MemberSettings';
import { Loader2 } from 'lucide-react';
import ManagerSettings from '@/components/settings/ManagerSettings';
import AdminSettings from '@/components/settings/AdminSettings';
import TrainerSettings from '@/components/settings/TrainerSettings';

export default function SettingsPage() {
    const { user, loading } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!loading && !user) {
            router.push('/login');
        }
    }, [user, loading, router]);

    if (loading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-blue-500" />
            </div>
        );
    }

    // Render settings based on user role
    switch (user?.role) {
        case 'ADMIN':
            return <AdminSettings />;
        case 'TRAINER':
            return <TrainerSettings />;
        case 'MEMBER':
            return <MemberSettings />;
        case 'MANAGER':
            return <ManagerSettings />;
        default:
            return <MemberSettings />;
    }
}