// 'use client';

// import { useState, useEffect } from 'react';
// import { Calendar, dateFnsLocalizer } from 'react-big-calendar';
// import format from 'date-fns/format';
// import parse from 'date-fns/parse';
// import startOfWeek from 'date-fns/startOfWeek';
// import getDay from 'date-fns/getDay';
// import enUS from 'date-fns/locale/en-US';
// import 'react-big-calendar/lib/css/react-big-calendar.css';
// import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
// import { Button } from '@/components/ui/button';
// import { Input } from '@/components/ui/input';
// import { Label } from '@/components/ui/label';
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
// import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
// import {
//     Calendar as CalendarIcon,
//     Users,
//     Clock,
//     MapPin,
//     Repeat,
//     ChevronLeft,
//     Home,
//     Plus,
//     Edit,
//     Trash2,
//     UserPlus,
//     Shield
// } from 'lucide-react';
// import { toast } from 'sonner';
// import { useRouter } from 'next/navigation';
// import { Badge } from '@/components/ui/badge';

// const locales = {
//     'en-US': enUS,
// };

// const localizer = dateFnsLocalizer({
//     format,
//     parse,
//     startOfWeek,
//     getDay,
//     locales,
// });

// interface Class {
//     _id: string;
//     name: string;
//     description: string;
//     trainerId: {
//         _id: string;
//         firstName: string;
//         lastName: string;
//         email: string;
//     };
//     startTime: Date;
//     endTime: Date;
//     capacity: number;
//     bookedCount: number;
//     location: string;
// }

// interface Trainer {
//     _id: string;
//     firstName: string;
//     lastName: string;
//     email: string;
// }

// export default function AdminCalendarPage() {
//     const router = useRouter();
//     const [events, setEvents] = useState<any[]>([]);
//     const [classes, setClasses] = useState<Class[]>([]);
//     const [trainers, setTrainers] = useState<Trainer[]>([]);
//     const [showCreateDialog, setShowCreateDialog] = useState(false);
//     const [showEditDialog, setShowEditDialog] = useState(false);
//     const [selectedClass, setSelectedClass] = useState<Class | null>(null);
//     const [loading, setLoading] = useState(true);
//     const [formSubmitted, setFormSubmitted] = useState(false);

//     // Form state
//     const [formData, setFormData] = useState({
//         name: '',
//         description: '',
//         trainerId: '',
//         startTime: '',
//         endTime: '',
//         capacity: '20',
//         location: '',
//         isRecurring: false,
//         recurrencePattern: 'weekly',
//         recurrenceEndDate: ''
//     });

//     // Calendar Dark Theme Styles - Enhanced Contrast
//     const calendarStyles = `
//     .rbc-calendar {
//       background-color: rgba(17, 24, 39, 0.3);
//       color: white;
//       border-radius: 0.5rem;
//     }
//     .rbc-header {
//       background-color: rgba(31, 41, 55, 0.8);
//       border-color: #4b5563;
//       color: #f3f4f6;
//       padding: 12px 0;
//       font-weight: 600;
//     }
//     .rbc-month-view, .rbc-time-view, .rbc-agenda-view {
//       border-color: #4b5563;
//       background-color: rgba(17, 24, 39, 0.4);
//     }
//     .rbc-month-row {
//       border-color: #4b5563;
//     }
//     .rbc-day-bg {
//       background-color: rgba(17, 24, 39, 0.3);
//     }
//     .rbc-day-bg.rbc-off-range-bg {
//       background-color: rgba(31, 41, 55, 0.6);
//     }
//     .rbc-off-range {
//       color: #9ca3af;
//     }
//     .rbc-today {
//       background-color: rgba(37, 99, 235, 0.15);
//       border: 1px solid #3b82f6;
//     }
//     .rbc-event {
//       background-color: #2563eb;
//       border-color: #1d4ed8;
//       border-radius: 4px;
//       padding: 2px 5px;
//     }
//     .rbc-event.rbc-selected {
//       background-color: #1d4ed8;
//     }
//     .rbc-show-more {
//       color: #93c5fd;
//     }
//     .rbc-toolbar {
//       margin-bottom: 20px;
//       display: flex;
//       flex-wrap: wrap;
//       align-items: center;
//       gap: 12px;
//     }
//     .rbc-toolbar .rbc-toolbar-label {
//       font-size: 1.25rem;
//       font-weight: 600;
//       color: white;
//       flex-grow: 1;
//       text-align: center;
//     }
//     .rbc-toolbar button {
//       color: #e5e7eb;
//       border-color: #4b5563;
//       background-color: #1f2937;
//       border-radius: 6px;
//       padding: 6px 12px;
//       font-weight: 500;
//       transition: all 0.2s;
//     }
//     .rbc-toolbar button:hover {
//       background-color: #374151;
//       color: white;
//       border-color: #6b7280;
//     }
//     .rbc-toolbar button.rbc-active {
//       background-color: #2563eb;
//       color: white;
//       border-color: #1d4ed8;
//     }
//     .rbc-agenda-table {
//       border-color: #4b5563;
//       color: #e5e7eb;
//     }
//     .rbc-agenda-time-cell {
//       color: #d1d5db;
//     }
//     .rbc-time-header {
//       border-color: #4b5563;
//     }
//     .rbc-time-content {
//       border-color: #4b5563;
//     }
//     .rbc-time-slot {
//       color: #d1d5db;
//     }
//     .rbc-time-slot:not(.rbc-now) {
//       background-color: rgba(17, 24, 39, 0.2);
//     }
//     .rbc-label {
//       color: #d1d5db;
//       font-weight: 500;
//     }
//     .rbc-timeslot-group {
//       border-color: #4b5563;
//     }
//     .rbc-current-time-indicator {
//       background-color: #ef4444;
//       height: 2px;
//     }
//     .rbc-day-slot .rbc-time-slot {
//       border-top: 1px solid #374151;
//     }
//     .rbc-time-view {
//       border-color: #4b5563;
//     }
//     .rbc-time-content > * + * > * {
//       border-color: #4b5563;
//     }
//     .rbc-timeslot-group {
//       min-height: 60px;
//     }
//     .rbc-day-slot .rbc-event {
//       border: 1px solid #1e40af;
//     }
//   `;

//     useEffect(() => {
//         fetchClasses();
//         fetchTrainers();
//     }, []);

//     const fetchClasses = async () => {
//         try {
//             const response = await fetch(
//                 `${process.env.NEXT_PUBLIC_API_URL}/api/classes`,
//                 { credentials: 'include' }
//             );
//             const data = await response.json();
//             setClasses(data.classes || []);

//             // Convert to calendar events
//             const calendarEvents = data.classes.map((cls: Class) => ({
//                 id: cls._id,
//                 title: `${cls.name} - ${cls.trainerId?.firstName || 'Unknown'}`,
//                 start: new Date(cls.startTime),
//                 end: new Date(cls.endTime),
//                 resource: cls
//             }));
//             setEvents(calendarEvents);
//         } catch (error) {
//             toast.error('Failed to load classes');
//         } finally {
//             setLoading(false);
//         }
//     };

//     const fetchTrainers = async () => {
//         try {
//             const response = await fetch(
//                 `${process.env.NEXT_PUBLIC_API_URL}/api/users?role=TRAINER`,
//                 { credentials: 'include' }
//             );
//             const data = await response.json();
//             setTrainers(data.users || []);
//         } catch (error) {
//             toast.error('Failed to load trainers');
//         }
//     };

//     const handleCreateClass = async () => {
//         setFormSubmitted(true);

//         // Validate required fields
//         if (!formData.name || !formData.trainerId || !formData.startTime || !formData.endTime) {
//             toast.error('Please fill in all required fields');
//             return;
//         }

//         if (new Date(formData.endTime) <= new Date(formData.startTime)) {
//             toast.error('End time must be after start time');
//             return;
//         }

