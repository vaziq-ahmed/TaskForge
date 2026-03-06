import { useEffect, useState } from 'react';
import { useStore } from '../store';
import api from '../services/api';
import { CheckSquare, Plus, Clock, AlertCircle, CheckCircle2 } from 'lucide-react';
import { CreateTaskModal } from '../components/modals/CreateTaskModal';
import { Task } from '../types';

export default function MyTasks() {
    const { tasks, setTasks, updateTask } = useStore();
    const [loading, setLoading] = useState(true);
    const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
    const [filter, setFilter] = useState<'All' | 'To Do' | 'In Progress' | 'Completed'>('All');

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

    const handleStatusChange = async (task: Task, newStatus: string) => {
        // Optimistic update
        updateTask(task.id, { status: newStatus as any });
        try {
            await api.put(`/tasks/${task.id}`, { status: newStatus });
        } catch (err) {
            console.error('Failed to update task status', err);
            updateTask(task.id, { status: task.status });
        }
    };

    const StatusIcon = ({ status }: { status: string }) => {
        switch (status) {
            case 'Completed': return <CheckCircle2 className="h-5 w-5 text-green-500" />;
            case 'In Progress': return <AlertCircle className="h-5 w-5 text-purple-500" />;
            default: return <Clock className="h-5 w-5 text-orange-500" />;
        }
    };

    const filteredTasks = tasks.filter(t => filter === 'All' || t.status === filter);

    return (
        <div className="space-y-6 max-w-7xl mx-auto">
            <CreateTaskModal isOpen={isTaskModalOpen} onClose={() => setIsTaskModalOpen(false)} />

            <header className="flex justify-between items-center pb-6 border-b border-neutral-200 dark:border-neutral-700">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-neutral-900 dark:text-white flex items-center gap-3">
                        <CheckSquare className="h-8 w-8 text-primary" />
                        My Tasks
                    </h1>
                    <p className="mt-2 text-neutral-500 dark:text-neutral-400">
                        View and manage all your assigned tasks across projects.
                    </p>
                </div>
                <button
                    onClick={() => setIsTaskModalOpen(true)}
                    className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg shadow-sm font-medium hover:bg-primary/90 transition-colors"
                >
                    <Plus className="h-4 w-4" />
                    New Task
                </button>
            </header>

            <div className="flex gap-2 pb-4">
                {['All', 'To Do', 'In Progress', 'Completed'].map(f => (
                    <button
                        key={f}
                        onClick={() => setFilter(f as any)}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${filter === f
                            ? 'bg-primary text-white'
                            : 'bg-white dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 border border-neutral-200 dark:border-neutral-700 hover:bg-neutral-50 dark:hover:bg-neutral-700'
                            }`}
                    >
                        {f}
                    </button>
                ))}
            </div>

            {loading ? (
                <div className="text-center py-20">
                    <p className="text-neutral-500">Loading your tasks...</p>
                </div>
            ) : filteredTasks.length === 0 ? (
                <div className="text-center py-20 bg-white dark:bg-neutral-800 rounded-2xl border border-neutral-200 dark:border-neutral-700">
                    <CheckSquare className="h-12 w-12 text-neutral-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-neutral-900 dark:text-white">No tasks found</h3>
                    <p className="mt-1 text-sm text-neutral-500">You don't have any tasks matching this filter.</p>
                    <button
                        onClick={() => setIsTaskModalOpen(true)}
                        className="mt-6 px-4 py-2 bg-primary text-white rounded-lg shadow-sm font-medium hover:bg-primary/90 transition-colors"
                    >
                        Create Task
                    </button>
                </div>
            ) : (
                <div className="bg-white dark:bg-neutral-800 rounded-2xl shadow-sm border border-neutral-200 dark:border-neutral-700 overflow-hidden">
                    <ul className="divide-y divide-neutral-200 dark:divide-neutral-700">
                        {filteredTasks.map(task => (
                            <li key={task.id} className="p-4 hover:bg-neutral-50 dark:hover:bg-neutral-700/50 transition-colors flex items-center gap-4">
                                <div className="shrink-0">
                                    <StatusIcon status={task.status} />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-medium text-neutral-900 dark:text-white truncate">
                                        {task.title}
                                    </p>
                                    <p className="text-xs text-neutral-500 truncate mt-0.5">
                                        {task.description || 'No description'}
                                    </p>
                                </div>
                                <div className="shrink-0 flex items-center gap-3">
                                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium border
                                        ${task.priority === 'Urgent' ? 'bg-red-50 text-red-700 border-red-200 dark:bg-red-500/10 dark:text-red-400 dark:border-red-500/20' : ''}
                                        ${task.priority === 'High' ? 'bg-orange-50 text-orange-700 border-orange-200 dark:bg-orange-500/10 dark:text-orange-400 dark:border-orange-500/20' : ''}
                                        ${task.priority === 'Medium' ? 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-500/10 dark:text-blue-400 dark:border-blue-500/20' : ''}
                                        ${task.priority === 'Low' ? 'bg-neutral-50 text-neutral-700 border-neutral-200 dark:bg-neutral-500/10 dark:text-neutral-400 dark:border-neutral-500/20' : ''}
                                    `}>
                                        {task.priority}
                                    </span>

                                    <select
                                        value={task.status}
                                        onChange={(e) => handleStatusChange(task, e.target.value)}
                                        className="text-sm font-medium text-neutral-700 dark:text-neutral-300 bg-transparent border-none focus:ring-0 cursor-pointer"
                                    >
                                        <option value="To Do">To Do</option>
                                        <option value="In Progress">In Progress</option>
                                        <option value="Completed">Completed</option>
                                    </select>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
}
