import { useEffect } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { useStore } from '../../store';
import api from '../../services/api';
import { Home, FolderKanban, CheckSquare, Calendar, PieChart, Settings, LogOut } from 'lucide-react';

export default function Layout() {
    const { user, logout } = useStore();
    const navigate = useNavigate();

    useEffect(() => {
        const fetchInitialData = async () => {
            try {
                const [me, projs, tsks] = await Promise.all([
                    api.get('/auth/me'),
                    api.get('/projects/'),
                    api.get('/tasks/')
                ]);
                useStore.setState({
                    user: me.data.user,
                    projects: projs.data.projects,
                    tasks: tsks.data.tasks
                });
            } catch (err) {
                console.error("Failed to fetch initial data", err);
                logout();
                navigate('/login');
            }
        };

        // Only fetch if we have a token
        if (localStorage.getItem('token')) {
            fetchInitialData();
        }
    }, [navigate, logout]);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const navItems = [
        { icon: Home, label: 'Dashboard', to: '/' },
        { icon: FolderKanban, label: 'Projects', to: '/projects' },
        { icon: CheckSquare, label: 'My Tasks', to: '/tasks' },
        { icon: Calendar, label: 'Calendar', to: '/calendar' },
        { icon: PieChart, label: 'Analytics', to: '/analytics' },
    ];

    return (
        <div className="flex h-screen bg-neutral-50 dark:bg-neutral-900">
            {/* Sidebar */}
            <aside className="w-64 bg-white dark:bg-neutral-800 border-r border-neutral-200 dark:border-neutral-700 flex flex-col">
                <div className="p-6">
                    <h1 className="text-2xl font-bold text-primary flex items-center gap-2">
                        <CheckSquare className="h-6 w-6" />
                        SmartTask
                    </h1>
                </div>

                <div className="px-4 py-2 text-xs font-semibold text-neutral-400 uppercase tracking-wider">
                    Main Menu
                </div>

                <nav className="flex-1 px-4 space-y-1 overflow-y-auto">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.label}
                            to={item.to}
                            className={({ isActive }: { isActive: boolean }) =>
                                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${isActive
                                    ? 'bg-primary/10 text-primary dark:bg-primary/20 dark:text-primary-foreground'
                                    : 'text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-700/50 dark:hover:text-white'
                                }`
                            }
                        >
                            <item.icon className="h-5 w-5" />
                            {item.label}
                        </NavLink>
                    ))}
                </nav>

                <div className="p-4 border-t border-neutral-200 dark:border-neutral-700">
                    <button className="flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm font-medium text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-700/50 dark:hover:text-white transition-colors mb-2">
                        <Settings className="h-5 w-5" />
                        Settings
                    </button>

                    <div className="flex items-center justify-between p-3 bg-neutral-100 dark:bg-neutral-900 rounded-xl">
                        <div className="flex items-center gap-3 overflow-hidden">
                            <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold shrink-0">
                                {user?.username?.[0]?.toUpperCase() || 'U'}
                            </div>
                            <div className="truncate">
                                <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100 truncate">{user?.username || 'User'}</p>
                                <p className="text-xs text-neutral-500 dark:text-neutral-400 truncate">{user?.email}</p>
                            </div>
                        </div>
                        <button
                            onClick={handleLogout}
                            className="p-1.5 text-neutral-500 hover:text-destructive dark:hover:text-red-400 transition-colors"
                            title="Logout"
                        >
                            <LogOut className="h-4 w-4" />
                        </button>
                    </div>
                </div>
            </aside>

            {/* Main Content Area */}
            <main className="flex-1 overflow-y-auto p-8">
                <Outlet />
            </main>
        </div>
    );
}