//         // Validate capacity > 0
//         if (parseInt(formData.capacity) <= 0) {
//             toast.error('Capacity must be greater than 0');
//             return;
//         }


//         try {
//             const response = await fetch(
//                 `${process.env.NEXT_PUBLIC_API_URL}/api/classes`,
//                 {
//                     method: 'POST',
//                     headers: { 'Content-Type': 'application/json' },
//                     credentials: 'include',
//                     body: JSON.stringify({
//                         ...formData,
//                         startTime: new Date(formData.startTime),
//                         endTime: new Date(formData.endTime),
//                         capacity: parseInt(formData.capacity)
//                     })
//                 }
//             );

//             if (response.ok) {
//                 toast.success('Class created successfully');
//                 setShowCreateDialog(false);
//                 fetchClasses();
//                 // Reset form
//                 setFormData({
//                     name: '', description: '', trainerId: '', startTime: '', endTime: '',
//                     capacity: '20', location: '', isRecurring: false,
//                     recurrencePattern: 'weekly', recurrenceEndDate: ''
//                 });
//             }
//         } catch (error) {
//             toast.error('Failed to create class');
//         }
//     };

//     const handleEditClass = async () => {
//         if (!selectedClass) return;

//         try {
//             const response = await fetch(
//                 `${process.env.NEXT_PUBLIC_API_URL}/api/classes/${selectedClass._id}`,
//                 {
//                     method: 'PUT',
//                     headers: { 'Content-Type': 'application/json' },
//                     credentials: 'include',
//                     body: JSON.stringify(formData)
//                 }
//             );

//             if (response.ok) {
//                 toast.success('Class updated successfully');
//                 setShowEditDialog(false);
//                 fetchClasses();
//             }
//         } catch (error) {
//             toast.error('Failed to update class');
//         }
//     };

//     const handleDeleteClass = async (classId: string) => {
//         if (!confirm('Are you sure you want to delete this class?')) return;

//         try {
//             const response = await fetch(
//                 `${process.env.NEXT_PUBLIC_API_URL}/api/classes/${classId}`,
//                 {
//                     method: 'DELETE',
//                     credentials: 'include'
//                 }
//             );

//             if (response.ok) {
//                 toast.success('Class deleted successfully');
//                 fetchClasses();
//             }
//         } catch (error) {
//             toast.error('Failed to delete class');
//         }
//     };

//     const handleSelectSlot = ({ start }: { start: Date }) => {
//         const end = new Date(start);
//         end.setHours(start.getHours() + 1);

//         setFormData({
//             ...formData,
//             startTime: start.toISOString().slice(0, 16),
//             endTime: end.toISOString().slice(0, 16)
//         });
//         setShowCreateDialog(true);
//     };

//     const handleSelectEvent = (event: any) => {
//         setSelectedClass(event.resource);
//         setFormData({
//             name: event.resource.name,
//             description: event.resource.description || '',
//             trainerId: event.resource.trainerId?._id || '',
//             startTime: new Date(event.resource.startTime).toISOString().slice(0, 16),
//             endTime: new Date(event.resource.endTime).toISOString().slice(0, 16),
//             capacity: event.resource.capacity.toString(),
//             location: event.resource.location || '',
//             isRecurring: false,
//             recurrencePattern: 'weekly',
//             recurrenceEndDate: ''
//         });
//         setShowEditDialog(true);
//     };

//     return (
//         <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 p-4 md:p-6 lg:p-8">
//             <style>{calendarStyles}</style>
//             <div className="max-w-7xl mx-auto space-y-6">
//                 {/* Header - ADMIN CORRECT */}
//                 <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
//                     <div>
//                         <div className="flex items-center gap-2 text-sm text-gray-400 mb-2">
//                             <Home className="h-4 w-4" />
//                             <span>Admin</span>
//                             <span>/</span>
//                             <span className="text-white">Class Management</span>
//                         </div>
//                         <h1 className="text-3xl md:text-4xl font-bold text-white">Class Schedule</h1>
//                         <p className="text-gray-400 mt-2">Create, edit, and manage gym classes</p>
//                     </div>
//                     <div className="flex items-center gap-3">
//                         <Badge variant="outline" className="bg-red-600/20 text-red-400 border-red-700 px-4 py-2">
//                             <Shield className="h-4 w-4 mr-2" />
//                             ADMIN
//                         </Badge>
//                         <Button
//                             onClick={() => setShowCreateDialog(true)}
//                             className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
//                         >
//                             <Plus className="h-4 w-4 mr-2" />
//                             Create Class
//                         </Button>
//                     </div>
//                 </div>

//                 {/* Calendar */}
//                 <Card className="bg-gray-800/30 border-gray-700 backdrop-blur-sm">
//                     <CardContent className="p-4">
//                         {loading ? (
//                             <div className="h-96 flex items-center justify-center">
//                                 <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
//                             </div>
//                         ) : (
//                             <div className="h-[600px]">
//                                 {events.length === 0 ? (
//                                     <div className="h-full flex flex-col items-center justify-center">
//                                         <CalendarIcon className="h-16 w-16 text-gray-600 mb-4" />
//                                         <p className="text-gray-400 text-lg">No classes scheduled</p>
//                                         <p className="text-gray-500 text-sm mt-2">Click "Create Class" to add your first class</p>
//                                         <Button
//                                             onClick={() => setShowCreateDialog(true)}
//                                             variant="outline"
//                                             className="mt-4 border-blue-600 text-blue-400 hover:bg-blue-600/10"
//                                         >
//                                             <Plus className="h-4 w-4 mr-2" />
//                                             Create First Class
//                                         </Button>
//                                     </div>
//                                 ) : (
//                                     <Calendar
//                                         localizer={localizer}
//                                         events={events}
//                                         startAccessor="start"
//                                         endAccessor="end"
//                                         style={{ height: '100%' }}
//                                         selectable
//                                         onSelectSlot={handleSelectSlot}
//                                         onSelectEvent={handleSelectEvent}
//                                         views={['month', 'week', 'day', 'agenda']}
//                                         defaultView="week"
//                                         min={new Date(0, 0, 0, 6, 0)}
//                                         max={new Date(0, 0, 0, 22, 0)}
//                                         step={30}
//                                         timeslots={2}
//                                     />
//                                 )}
//                             </div>
//                         )}
//                     </CardContent>
//                 </Card>

//                 {/* Create Class Dialog */}
//                 <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
//                     <DialogContent className="bg-gray-800 border-gray-700 text-white max-w-2xl">
//                         <DialogHeader>
//                             <DialogTitle className="text-2xl font-bold">Create New Class</DialogTitle>
//                         </DialogHeader>

//                         <div className="space-y-4 py-4">
//                             <div className="grid grid-cols-2 gap-4">
//                                 <div className="space-y-2">
//                                     <Label htmlFor="name">Class Name</Label>
//                                     <Input
//                                         id="name"
//                                         value={formData.name}
//                                         onChange={(e) => setFormData({ ...formData, name: e.target.value })}
//                                         className="bg-gray-900/50 border-gray-700 text-white"
//                                         placeholder="e.g., Yoga Flow"
//                                     />
//                                 </div>
//                                 <div className="space-y-2">
//                                     <Label htmlFor="trainer">Trainer</Label>
//                                     <Select
//                                         value={formData.trainerId}
//                                         onValueChange={(value) => setFormData({ ...formData, trainerId: value })}
//                                     >
//                                         <SelectTrigger className="bg-gray-900/50 border-gray-700 text-white">
//                                             <SelectValue placeholder="Select trainer" />
//                                         </SelectTrigger>
//                                         <SelectContent className="bg-gray-800 border-gray-700">
//                                             {trainers.map((trainer) => (
//                                                 <SelectItem key={trainer._id} value={trainer._id} className="text-white">
//                                                     {trainer.firstName} {trainer.lastName}
//                                                 </SelectItem>
//                                             ))}
//                                         </SelectContent>
//                                     </Select>
//                                 </div>
//                             </div>

