import { useEffect, useState } from 'react';
import { useStore } from '../store';
import api from '../services/api';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { CreateTaskModal } from '../components/modals/CreateTaskModal';
import { Task } from '../types';

export default function Calendar() {
    const { tasks, setTasks } = useStore();
    const [currentDate, setCurrentDate] = useState(new Date());
    const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
    const [, setLoading] = useState(true);

    useEffect(() => {
        const fetchTasks = async () => {
            try {
                const res = await api.get('/tasks/');
                setTasks(res.data.tasks);
            } catch (err) {
                console.error('Failed to fetch tasks', err);
            } finally {
                setLoading(false);
            }
        };
        fetchTasks();
    }, [setTasks]);

    const getDaysInMonth = (date: Date) => {
        const year = date.getFullYear();
        const month = date.getMonth();
        const firstDay = new Date(year, month, 1);
        const lastDay = new Date(year, month + 1, 0);

        const days = [];
        // Add empty pads for the first week row
        const firstDayOfWeek = firstDay.getDay() === 0 ? 6 : firstDay.getDay() - 1; // Mon=0, Sun=6
        for (let i = 0; i < firstDayOfWeek; i++) {
            days.push(null);
        }

        for (let i = 1; i <= lastDay.getDate(); i++) {
            days.push(new Date(year, month, i));
        }
        return days;
    };

    const nextMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
    const prevMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
    const today = () => setCurrentDate(new Date());

    const days = getDaysInMonth(currentDate);
    const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

    // Tasks with Due Dates mapped to date strings matching YYYY-MM-DD
    const tasksByDate = tasks.reduce((acc, task) => {
        if (!task.due_date) return acc;
        // Parse date from ISO
        const d = new Date(task.due_date);
        const key = `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
        if (!acc[key]) acc[key] = [];
        acc[key].push(task);
        return acc;
    }, {} as Record<string, Task[]>);

    return (
        <div className="space-y-6 max-w-7xl mx-auto h-[calc(100vh-6rem)] flex flex-col">
            <CreateTaskModal isOpen={isTaskModalOpen} onClose={() => setIsTaskModalOpen(false)} />

            <header className="flex justify-between items-center pb-4 border-b border-neutral-200 dark:border-neutral-700 shrink-0">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-neutral-900 dark:text-white flex items-center gap-3">
                        <CalendarIcon className="h-8 w-8 text-primary" />
                        Calendar
                    </h1>
                    <p className="mt-2 text-neutral-500 dark:text-neutral-400">
                        Stay on top of deadlines and scheduled deliveries.
                    </p>
                </div>
                <div className="flex items-center gap-3">
                    <button
                        onClick={today}
                        className="px-3 py-1.5 text-sm font-medium border border-neutral-200 dark:border-neutral-700 rounded-lg hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors"
                    >
                        Today
                    </button>
                    <div className="flex bg-neutral-100 dark:bg-neutral-800 rounded-lg p-1">
                        <button onClick={prevMonth} className="p-1.5 rounded hover:bg-white dark:hover:bg-neutral-700">
                            <ChevronLeft className="h-4 w-4" />
                        </button>
                        <button onClick={nextMonth} className="p-1.5 rounded hover:bg-white dark:hover:bg-neutral-700">
                            <ChevronRight className="h-4 w-4" />
                        </button>
                    </div>
                    <button
                        onClick={() => setIsTaskModalOpen(true)}
                        className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg shadow-sm font-medium hover:bg-primary/90 transition-colors ml-4"
                    >
                        <Plus className="h-4 w-4" />
                        New Task
                    </button>
                </div>
            </header>

            <div className="flex-1 bg-white dark:bg-neutral-800 rounded-2xl border border-neutral-200 dark:border-neutral-700 overflow-hidden flex flex-col min-h-0">
                <div className="p-4 border-b border-neutral-200 dark:border-neutral-700 text-center font-semibold text-lg">
                    {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
                </div>

                {/* Calendar Grid */}
                <div className="flex-1 grid grid-cols-7 grid-rows-6">
                    {/* Header */}
                    {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
                        <div key={day} className="p-2 text-center text-xs font-semibold text-neutral-500 uppercase tracking-wider border-b border-neutral-200 dark:border-neutral-700">
                            {day}
                        </div>
                    ))}

                    {/* Days */}
                    {days.map((date, idx) => {
                        if (!date) {
                            return <div key={`empty-${idx}`} className="border-b border-r border-neutral-100 dark:border-neutral-700/50 bg-neutral-50/50 dark:bg-neutral-900/20 p-2"></div>;
                        }

                        const isToday = new Date().toDateString() === date.toDateString();
                        const dateKey = `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
                        const dayTasks = tasksByDate[dateKey] || [];

                        return (
                            <div
                                key={date.toISOString()}
                                className={`border-b border-r border-neutral-100 dark:border-neutral-700/50 p-2 overflow-hidden flex flex-col ${isToday ? 'bg-primary/5 dark:bg-primary/10' : ''}`}
                            >
                                <div className="flex justify-between items-center mb-1">
                                    <span className={`text-sm font-medium w-7 h-7 flex items-center justify-center rounded-full ${isToday ? 'bg-primary text-white' : 'text-neutral-700 dark:text-neutral-300'}`}>
                                        {date.getDate()}
                                    </span>
                                    {dayTasks.length > 0 && (
                                        <span className="text-xs font-semibold text-neutral-400">
                                            {dayTasks.length}
                                        </span>
                                    )}
                                </div>
                                <div className="flex-1 overflow-y-auto space-y-1 mt-1 pr-1 custom-scrollbar">
                                    {dayTasks.map(task => (
                                        <div
                                            key={task.id}
                                            className={`text-xs px-2 py-1 rounded truncate border ${task.status === 'Completed' ? 'bg-green-50 text-green-700 border-green-200 dark:bg-green-500/10 dark:text-green-400 dark:border-green-500/20' :
                                                task.status === 'In Progress' ? 'bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-500/10 dark:text-purple-400 dark:border-purple-500/20' :
                                                    'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-500/10 dark:text-blue-400 dark:border-blue-500/20'
                                                }`}
                                            title={task.title}
                                        >
                                            {task.title}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
