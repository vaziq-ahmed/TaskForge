import { useEffect, useState } from 'react';
import { useStore } from '../store';
import api from '../services/api';
import { Clock, CheckCircle2, AlertCircle, LayoutGrid, Plus } from 'lucide-react';
import { CreateTaskModal } from '../components/modals/CreateTaskModal';

export default function Dashboard() {
    const { user, projects, tasks, setProjects, setTasks } = useStore();
    const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [projectsRes, tasksRes] = await Promise.all([
                    api.get('/projects/'),
                    api.get('/tasks/')
                ]);
                setProjects(projectsRes.data.projects);
                setTasks(tasksRes.data.tasks);
            } catch (err) {
                console.error('Failed to fetch data', err);
            }
        };

        fetchData();
    }, [setProjects, setTasks]);

    const stats = [
        { name: 'Active Projects', value: projects.length, icon: LayoutGrid, color: 'text-blue-500', bg: 'bg-blue-100 dark:bg-blue-500/20' },
        { name: 'Tasks to do', value: tasks.filter(t => t.status === 'To Do').length, icon: Clock, color: 'text-orange-500', bg: 'bg-orange-100 dark:bg-orange-500/20' },
        { name: 'In Progress', value: tasks.filter(t => t.status === 'In Progress').length, icon: AlertCircle, color: 'text-purple-500', bg: 'bg-purple-100 dark:bg-purple-500/20' },
        { name: 'Completed', value: tasks.filter(t => t.status === 'Completed').length, icon: CheckCircle2, color: 'text-green-500', bg: 'bg-green-100 dark:bg-green-500/20' },
    ];

    return (
        <div className="space-y-6 max-w-7xl mx-auto">
            <CreateTaskModal isOpen={isTaskModalOpen} onClose={() => setIsTaskModalOpen(false)} />

            <header className="flex justify-between items-center pb-6 border-b border-neutral-200 dark:border-neutral-700">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-neutral-900 dark:text-white">
                        Hello, {user?.username} 👋
                    </h1>
                    <p className="mt-2 text-neutral-500 dark:text-neutral-400">
                        Here's a summary of your workspace today.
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

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat) => (
                    <div key={stat.name} className="bg-white dark:bg-neutral-800 p-6 rounded-2xl shadow-sm border border-neutral-100 dark:border-neutral-700/50 flex items-center gap-4">
                        <div className={`p-4 rounded-xl ${stat.bg} ${stat.color}`}>
                            <stat.icon className="h-6 w-6" />
                        </div>
                        <div>
                            <p className="text-sm font-medium text-neutral-500 dark:text-neutral-400">{stat.name}</p>
                            <p className="text-3xl font-bold text-neutral-900 dark:text-white mt-1">{stat.value}</p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Recent Projects */}
                <div className="lg:col-span-2 bg-white dark:bg-neutral-800 rounded-2xl p-6 shadow-sm border border-neutral-100 dark:border-neutral-700/50">
                    <h2 className="text-xl font-semibold mb-4 text-neutral-900 dark:text-white">Recent Projects</h2>
                    {projects.length === 0 ? (
                        <div className="text-center py-10">
                            <p className="text-neutral-500 dark:text-neutral-400">No projects yet. Start by creating one!</p>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {projects.slice(0, 3).map(project => (
                                <div key={project.id} className="p-4 rounded-xl border border-neutral-100 dark:border-neutral-700 hover:border-primary/50 transition-colors">
                                    <div className="flex justify-between items-center mb-2">
                                        <h3 className="font-semibold text-neutral-900 dark:text-white">{project.title}</h3>
                                        <span className="text-sm text-neutral-500">{project.progress}% completed</span>
                                    </div>
                                    <div className="w-full bg-neutral-200 dark:bg-neutral-700 rounded-full h-2">
                                        <div className="bg-primary h-2 rounded-full" style={{ width: `${project.progress}%` }}></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Activity or Reminders */}
                <div className="bg-white dark:bg-neutral-800 rounded-2xl p-6 shadow-sm border border-neutral-100 dark:border-neutral-700/50">
                    <h2 className="text-xl font-semibold mb-4 text-neutral-900 dark:text-white">Upcoming Deadlines</h2>
                    <div className="text-center py-10">
                        <p className="text-neutral-500 dark:text-neutral-400">No imminent deadlines. Great job!</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