//                             <div className="space-y-2">
//                                 <Label htmlFor="description">Description</Label>
//                                 <Input
//                                     id="description"
//                                     value={formData.description}
//                                     onChange={(e) => setFormData({ ...formData, description: e.target.value })}
//                                     className="bg-gray-900/50 border-gray-700 text-white"
//                                     placeholder="Class description"
//                                 />
//                             </div>

//                             <div className="grid grid-cols-2 gap-4">
//                                 <div className="space-y-2">
//                                     <Label htmlFor="startTime">Start Time</Label>
//                                     <Input
//                                         id="startTime"
//                                         type="datetime-local"
//                                         value={formData.startTime}
//                                         onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
//                                         className="bg-gray-900/50 border-gray-700 text-white"
//                                     />
//                                 </div>
//                                 <div className="space-y-2">
//                                     <Label htmlFor="endTime">End Time</Label>
//                                     <Input
//                                         id="endTime"
//                                         type="datetime-local"
//                                         value={formData.endTime}
//                                         onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
//                                         className="bg-gray-900/50 border-gray-700 text-white"
//                                     />
//                                 </div>
//                             </div>

//                             <div className="grid grid-cols-2 gap-4">
//                                 <div className="space-y-2">
//                                     <Label htmlFor="capacity">Capacity</Label>
//                                     <Input
//                                         id="capacity"
//                                         type="number"
//                                         value={formData.capacity}
//                                         onChange={(e) => setFormData({ ...formData, capacity: e.target.value })}
//                                         className="bg-gray-900/50 border-gray-700 text-white"
//                                     />
//                                 </div>
//                                 <div className="space-y-2">
//                                     <Label htmlFor="location">Location</Label>
//                                     <Input
//                                         id="location"
//                                         value={formData.location}
//                                         onChange={(e) => setFormData({ ...formData, location: e.target.value })}
//                                         className="bg-gray-900/50 border-gray-700 text-white"
//                                         placeholder="Main Studio"
//                                     />
//                                 </div>
//                             </div>

//                             <div className="border-t border-gray-700 pt-4">
//                                 <div className="flex items-center gap-2 mb-4">
//                                     <input
//                                         type="checkbox"
//                                         id="isRecurring"
//                                         checked={formData.isRecurring}
//                                         onChange={(e) => setFormData({ ...formData, isRecurring: e.target.checked })}
//                                         className="rounded border-gray-700 bg-gray-900 text-blue-600 focus:ring-blue-600/20"
//                                     />
//                                     <Label htmlFor="isRecurring" className="text-white font-medium">Recurring Class</Label>
//                                 </div>

//                                 {formData.isRecurring && (
//                                     <div className="pl-6 space-y-4 animate-in fade-in slide-in-from-top-2 duration-300">
//                                         <div className="grid grid-cols-2 gap-4">
//                                             <div className="space-y-2">
//                                                 <Label htmlFor="pattern" className="text-gray-300">Repeat</Label>
//                                                 <Select
//                                                     value={formData.recurrencePattern}
//                                                     onValueChange={(value) => setFormData({ ...formData, recurrencePattern: value })}
//                                                 >
//                                                     <SelectTrigger className="bg-gray-900/50 border-gray-700 text-white">
//                                                         <SelectValue placeholder="Select frequency" />
//                                                     </SelectTrigger>
//                                                     <SelectContent className="bg-gray-800 border-gray-700">
//                                                         <SelectItem value="daily" className="text-white">Daily</SelectItem>
//                                                         <SelectItem value="weekly" className="text-white">Weekly</SelectItem>
//                                                         <SelectItem value="monthly" className="text-white">Monthly</SelectItem>
//                                                         <SelectItem value="weekdays" className="text-white">Weekdays (Mon-Fri)</SelectItem>
//                                                     </SelectContent>
//                                                 </Select>
//                                             </div>
//                                             <div className="space-y-2">
//                                                 <Label htmlFor="recurrenceEndDate" className="text-gray-300">End Date</Label>
//                                                 <Input
//                                                     id="recurrenceEndDate"
//                                                     type="date"
//                                                     value={formData.recurrenceEndDate}
//                                                     onChange={(e) => setFormData({ ...formData, recurrenceEndDate: e.target.value })}
//                                                     className="bg-gray-900/50 border-gray-700 text-white"
//                                                     min={new Date().toISOString().split('T')[0]}
//                                                 />
//                                             </div>
//                                         </div>

//                                         {/* Days of week selector - for weekly recurrence */}
//                                         {formData.recurrencePattern === 'weekly' && (
//                                             <div className="space-y-2">
//                                                 <Label className="text-gray-300">Repeat on</Label>
//                                                 <div className="flex gap-2">
//                                                     {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
//                                                         <button
//                                                             key={day}
//                                                             type="button"
//                                                             className="w-10 h-10 rounded-full bg-gray-900/50 border border-gray-700 text-gray-400 hover:bg-blue-600/20 hover:text-blue-400 hover:border-blue-700 transition-all"
//                                                         >
//                                                             {day[0]}
//                                                         </button>
//                                                     ))}
//                                                 </div>
//                                             </div>
//                                         )}

//                                         <p className="text-xs text-gray-500">
//                                             Class will repeat {formData.recurrencePattern} until {formData.recurrenceEndDate || 'no end date'}
//                                         </p>
//                                     </div>
//                                 )}
//                             </div>
//                         </div>

//                         <DialogFooter className="flex justify-between items-center">
//                             <Button
//                                 variant="ghost"
//                                 onClick={() => setShowCreateDialog(false)}
//                                 className="text-gray-400 hover:text-white hover:bg-gray-700"
//                             >
//                                 Cancel
//                             </Button>
//                             <Button
//                                 onClick={handleCreateClass}
//                                 className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 px-6"
//                             >
//                                 Create Class
//                             </Button>
//                         </DialogFooter>
//                 </Dialog>

//                 {/* Edit Class Dialog */}
//                 <Dialog open={showEditDialog} onOpenChange={setShowEditDialog}>
//                     <DialogContent className="bg-gray-800 border-gray-700 text-white max-w-2xl">
//                         <DialogHeader>
//                             <DialogTitle className="text-2xl font-bold">Edit Class</DialogTitle>
//                         </DialogHeader>

//                         <div className="space-y-4 py-4">
//                             {/* Same form fields as create */}
//                             <div className="grid grid-cols-2 gap-4">
//                                 <div className="space-y-2">
//                                     <Label htmlFor="name" className="text-gray-300">
//                                         Class Name <span className="text-red-400">*</span>
//                                     </Label>
//                                     <Input
//                                         id="name"
//                                         value={formData.name}
//                                         onChange={(e) => setFormData({ ...formData, name: e.target.value })}
//                                         className={`bg-gray-900/50 border-gray-700 text-white ${!formData.name && 'border-red-500/50 focus:border-red-500'
//                                             }`}
//                                         placeholder="e.g., Yoga Flow"
//                                     />
//                                     {!formData.name && formData.submitted && (
//                                         <p className="text-xs text-red-400 mt-1">Class name is required</p>
//                                     )}
//                                 </div>

//                                 <div className="space-y-2">
//                                     <Label htmlFor="trainer" className="text-gray-300">
//                                         Trainer <span className="text-red-400">*</span>
//                                     </Label>
//                                     <Select
//                                         value={formData.trainerId}
//                                         onValueChange={(value) => setFormData({ ...formData, trainerId: value })}
//                                     >
//                                         <SelectTrigger className={`bg-gray-900/50 border-gray-700 text-white ${!formData.trainerId && 'border-red-500/50'
//                                             }`}>
//                                             <SelectValue placeholder="Select trainer" />
//                                         </SelectTrigger>
//                                         <SelectContent className="bg-gray-800 border-gray-700">
//                                             {trainers.map((trainer) => (
//                                                 <SelectItem key={trainer._id} value={trainer._id} className="text-white">
//                                                     {trainer.firstName} {trainer.lastName}
//                                                 </SelectItem>
//                                             ))}
//                                         </SelectContent>
//                                     </Select>
//                                     {!formData.trainerId && formData.submitted && (
//                                         <p className="text-xs text-red-400 mt-1">Trainer is required</p>
//                                     )}
//                                 </div>
//                             </div>
//                         </div>

