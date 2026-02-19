'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Calendar, Clock, MapPin, Users, Dumbbell } from 'lucide-react';
import Link from 'next/link';
import AppLayout from '@/components/AppLayout';
import { useAuth } from '@/context/AuthContext';

export default function BookClassPage() {
    const { user } = useAuth();

    const classes = [
        {
            id: 1,
            name: 'Morning Yoga Flow',
            trainer: 'Sarah Johnson',
            time: 'Mon, Wed, Fri • 9:00 AM',
            duration: '60 min',
            capacity: '20',
            booked: '15',
            location: 'Studio 1',
            level: 'All Levels'
        },
        {
            id: 2,
            name: 'HIIT Bootcamp',
            trainer: 'Mike Williams',
            time: 'Tue, Thu • 6:00 PM',
            duration: '45 min',
            capacity: '15',
            booked: '12',
            location: 'Main Gym',
            level: 'Intermediate'
        },
        {
            id: 3,
            name: 'Evening Restorative Yoga',
            trainer: 'Emma Davis',
            time: 'Mon, Wed • 7:00 PM',
            duration: '75 min',
            capacity: '12',
            booked: '8',
            location: 'Studio 2',
            level: 'All Levels'
        }
    ];

    return (
        // <AppLayout
        //     title="Book a Class"
        //     userEmail={user?.email || ''}
        //     role={user?.role || 'MEMBER'}
        //     onLogout={() => { }}
        // >
        <div className="p-6 space-y-6">
            {/* Header */}
            <div>
                <h1 className="text-2xl font-bold text-white">Book a Class</h1>
                <p className="text-gray-400 mt-1">Browse and book available classes</p>
            </div>

            {/* Class Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {classes.map((cls) => (
                    <Card key={cls.id} className="bg-gray-800/30 border-gray-700 hover:border-blue-500 transition-colors">
                        <CardHeader>
                            <div className="flex justify-between items-start">
                                <div>
                                    <CardTitle className="text-white">{cls.name}</CardTitle>
                                    <p className="text-sm text-gray-400 mt-1">with {cls.trainer}</p>
                                </div>
                                <div className="p-2 bg-blue-600/20 rounded-lg">
                                    <Dumbbell className="h-5 w-5 text-blue-400" />
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-3">
                            <div className="flex items-center text-gray-300">
                                <Calendar className="h-4 w-4 mr-2 text-gray-500" />
                                <span className="text-sm">{cls.time}</span>
                            </div>
                            <div className="flex items-center text-gray-300">
                                <Clock className="h-4 w-4 mr-2 text-gray-500" />
                                <span className="text-sm">{cls.duration}</span>
                            </div>
                            <div className="flex items-center text-gray-300">
                                <MapPin className="h-4 w-4 mr-2 text-gray-500" />
                                <span className="text-sm">{cls.location}</span>
                            </div>
                            <div className="flex items-center text-gray-300">
                                <Users className="h-4 w-4 mr-2 text-gray-500" />
                                <span className="text-sm">{cls.booked}/{cls.capacity} booked</span>
                            </div>
                            <div className="flex justify-between items-center mt-4">
                                <span className="text-xs text-gray-500">{cls.level}</span>
                                <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                                    Book Now
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Coming Soon Message */}
            <Card className="bg-gray-800/30 border-gray-700">
                <CardContent className="pt-6 text-center py-8">
                    <Calendar className="h-12 w-12 text-gray-500 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-white mb-2">More classes coming soon!</h3>
                    <p className="text-gray-400">Check back later for updated schedule</p>
                </CardContent>
            </Card>
        </div>
    );
}