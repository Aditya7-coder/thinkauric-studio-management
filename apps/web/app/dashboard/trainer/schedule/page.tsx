'use client';

import { useState, useEffect } from 'react';
import { Calendar, dateFnsLocalizer } from 'react-big-calendar';
import {format} from 'date-fns/format';
import {parse} from 'date-fns/parse';
import {startOfWeek} from 'date-fns/startOfWeek';
import {getDay} from 'date-fns/getDay';
import {enUS} from 'date-fns/locale/en-US';
// import '@/app/admin/calendar/calendar.css';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar as CalendarIcon, Clock, MapPin, Users, ChevronLeft, Home } from 'lucide-react';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';

const localizer = dateFnsLocalizer({
    format,
    parse,
    startOfWeek,
    getDay,
    locales: { 'en-US': enUS },
});

interface Class {
    _id: string;
    name: string;
    description: string;
    startTime: Date;
    endTime: Date;
    capacity: number;
    bookedCount: number;
    location: string;
}

export default function TrainerSchedulePage() {
    const router = useRouter();
    const [events, setEvents] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchMyClasses();
    }, []);

    const fetchMyClasses = async () => {
        try {
            const response = await fetch(
                `${process.env.NEXT_PUBLIC_API_URL}/api/classes/trainer/my-classes`,
                { credentials: 'include' }
            );
            const data = await response.json();

            const calendarEvents = data.classes.map((cls: Class) => ({
                id: cls._id,
                title: cls.name,
                start: new Date(cls.startTime),
                end: new Date(cls.endTime),
                resource: cls
            }));
            setEvents(calendarEvents);
        } catch (error) {
            toast.error('Failed to load your classes');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 p-4 md:p-6 lg:p-8">
            <div className="max-w-7xl mx-auto space-y-6">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <div className="flex items-center gap-2 text-sm text-gray-400 mb-2">
                            <Home className="h-4 w-4" />
                            <span>Dashboard</span>
                            <span>/</span>
                            <span className="text-white">My Schedule</span>
                        </div>
                        <h1 className="text-3xl md:text-4xl font-bold text-white">My Classes</h1>
                        <p className="text-gray-400 mt-2">View your upcoming assigned classes</p>
                    </div>
                    <Badge className="bg-green-600/20 text-green-400 border-green-700 px-4 py-2">
                        Trainer
                    </Badge>
                </div>

                {/* Calendar */}
                <Card className="bg-gray-800/30 border-gray-700 backdrop-blur-sm">
                    <CardContent className="p-4">
                        {loading ? (
                            <div className="h-96 flex items-center justify-center">
                                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-500"></div>
                            </div>
                        ) : events.length === 0 ? (
                            <div className="h-96 flex flex-col items-center justify-center">
                                <CalendarIcon className="h-12 w-12 text-gray-500 mb-4" />
                                <p className="text-gray-400 text-lg">No classes assigned yet</p>
                                <p className="text-sm text-gray-500 mt-2">Your schedule will appear here</p>
                            </div>
                        ) : (
                            <div className="h-[600px]">
                                <Calendar
                                    localizer={localizer}
                                    events={events}
                                    startAccessor="start"
                                    endAccessor="end"
                                    style={{ height: '100%' }}
                                    views={['week', 'day']}
                                    defaultView="week"
                                    min={new Date(0, 0, 0, 6, 0)}
                                    max={new Date(0, 0, 0, 22, 0)}
                                />
                            </div>
                        )}
                    </CardContent>
                </Card>

                {/* Today's Classes */}
                {!loading && events.length > 0 && (
                    <Card className="bg-gray-800/30 border-gray-700">
                        <CardHeader>
                            <CardTitle className="text-white">Today's Classes</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-3">
                                {events
                                    .filter(event => {
                                        const today = new Date();
                                        return event.start.toDateString() === today.toDateString();
                                    })
                                    .map((event) => (
                                        <div key={event.id} className="flex items-center justify-between p-3 bg-gray-900/50 rounded-lg">
                                            <div>
                                                <p className="font-medium text-white">{event.title}</p>
                                                <div className="flex items-center gap-4 mt-1 text-sm text-gray-400">
                                                    <span className="flex items-center gap-1">
                                                        <Clock className="h-3 w-3" />
                                                        {format(event.start, 'h:mm a')} - {format(event.end, 'h:mm a')}
                                                    </span>
                                                    <span className="flex items-center gap-1">
                                                        <MapPin className="h-3 w-3" />
                                                        {event.resource.location || 'Main Gym'}
                                                    </span>
                                                    <span className="flex items-center gap-1">
                                                        <Users className="h-3 w-3" />
                                                        {event.resource.bookedCount}/{event.resource.capacity}
                                                    </span>
                                                </div>
                                            </div>
                                            <Badge className="bg-green-600/20 text-green-400">
                                                {event.resource.bookedCount} booked
                                            </Badge>
                                        </div>
                                    ))}
                            </div>
                        </CardContent>
                    </Card>
                )}
            </div>
        </div>
    );
}