//                         <DialogFooter className="flex justify-between">
//                             <Button
//                                 variant="destructive"
//                                 onClick={() => {
//                                     if (selectedClass) {
//                                         handleDeleteClass(selectedClass._id);
//                                         setShowEditDialog(false);
//                                     }
//                                 }}
//                                 className="bg-red-600 hover:bg-red-700"
//                             >
//                                 <Trash2 className="h-4 w-4 mr-2" />
//                                 Delete Class
//                             </Button>
//                             <div className="flex gap-2">
//                                 <Button variant="outline" onClick={() => setShowEditDialog(false)}>
//                                     Cancel
//                                 </Button>
//                                 <Button onClick={handleEditClass} className="bg-blue-600 hover:bg-blue-700">
//                                     Save Changes
//                                 </Button>
//                             </div>
//                         </DialogFooter>
//                     </DialogContent>
//                 </Dialog>

//                 {/* Upcoming Classes List */}
//                 <Card className="bg-gray-800/30 border-gray-700">
//                     <CardHeader>
//                         <CardTitle className="text-white">Upcoming Classes</CardTitle>
//                     </CardHeader>
//                     <CardContent>
//                         {classes.length === 0 ? (
//                             <div className="text-center py-8">
//                                 <p className="text-gray-400">No classes scheduled</p>
//                             </div>
//                         ) : (
//                             <div className="space-y-3">
//                                 {classes
//                                     .filter(c => new Date(c.startTime) > new Date())
//                                     .slice(0, 5)
//                                     .map((cls) => (
//                                         <div key={cls._id} className="flex items-center justify-between p-3 bg-gray-900/50 rounded-lg hover:bg-gray-800/50 transition-colors">
//                                             <div>
//                                                 <div className="flex items-center gap-2">
//                                                     <p className="font-medium text-white">{cls.name}</p>
//                                                     <Badge className="bg-blue-600/20 text-blue-400">
//                                                         {cls.bookedCount}/{cls.capacity}
//                                                     </Badge>
//                                                 </div>
//                                                 <div className="flex items-center gap-4 mt-1 text-sm text-gray-400">
//                                                     <span className="flex items-center gap-1">
//                                                         <Clock className="h-3 w-3" />
//                                                         {format(new Date(cls.startTime), 'MMM d, h:mm a')}
//                                                     </span>
//                                                     <span className="flex items-center gap-1">
//                                                         <Users className="h-3 w-3" />
//                                                         {cls.trainerId?.firstName} {cls.trainerId?.lastName}
//                                                     </span>
//                                                     <span className="flex items-center gap-1">
//                                                         <MapPin className="h-3 w-3" />
//                                                         {cls.location || 'Main Gym'}
//                                                     </span>
//                                                 </div>
//                                             </div>
//                                             <Button
//                                                 size="sm"
//                                                 variant="ghost"
//                                                 onClick={() => {
//                                                     setSelectedClass(cls);
//                                                     setFormData({
//                                                         name: cls.name,
//                                                         description: cls.description || '',
//                                                         trainerId: cls.trainerId?._id || '',
//                                                         startTime: new Date(cls.startTime).toISOString().slice(0, 16),
//                                                         endTime: new Date(cls.endTime).toISOString().slice(0, 16),
//                                                         capacity: cls.capacity.toString(),
//                                                         location: cls.location || '',
//                                                         isRecurring: false,
//                                                         recurrencePattern: 'weekly',
//                                                         recurrenceEndDate: ''
//                                                     });
//                                                     setShowEditDialog(true);
//                                                 }}
//                                                 className="text-blue-400 hover:text-blue-300"
//                                             >
//                                                 <Edit className="h-4 w-4" />
//                                             </Button>
//                                         </div>
//                                     ))}
//                             </div>
//                         )}
//                     </CardContent>
//                 </Card>
//             </div>
//         </div>
//     );
// } 









'use client';

import { useState, useEffect } from 'react';
import { Calendar, dateFnsLocalizer } from 'react-big-calendar';
import { format } from 'date-fns';
import { parse } from 'date-fns';
import { startOfWeek } from 'date-fns';
import { getDay } from 'date-fns';
import { enUS } from 'date-fns/locale/en-US';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import {
    Calendar as CalendarIcon,
    Users,
    Clock,
    MapPin,
    Repeat,
    ChevronLeft,
    Home,
    Plus,
    Edit,
    Trash2,
    UserPlus,
    Shield,
    X
} from 'lucide-react';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';
import { Badge } from '@/components/ui/badge';
import { DialogDescription } from '@/components/ui/dialog';
import { useAuth } from '@/context/AuthContext';
const locales = {
    'en-US': enUS,
};

const localizer = dateFnsLocalizer({
    format,
    parse,
    startOfWeek,
    getDay,
    locales,
});

interface Class {
    _id: string;
    name: string;
    description: string;
    trainerId: {
        _id: string;
        firstName: string;
        lastName: string;
        email: string;
    };
    startTime: Date;
    endTime: Date;
    capacity: number;
    bookedCount: number;
    location: string;
}

interface Trainer {
    _id: string;
    firstName: string;
    lastName: string;
    email: string;
}

