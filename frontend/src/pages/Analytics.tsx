import { useStore } from '../store';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { TrendingUp, CheckCircle, Clock } from 'lucide-react';

export default function Analytics() {
    const { tasks } = useStore();

    // Mock data for charts
    const productivityData = [
        { name: 'Mon', completed: 4, added: 5 },
        { name: 'Tue', completed: 7, added: 2 },
        { name: 'Wed', completed: 5, added: 6 },
        { name: 'Thu', completed: 8, added: 3 },
        { name: 'Fri', completed: 12, added: 4 },
        { name: 'Sat', completed: 2, added: 1 },
        { name: 'Sun', completed: 1, added: 0 },
    ];

    const statusData = [
        { name: 'To Do', value: tasks.filter(t => t.status === 'To Do').length },
        { name: 'In Progress', value: tasks.filter(t => t.status === 'In Progress').length },
        { name: 'Completed', value: tasks.filter(t => t.status === 'Completed').length },
    ];

    return (
        <div className="space-y-6 max-w-7xl mx-auto">
            <header className="pb-6 border-b border-neutral-200 dark:border-neutral-700">
                <h1 className="text-3xl font-bold tracking-tight text-neutral-900 dark:text-white flex items-center gap-3">
                    <TrendingUp className="h-8 w-8 text-primary" />
                    Productivity Analytics
                </h1>
                <p className="mt-2 text-neutral-500 dark:text-neutral-400">
                    Monitor your workflow and task completion rates.
                </p>
            </header>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white dark:bg-neutral-800 p-6 rounded-2xl shadow-sm border border-neutral-100 dark:border-neutral-700/50 flex items-center gap-4">
                    <div className="p-4 rounded-xl bg-primary/10 text-primary">
                        <CheckCircle className="h-6 w-6" />
                    </div>
                    <div>
                        <p className="text-sm font-medium text-neutral-500 dark:text-neutral-400">Completion Rate</p>
                        <p className="text-3xl font-bold text-neutral-900 dark:text-white mt-1">
                            {tasks.length > 0 ? Math.round((tasks.filter(t => t.status === 'Completed').length / tasks.length) * 100) : 0}%
                        </p>
                    </div>
                </div>

                <div className="bg-white dark:bg-neutral-800 p-6 rounded-2xl shadow-sm border border-neutral-100 dark:border-neutral-700/50 flex items-center gap-4">
                    <div className="p-4 rounded-xl bg-indigo-100 dark:bg-indigo-500/20 text-indigo-500">
                        <TrendingUp className="h-6 w-6" />
                    </div>
                    <div>
                        <p className="text-sm font-medium text-neutral-500 dark:text-neutral-400">Streak</p>
                        <p className="text-3xl font-bold text-neutral-900 dark:text-white mt-1">4 Days</p>
                    </div>
                </div>

                <div className="bg-white dark:bg-neutral-800 p-6 rounded-2xl shadow-sm border border-neutral-100 dark:border-neutral-700/50 flex items-center gap-4">
                    <div className="p-4 rounded-xl bg-orange-100 dark:bg-orange-500/20 text-orange-500">
                        <Clock className="h-6 w-6" />
                    </div>
                    <div>
                        <p className="text-sm font-medium text-neutral-500 dark:text-neutral-400">Avg. Time per Task</p>
                        <p className="text-3xl font-bold text-neutral-900 dark:text-white mt-1">1.2 hrs</p>
                    </div>
                </div>
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white dark:bg-neutral-800 p-6 rounded-2xl shadow-sm border border-neutral-100 dark:border-neutral-700/50">
                    <h2 className="text-lg font-semibold mb-6 text-neutral-900 dark:text-white">Weekly Productivity</h2>
                    <div className="h-80 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={productivityData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="colorCompleted" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e5e5" className="dark:stroke-neutral-700" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#888888', fontSize: 12 }} dy={10} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#888888', fontSize: 12 }} dx={-10} />
                                <Tooltip
                                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                    itemStyle={{ fontWeight: 500 }}
                                />
                                <Area type="monotone" dataKey="completed" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorCompleted)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="bg-white dark:bg-neutral-800 p-6 rounded-2xl shadow-sm border border-neutral-100 dark:border-neutral-700/50">
                    <h2 className="text-lg font-semibold mb-6 text-neutral-900 dark:text-white">Tasks Overview</h2>
                    <div className="h-80 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={statusData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e5e5" className="dark:stroke-neutral-700" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#888888', fontSize: 12 }} dy={10} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#888888', fontSize: 12 }} dx={-10} />
                                <Tooltip
                                    cursor={{ fill: '#f3f4f6', className: 'dark:fill-neutral-700/50' }}
                                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                />
                                <Bar dataKey="value" fill="#8b5cf6" radius={[6, 6, 0, 0]} barSize={40} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </div>
    );
}