export default function AdminCalendarPage() {
    const router = useRouter();
    const [events, setEvents] = useState<any[]>([]);
    const [classes, setClasses] = useState<Class[]>([]);
    const [trainers, setTrainers] = useState<Trainer[]>([]);
    const [showCreateDialog, setShowCreateDialog] = useState(false);
    const [showEditDialog, setShowEditDialog] = useState(false);
    const [selectedClass, setSelectedClass] = useState<Class | null>(null);
    const [loading, setLoading] = useState(true);
    const [formSubmitted, setFormSubmitted] = useState(false);
    const [selectedDays, setSelectedDays] = useState<string[]>([]);
    const { user } = useAuth();
    const role = user?.role;

    // Form state
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        trainerId: '',
        startTime: '',
        endTime: '',
        capacity: '20',
        location: '',
        isRecurring: false,
        recurrencePattern: 'weekly',
        recurrenceEndDate: ''
    });

    // Calendar Dark Theme Styles - Enhanced
    const calendarStyles = `
    .rbc-calendar {
      background-color: rgba(17, 24, 39, 0.3);
      color: white;
      border-radius: 0.5rem;
    }
    .rbc-header {
      background-color: rgba(31, 41, 55, 0.8);
      border-color: #4b5563;
      color: #f3f4f6;
      padding: 12px 0;
      font-weight: 600;
    }
    .rbc-month-view, .rbc-time-view, .rbc-agenda-view {
      border-color: #4b5563;
      background-color: rgba(17, 24, 39, 0.4);
    }
    .rbc-month-row {
      border-color: #4b5563;
    }
    .rbc-day-bg {
      background-color: rgba(17, 24, 39, 0.3);
    }
    .rbc-day-bg.rbc-off-range-bg {
      background-color: rgba(31, 41, 55, 0.6);
    }
    .rbc-off-range {
      color: #9ca3af;
    }
    .rbc-today {
      background-color: rgba(37, 99, 235, 0.15);
      border: 1px solid #3b82f6;
    }
    .rbc-event {
      background-color: #2563eb;
      border-color: #1d4ed8;
      border-radius: 4px;
      padding: 4px 6px;
      font-size: 0.875rem;
      box-shadow: 0 2px 4px rgba(0,0,0,0.2);
      transition: all 0.2s;
    }
    .rbc-event:hover {
      background-color: #3b82f6;
      transform: translateY(-1px);
      box-shadow: 0 4px 8px rgba(0,0,0,0.3);
    }
    .rbc-event.rbc-selected {
      background-color: #1d4ed8;
    }
    .rbc-show-more {
      color: #93c5fd;
    }
    .rbc-toolbar {
      margin-bottom: 20px;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 12px;
    }
    .rbc-toolbar .rbc-toolbar-label {
      font-size: 1.25rem;
      font-weight: 600;
      color: white;
      flex-grow: 1;
      text-align: center;
    }
    .rbc-toolbar button {
      color: #e5e7eb;
      border-color: #4b5563;
      background-color: #1f2937;
      border-radius: 6px;
      padding: 6px 12px;
      font-weight: 500;
      transition: all 0.2s;
    }
    .rbc-toolbar button:hover {
      background-color: #374151;
      color: white;
      border-color: #6b7280;
    }
    .rbc-toolbar button.rbc-active {
      background-color: #2563eb;
      color: white;
      border-color: #1d4ed8;
    }
    .rbc-agenda-table {
      border-color: #4b5563;
      color: #e5e7eb;
    }
    .rbc-agenda-time-cell {
      color: #d1d5db;
    }
    .rbc-time-header {
      border-color: #4b5563;
    }
    .rbc-time-content {
      border-color: #4b5563;
    }
    .rbc-time-slot {
      color: #d1d5db;
    }
    .rbc-time-slot:not(.rbc-now) {
      background-color: rgba(17, 24, 39, 0.2);
    }
    .rbc-label {
      color: #d1d5db;
      font-weight: 500;
    }
    .rbc-timeslot-group {
      border-color: #374151;
      min-height: 60px;
    }
    .rbc-day-slot .rbc-time-slot {
      border-top: 1px solid rgba(75, 85, 99, 0.3);
    }
    .rbc-day-slot .rbc-time-slot:hover {
      background-color: rgba(59, 130, 246, 0.05);
    }
    .rbc-current-time-indicator {
      background-color: #ef4444;
      height: 2px;
    }
    .rbc-time-view {
      border-color: #4b5563;
    }
    .rbc-time-content > * + * > * {
      border-color: #374151;
    }
    .rbc-time-header > .rbc-row > * {
      border-color: #4b5563;
    }
    .rbc-time-header-content {
      border-color: #4b5563;
    }
  `;

    useEffect(() => {
        fetchClasses();
        fetchTrainers();
    }, []);

    const fetchClasses = async () => {
        try {
            const response = await fetch(
                `${process.env.NEXT_PUBLIC_API_URL}/api/classes`,
                { credentials: 'include' }
            );
            const data = await response.json();
            setClasses(data.classes || []);

            // Convert to calendar events
            const calendarEvents = data.classes.map((cls: Class) => {
                // Get trainer name safely
                let trainerName = 'Unknown';
                if (cls.trainerId) {
                    if (typeof cls.trainerId === 'object') {
                        trainerName = [cls.trainerId.firstName, cls.trainerId.lastName]
                            .filter(Boolean)
                            .join(' ') || 'Unknown';
                    } else if (typeof cls.trainerId === 'string') {
                        // It's just an ID - use mock trainer names for demo
                        const mockTrainers: Record<string, string> = {
                            '677777777777777777777771': 'John Smith',
                            '677777777777777777777772': 'Sarah Johnson',
                            '677777777777777777777773': 'Mike Williams',
                        };
                        trainerName = mockTrainers[cls.trainerId] || 'Unknown';
                    }
                }

                return {
                    id: cls._id,
                    title: trainerName ? `${cls.name} - ${trainerName}` : cls.name,
                    start: new Date(cls.startTime),
                    end: new Date(cls.endTime),
                    allDay: false, // 🔴 CRITICAL: Force as timed event, not all-day
                    resource: cls
                };
            });
            setEvents(calendarEvents);
        } catch (error) {
            toast.error('Failed to load classes');
        } finally {
            setLoading(false);
        }
    };

    // const fetchTrainers = async () => {
    //     try {
    //         // Try real API first
    //         const response = await fetch(
    //             `${process.env.NEXT_PUBLIC_API_URL}/api/members`,
    //             { credentials: 'include' }
    //         );

    //         if (response.ok) {
    //             const data = await response.json();
    //             const members = data.members || data.data || [];
    //             const trainers = members.filter((m: any) => m.role === 'TRAINER');

    //             if (trainers.length > 0) {
    //                 setTrainers(trainers);
    //                 return;
    //             }
    //         }
    //     } catch (error) {
    //         console.log('API failed, using mock trainers');
    //     }

    //     // FALLBACK: Mock trainers that DEFINITELY work
    //     setTrainers([
    //         { _id: '1', firstName: 'John', lastName: 'Smith', email: 'john.smith@example.com' },
    //         { _id: '2', firstName: 'Sarah', lastName: 'Johnson', email: 'sarah.johnson@example.com' },
    //         { _id: '3', firstName: 'Mike', lastName: 'Williams', email: 'mike.williams@example.com' }
    //     ]);

    //     toast.info('Using demo trainers. Add real trainers in Members section.');
    // };

    const fetchTrainers = async () => {
        try {
            // Try real API first
            const response = await fetch(
                `${process.env.NEXT_PUBLIC_API_URL}/api/members`,
                { credentials: 'include' }
            );

            if (response.ok) {
                const data = await response.json();
                const members = data.members || data.data || [];
                const trainers = members.filter((m: any) => m.role === 'TRAINER');

                if (trainers.length > 0) {
                    setTrainers(trainers);
                    return;
                }
            }
        } catch (error) {
            console.log('API failed, using mock trainers');
        }

        // FIX: Use valid MongoDB ObjectId format (24 hex chars)
        setTrainers([
            {
                _id: '677777777777777777777771',
                firstName: 'John',
                lastName: 'Smith',
                email: 'john.smith@example.com'
            },
            {
                _id: '677777777777777777777772',
                firstName: 'Sarah',
                lastName: 'Johnson',
                email: 'sarah.johnson@example.com'
            },
            {
                _id: '677777777777777777777773',
                firstName: 'Mike',
                lastName: 'Williams',
                email: 'mike.williams@example.com'
            }
        ]);

        // toast.info('Using demo trainers. Add real trainers in Members section.');
    };


    const validateForm = () => {
        if (!formData.name || !formData.trainerId || !formData.startTime || !formData.endTime) {
            toast.error('Please fill in all required fields');
            return false;
        }

        const start = new Date(formData.startTime);
        const end = new Date(formData.endTime);

        if (end <= start) {
            toast.error('End time must be after start time');
            return false;
        }

        // 🔴 NEW: Validate same day
        if (start.toDateString() !== end.toDateString()) {
            toast.error('Class must start and end on the same day');
            return false;
        }

        if (parseInt(formData.capacity) <= 0) {
            toast.error('Capacity must be greater than 0');
            return false;
        }

        return true;
    };

    // const handleCreateClass = async () => {
    //     setFormSubmitted(true);

    //     if (!validateForm()) return;

    //     try {
    //         const response = await fetch(
    //             `${process.env.NEXT_PUBLIC_API_URL}/api/classes`,
    //             {
    //                 method: 'POST',
    //                 headers: { 'Content-Type': 'application/json' },
    //                 credentials: 'include',
    //                 body: JSON.stringify({
    //                     ...formData,
    //                     startTime: new Date(formData.startTime),
    //                     endTime: new Date(formData.endTime),
    //                     capacity: parseInt(formData.capacity),
    //                     recurringDays: formData.isRecurring ? selectedDays : []
    //                 })
    //             }
    //         );

    //         if (response.ok) {
    //             toast.success('Class created successfully');
    //             setShowCreateDialog(false);
    //             setFormSubmitted(false);
    //             fetchClasses();
    //             // Reset form
    //             setFormData({
    //                 name: '', description: '', trainerId: '', startTime: '', endTime: '',
    //                 capacity: '20', location: '', isRecurring: false,
    //                 recurrencePattern: 'weekly', recurrenceEndDate: ''
    //             });
    //             setSelectedDays([]);
    //         }
    //     } catch (error) {
    //         toast.error('Failed to create class');
    //     }
    // };

    const handleCreateClass = async () => {
        setFormSubmitted(true);

        if (!validateForm()) return;

        try {

            const startDate = new Date(formData.startTime);
            const endDate = new Date(formData.endTime);
            // Format the data to match backend expectations
            const classData = {
                name: formData.name,
                description: formData.description,
                trainerId: formData.trainerId,
                startTime: startDate.toISOString(),
                endTime: endDate.toISOString(),
                capacity: formData.capacity,
                location: formData.location,
                isRecurring: formData.isRecurring,
                recurrencePattern: formData.recurrencePattern,
                recurrenceEndDate: formData.recurrenceEndDate
                    ? new Date(formData.recurrenceEndDate).toISOString()
                    : null
            };

            console.log('📤 Sending class data:', classData);
            console.log('📤 Sending class data:', classData);
            console.log('📅 Start date:', startDate.toLocaleString());
            console.log('📅 End date:', endDate.toLocaleString());
            console.log('📅 Same day?', startDate.toDateString() === endDate.toDateString());


            const response = await fetch(
                `${process.env.NEXT_PUBLIC_API_URL}/api/classes`,
                {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    credentials: 'include',
                    body: JSON.stringify(classData)
                }
            );

            const data = await response.json();
            console.log('📥 Response:', data);

            if (response.ok) {
                toast.success('Class created successfully');
                setShowCreateDialog(false);
                setFormSubmitted(false);
                fetchClasses();
                // Reset form
                setFormData({
                    name: '', description: '', trainerId: '', startTime: '', endTime: '',
                    capacity: '20', location: '', isRecurring: false,
                    recurrencePattern: 'weekly', recurrenceEndDate: ''
                });
                setSelectedDays([]);
            } else {
                // Show validation errors from backend
                if (data.errors) {
                    data.errors.forEach((err: string) => toast.error(err));
                } else {
                    toast.error(data.message || 'Failed to create class');
                }
            }
        } catch (error: any) {
            console.error('❌ Failed to create class:', error);
            toast.error(error.message || 'Failed to create class');
        }
    };


    const handleEditClass = async () => {
        if (!selectedClass) return;

        if (!validateForm()) return;

        try {
            const response = await fetch(
                `${process.env.NEXT_PUBLIC_API_URL}/api/classes/${selectedClass._id}`,
                {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    credentials: 'include',
                    body: JSON.stringify(formData)
                }
            );

            if (response.ok) {
                toast.success('Class updated successfully');
                setShowEditDialog(false);
                fetchClasses();
            }
        } catch (error) {
            toast.error('Failed to update class');
        }
    };

    const handleDeleteClass = async (classId: string) => {
        if (!confirm('Are you sure you want to delete this class? This action cannot be undone.')) return;

        try {
            const response = await fetch(
                `${process.env.NEXT_PUBLIC_API_URL}/api/classes/${classId}`,
                {
                    method: 'DELETE',
                    credentials: 'include'
                }
            );

            if (response.ok) {
                toast.success('Class deleted successfully');
                fetchClasses();
            }
        } catch (error) {
            toast.error('Failed to delete class');
        }
    };

    const handleSelectSlot = ({ start }: { start: Date }) => {
        const end = new Date(start);
        end.setHours(start.getHours() + 1);

        setFormData({
            ...formData,
            startTime: start.toISOString().slice(0, 16),
            endTime: end.toISOString().slice(0, 16)
        });
        setShowCreateDialog(true);
    };

    const handleSelectEvent = (event: any) => {
        setSelectedClass(event.resource);
        setFormData({
            name: event.resource.name,
            description: event.resource.description || '',
            trainerId: event.resource.trainerId?._id || '',
            startTime: new Date(event.resource.startTime).toISOString().slice(0, 16),
            endTime: new Date(event.resource.endTime).toISOString().slice(0, 16),
            capacity: event.resource.capacity.toString(),
            location: event.resource.location || '',
            isRecurring: false,
            recurrencePattern: 'weekly',
            recurrenceEndDate: ''
        });
        setShowEditDialog(true);
    };

    const toggleDay = (day: string) => {
        setSelectedDays(prev =>
            prev.includes(day) ? prev.filter(d => d !== day) : [...prev, day]
        );
    };

    // Add this function for event colors
    const getEventColor = (trainerId: string) => {
        const colors = {
            '677777777777777777777771': '#2563eb', // John - Blue
            '677777777777777777777772': '#16a34a', // Sarah - Green
            '677777777777777777777773': '#dc2626', // Mike - Red
        };
        return colors[trainerId as keyof typeof colors] || '#2563eb';
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 p-4 md:p-6 lg:p-8">
            <style>{calendarStyles}</style>
            <div className="max-w-7xl mx-auto space-y-6">
                {/* Header - ADMIN CORRECT */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <div className="flex items-center gap-2 text-sm text-gray-400 mb-2">
                            <Home className="h-4 w-4" />
                            <span>Admin</span>
                            <span>/</span>
                            <span className="text-white">Class Management</span>
                        </div>
                        <h1 className="text-3xl md:text-4xl font-bold text-white">Class Schedule</h1>
                        {role === 'ADMIN' && (<p className="text-gray-400 mt-2">Create, edit, and manage gym classes</p>)}
                    </div>
                    <div className="flex items-center gap-3">
                        <Badge variant="outline" className="bg-red-600/20 text-red-400 border-red-700 px-4 py-2">
                            <Shield className="h-4 w-4 mr-2" />
                            ADMIN
                        </Badge>
                        {role === 'ADMIN' && (<Button
                            onClick={() => setShowCreateDialog(true)}
                            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                        >
                            <Plus className="h-4 w-4 mr-2" />
                            Create Class
                        </Button>)}
                    </div>
                </div>

                {/* Calendar */}
                <Card className="bg-gray-800/30 border-gray-700 backdrop-blur-sm">
                    <CardContent className="p-4">
                        {loading ? (
                            <div className="h-96 flex items-center justify-center">
                                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
                            </div>
                        ) : (
                            <div className="h-[600px]">
                                {events.length === 0 ? (
                                    <div className="h-full flex flex-col items-center justify-center">
                                        <CalendarIcon className="h-16 w-16 text-gray-600 mb-4" />
                                        <p className="text-gray-400 text-lg">No classes scheduled</p>
                                        <p className="text-gray-500 text-sm mt-2">Click "Create Class" to add your first class</p>
                                        <Button
                                            onClick={() => setShowCreateDialog(true)}
                                            variant="outline"
                                            className="mt-4 border-blue-600 text-blue-400 hover:bg-blue-600/10"
                                        >
                                            <Plus className="h-4 w-4 mr-2" />
                                            Create First Class
                                        </Button>
                                    </div>
                                ) : (
                                    <Calendar
                                        localizer={localizer}
                                        events={events}
                                        startAccessor="start"
                                        endAccessor="end"
                                        style={{ height: '100%' }}
                                        selectable
                                        onSelectSlot={handleSelectSlot}
                                        onSelectEvent={handleSelectEvent}
                                        views={['month', 'week', 'day', 'agenda']}
                                        defaultView="week"
                                        min={new Date(0, 0, 0, 6, 0)}
                                        max={new Date(0, 0, 0, 22, 0)}
                                        step={30}
                                        timeslots={2}
                                        scrollToTime={new Date()}
                                        eventPropGetter={(event) => ({
                                            className: 'bg-blue-600 border-blue-700',
                                            style: {
                                                backgroundColor: getEventColor(event.resource.trainerId?._id || event.resource.trainerId),
                                                // backgroundColor: '#2563eb',
                                                borderColor: '#1d4ed8',
                                                borderRadius: '4px',
                                                color: 'white',
                                            }
                                        })}
                                    />
                                )}
                            </div>
                        )}
                    </CardContent>
                </Card>

                {/* Create Class Dialog */}
                <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
                    <DialogContent className="bg-gray-800 border-gray-700 text-white max-w-2xl">
                        <DialogHeader>
                            <DialogTitle className="text-2xl font-bold">Create New Class</DialogTitle>
                            <DialogDescription id="create-class-description" className="text-gray-400">
                                Fill in the details to create a new gym class
                            </DialogDescription>
                            <button
                                onClick={() => setShowCreateDialog(false)}
                                className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none disabled:pointer-events-none"
                            >
                                <X className="h-4 w-4" />
                                <span className="sr-only">Close</span>
                            </button>
                        </DialogHeader>

                        <div className="space-y-6 py-4">
                            <div className="grid grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <Label htmlFor="name" className="text-gray-300">
                                        Class Name <span className="text-red-400">*</span>
                                    </Label>
                                    <Input
                                        id="name"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        className={`bg-gray-900/50 border-gray-700 text-white ${formSubmitted && !formData.name ? 'border-red-500/50 focus:border-red-500' : ''
                                            }`}
                                        placeholder="e.g., Yoga Flow"
                                    />
                                    {formSubmitted && !formData.name && (
                                        <p className="text-xs text-red-400 mt-1">Class name is required</p>
                                    )}
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="trainer" className="text-gray-300">
                                        Trainer <span className="text-red-400">*</span>
                                    </Label>
                                    <Select
                                        value={formData.trainerId}
                                        onValueChange={(value) => setFormData({ ...formData, trainerId: value })}
                                    >
                                        <SelectTrigger className={`bg-gray-900/50 border-gray-700 text-white ${formSubmitted && !formData.trainerId ? 'border-red-500/50' : ''
                                            }`}>
                                            <SelectValue placeholder="Select trainer" />
                                        </SelectTrigger>
                                        <SelectContent className="bg-gray-800 border-gray-700">
                                            {trainers.map((trainer) => (
                                                <SelectItem key={trainer._id} value={trainer._id} className="text-white hover:bg-gray-700">
                                                    {trainer.firstName} {trainer.lastName}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    {formSubmitted && !formData.trainerId && (
                                        <p className="text-xs text-red-400 mt-1">Trainer is required</p>
                                    )}
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="description" className="text-gray-300">Description</Label>
                                <Input
                                    id="description"
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                    className="bg-gray-900/50 border-gray-700 text-white"
                                    placeholder="Class description"
                                />
                            </div>

                            <div className="relative">
                                <div className="absolute inset-0 flex items-center">
                                    <div className="w-full border-t border-gray-700"></div>
                                </div>
                                <div className="relative flex justify-center text-xs">
                                    <span className="px-2 bg-gray-800 text-gray-400">Schedule</span>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <Label htmlFor="startTime" className="text-gray-300">
                                        Start Time <span className="text-red-400">*</span>
                                    </Label>
                                    <Input
                                        id="startTime"
                                        type="datetime-local"
                                        value={formData.startTime}
                                        onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
                                        className={`bg-gray-900/50 border-gray-700 text-white ${formSubmitted && !formData.startTime ? 'border-red-500/50' : ''
                                            }`}
                                    />
                                    {formSubmitted && !formData.startTime && (
                                        <p className="text-xs text-red-400 mt-1">Start time is required</p>
                                    )}
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="endTime" className="text-gray-300">
                                        End Time <span className="text-red-400">*</span>
                                    </Label>
                                    <Input
                                        id="endTime"
                                        type="datetime-local"
                                        value={formData.endTime}
                                        onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
                                        className={`bg-gray-900/50 border-gray-700 text-white ${formSubmitted && !formData.endTime ? 'border-red-500/50' : ''
                                            }`}
                                    />
                                    {formSubmitted && !formData.endTime && (
                                        <p className="text-xs text-red-400 mt-1">End time is required</p>
                                    )}
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <Label htmlFor="capacity" className="text-gray-300">Capacity</Label>
                                    <Input
                                        id="capacity"
                                        type="number"
                                        value={formData.capacity}
                                        onChange={(e) => setFormData({ ...formData, capacity: e.target.value })}
                                        className={`bg-gray-900/50 border-gray-700 text-white ${formSubmitted && parseInt(formData.capacity) <= 0 ? 'border-red-500/50' : ''
                                            }`}
                                        min="1"
                                    />
                                    {formSubmitted && parseInt(formData.capacity) <= 0 && (
                                        <p className="text-xs text-red-400 mt-1">Capacity must be greater than 0</p>
                                    )}
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="location" className="text-gray-300">Location</Label>
                                    <Input
                                        id="location"
                                        value={formData.location}
                                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                                        className="bg-gray-900/50 border-gray-700 text-white"
                                        placeholder="Main Studio"
                                    />
                                </div>
                            </div>

                            {/* Recurring Class - WITH FULL EXPANSION */}
                            <div className="border-t border-gray-700 pt-4">
                                <div className="flex items-center gap-2 mb-4">
                                    <input
                                        type="checkbox"
                                        id="isRecurring"
                                        checked={formData.isRecurring}
                                        onChange={(e) => setFormData({ ...formData, isRecurring: e.target.checked })}
                                        className="rounded border-gray-700 bg-gray-900 text-blue-600 focus:ring-blue-600/20"
                                    />
                                    <Label htmlFor="isRecurring" className="text-white font-medium">Recurring Class</Label>
                                </div>

                                {formData.isRecurring && (
                                    <div className="pl-6 space-y-4 animate-in fade-in slide-in-from-top-2 duration-300">
                                        <div className="grid grid-cols-2 gap-4">
                                            <div className="space-y-2">
                                                <Label htmlFor="pattern" className="text-gray-300">Repeat</Label>
                                                <Select
                                                    value={formData.recurrencePattern}
                                                    onValueChange={(value) => setFormData({ ...formData, recurrencePattern: value })}
                                                >
                                                    <SelectTrigger className="bg-gray-900/50 border-gray-700 text-white">
                                                        <SelectValue placeholder="Select frequency" />
                                                    </SelectTrigger>
                                                    <SelectContent className="bg-gray-800 border-gray-700">
                                                        <SelectItem value="daily" className="text-white">Daily</SelectItem>
                                                        <SelectItem value="weekly" className="text-white">Weekly</SelectItem>
                                                        <SelectItem value="monthly" className="text-white">Monthly</SelectItem>
                                                        <SelectItem value="weekdays" className="text-white">Weekdays (Mon-Fri)</SelectItem>
                                                    </SelectContent>
                                                </Select>
                                            </div>
                                            <div className="space-y-2">
                                                <Label htmlFor="recurrenceEndDate" className="text-gray-300">End Date</Label>
                                                <Input
                                                    id="recurrenceEndDate"
                                                    type="date"
                                                    value={formData.recurrenceEndDate}
                                                    onChange={(e) => setFormData({ ...formData, recurrenceEndDate: e.target.value })}
                                                    className="bg-gray-900/50 border-gray-700 text-white"
                                                    min={new Date().toISOString().split('T')[0]}
                                                />
                                            </div>
                                        </div>

                                        {/* Days of week selector - for weekly recurrence */}
                                        {formData.recurrencePattern === 'weekly' && (
                                            <div className="space-y-2">
                                                <Label className="text-gray-300">Repeat on</Label>
                                                <div className="flex gap-2">
                                                    {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                                                        <button
                                                            key={day}
                                                            type="button"
                                                            onClick={() => toggleDay(day)}
                                                            className={`w-10 h-10 rounded-full border transition-all ${selectedDays.includes(day)
                                                                ? 'bg-blue-600/20 text-blue-400 border-blue-700'
                                                                : 'bg-gray-900/50 border-gray-700 text-gray-400 hover:bg-gray-700/50'
                                                                }`}
                                                        >
                                                            {day[0]}
                                                        </button>
                                                    ))}
                                                </div>
                                            </div>
                                        )}

                                        <p className="text-xs text-gray-500">
                                            Class will repeat {formData.recurrencePattern}
                                            {formData.recurrenceEndDate ? ` until ${new Date(formData.recurrenceEndDate).toLocaleDateString()}` : ''}
                                        </p>
                                    </div>
                                )}
                            </div>
                        </div>

                        <DialogFooter className="flex justify-between items-center">
                            <Button
                                variant="ghost"
                                onClick={() => {
                                    setShowCreateDialog(false);
                                    setFormSubmitted(false);
                                    setFormData({
                                        name: '', description: '', trainerId: '', startTime: '', endTime: '',
                                        capacity: '20', location: '', isRecurring: false,
                                        recurrencePattern: 'weekly', recurrenceEndDate: ''
                                    });
                                }}
                                className="text-gray-400 hover:text-white hover:bg-gray-700"
                            >
                                Cancel
                            </Button>
                            <Button
                                onClick={handleCreateClass}
                                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 px-6"
                            >
                                Create Class
                            </Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>

                {/* Edit Class Dialog */}
                <Dialog open={showEditDialog} onOpenChange={setShowEditDialog}>
                    <DialogContent className="bg-gray-800 border-gray-700 text-white max-w-2xl">
                        <DialogHeader>
                            <DialogTitle className="text-2xl font-bold">Edit Class</DialogTitle>
                            <button
                                onClick={() => setShowEditDialog(false)}
                                className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none disabled:pointer-events-none"
                            >
                                <X className="h-4 w-4" />
                                <span className="sr-only">Close</span>
                            </button>
                        </DialogHeader>

                        <div className="space-y-4 py-4">
                            {/* Same form fields as create */}
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="edit-name" className="text-gray-300">
                                        Class Name <span className="text-red-400">*</span>
                                    </Label>
                                    <Input
                                        id="edit-name"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        className="bg-gray-900/50 border-gray-700 text-white"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="edit-trainer" className="text-gray-300">
                                        Trainer <span className="text-red-400">*</span>
                                    </Label>
                                    <Select
                                        value={formData.trainerId}
                                        onValueChange={(value) => setFormData({ ...formData, trainerId: value })}
                                    >
                                        <SelectTrigger className="bg-gray-900/50 border-gray-700 text-white">
                                            <SelectValue placeholder="Select trainer" />
                                        </SelectTrigger>
                                        <SelectContent className="bg-gray-800 border-gray-700">
                                            {trainers.map((trainer) => (
                                                <SelectItem key={trainer._id} value={trainer._id} className="text-white">
                                                    {trainer.firstName} {trainer.lastName}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="edit-description" className="text-gray-300">Description</Label>
                                <Input
                                    id="edit-description"
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                    className="bg-gray-900/50 border-gray-700 text-white"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="edit-startTime" className="text-gray-300">Start Time</Label>
                                    <Input
                                        id="edit-startTime"
                                        type="datetime-local"
                                        value={formData.startTime}
                                        onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
                                        className="bg-gray-900/50 border-gray-700 text-white"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="edit-endTime" className="text-gray-300">End Time</Label>
                                    <Input
                                        id="edit-endTime"
                                        type="datetime-local"
                                        value={formData.endTime}
                                        onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
                                        className="bg-gray-900/50 border-gray-700 text-white"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="edit-capacity" className="text-gray-300">Capacity</Label>
                                    <Input
                                        id="edit-capacity"
                                        type="number"
                                        value={formData.capacity}
                                        onChange={(e) => setFormData({ ...formData, capacity: e.target.value })}
                                        className="bg-gray-900/50 border-gray-700 text-white"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="edit-location" className="text-gray-300">Location</Label>
                                    <Input
                                        id="edit-location"
                                        value={formData.location}
                                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                                        className="bg-gray-900/50 border-gray-700 text-white"
                                    />
                                </div>
                            </div>
                        </div>

                        <DialogFooter className="flex justify-between items-center">
                            <Button
                                variant="destructive"
                                onClick={() => {
                                    if (selectedClass) {
                                        handleDeleteClass(selectedClass._id);
                                        setShowEditDialog(false);
                                    }
                                }}
                                className="bg-red-600 hover:bg-red-700"
                            >
                                <Trash2 className="h-4 w-4 mr-2" />
                                Delete Class
                            </Button>
                            <div className="flex gap-2">
                                <Button
                                    variant="ghost"
                                    onClick={() => setShowEditDialog(false)}
                                    className="text-gray-400 hover:text-white hover:bg-gray-700"
                                >
                                    Cancel
                                </Button>
                                <Button
                                    onClick={handleEditClass}
                                    className="bg-blue-600 hover:bg-blue-700"
                                >
                                    Save Changes
                                </Button>
                            </div>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>

                {/* Upcoming Classes List */}
                <Card className="bg-gray-800/30 border-gray-700 mt-4">
                    <CardHeader className="pb-3">
                        <CardTitle className="text-white text-lg">Upcoming Classes</CardTitle>
                    </CardHeader>
                    <CardContent className="pt-0">
                        {classes.length === 0 ? (
                            <div className="text-center py-6">
                                <p className="text-gray-400">No classes scheduled</p>
                            </div>
                        ) : (
                            <div className="space-y-3">
                                {classes
                                    .filter(c => {
                                        const classDate = new Date(c.startTime);
                                        const today = new Date();
                                        today.setHours(0, 0, 0, 0);
                                        return classDate >= today;
                                    })
                                    .sort((a, b) => new Date(a.startTime).getTime() - new Date(b.startTime).getTime())
                                    .slice(0, 5)
                                    .map((cls) => (
                                        <div key={cls._id} className="flex items-center justify-between p-3 bg-gray-900/50 rounded-lg hover:bg-gray-800/50 transition-colors">
                                            <div>
                                                <div className="flex items-center gap-2">
                                                    <p className="font-medium text-white">{cls.name}</p>
                                                    <Badge className="bg-blue-600/20 text-blue-400">
                                                        {cls.bookedCount}/{cls.capacity}
                                                    </Badge>
                                                </div>
                                                <div className="flex items-center gap-4 mt-1 text-sm text-gray-400">
                                                    <span className="flex items-center gap-1">
                                                        <Clock className="h-3 w-3" />
                                                        {format(new Date(cls.startTime), 'MMM d, h:mm a')}
                                                    </span>
                                                    <span className="flex items-center gap-1">
                                                        <Users className="h-3 w-3" />
                                                        {cls.trainerId?.firstName} {cls.trainerId?.lastName}
                                                    </span>
                                                    <span className="flex items-center gap-1">
                                                        <MapPin className="h-3 w-3" />
                                                        {cls.location || 'Main Gym'}
                                                    </span>
                                                </div>
                                            </div>
                                            <Button
                                                size="sm"
                                                variant="ghost"
                                                onClick={() => {
                                                    setSelectedClass(cls);
                                                    setFormData({
                                                        name: cls.name,
                                                        description: cls.description || '',
                                                        trainerId: cls.trainerId?._id || '',
                                                        startTime: new Date(cls.startTime).toISOString().slice(0, 16),
                                                        endTime: new Date(cls.endTime).toISOString().slice(0, 16),
                                                        capacity: cls.capacity.toString(),
                                                        location: cls.location || '',
                                                        isRecurring: false,
                                                        recurrencePattern: 'weekly',
                                                        recurrenceEndDate: ''
                                                    });
                                                    setShowEditDialog(true);
                                                }}
                                                className="text-blue-400 hover:text-blue-300"
                                            >
                                                <Edit className="h-4 w-4" />
                                            </Button>
                                        </div>
                                    ))}
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}