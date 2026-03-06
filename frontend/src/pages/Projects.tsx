import { useEffect, useState } from 'react';
import { useStore } from '../store';
import api from '../services/api';
import { FolderKanban, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CreateProjectModal } from '../components/modals/CreateProjectModal';

export default function Projects() {
    const { projects, setProjects } = useStore();
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);

    useEffect(() => {
        const fetchProjects = async () => {
            try {
                const res = await api.get('/projects/');
                setProjects(res.data.projects);
            } catch (err) {
                console.error('Failed to fetch projects', err);
            } finally {
                setLoading(false);
            }
        };
        fetchProjects();
    }, [setProjects]);

    return (
        <div className="space-y-6 max-w-7xl mx-auto">
            <CreateProjectModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

            <header className="flex justify-between items-center pb-6 border-b border-neutral-200 dark:border-neutral-700">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-neutral-900 dark:text-white flex items-center gap-3">
                        <FolderKanban className="h-8 w-8 text-primary" />
                        Projects
                    </h1>
                    <p className="mt-2 text-neutral-500 dark:text-neutral-400">
                        Manage your teams and project workflows.
                    </p>
                </div>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg shadow-sm font-medium hover:bg-primary/90 transition-colors"
                >
                    <Plus className="h-4 w-4" />
                    New Project
                </button>
            </header>

            {loading ? (
                <div className="text-center py-20">
                    <p className="text-neutral-500">Loading projects...</p>
                </div>
            ) : projects.length === 0 ? (
                <div className="text-center py-20 bg-white dark:bg-neutral-800 rounded-2xl border border-neutral-200 dark:border-neutral-700">
                    <FolderKanban className="h-12 w-12 text-neutral-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-neutral-900 dark:text-white">No projects found</h3>
                    <p className="mt-1 text-sm text-neutral-500">Get started by creating a new project.</p>
                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="mt-6 px-4 py-2 bg-primary text-white rounded-lg shadow-sm font-medium hover:bg-primary/90 transition-colors"
                    >
                        Create Project
                    </button>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {projects.map((project) => (
                        <Link key={project.id} to={`/projects/${project.id}/kanban`} className="group block h-full">
                            <div className="bg-white dark:bg-neutral-800 p-6 rounded-2xl shadow-sm border border-neutral-200 dark:border-neutral-700 hover:border-primary/50 hover:shadow-md transition-all h-full flex flex-col">
                                <h3 className="text-lg font-bold text-neutral-900 dark:text-white group-hover:text-primary transition-colors">
                                    {project.title}
                                </h3>
                                <p className="mt-2 text-sm text-neutral-500 dark:text-neutral-400 line-clamp-2 flex-grow">
                                    {project.description || 'No description provided.'}
                                </p>
                                <div className="mt-6">
                                    <div className="flex justify-between items-center mb-2">
                                        <span className="text-xs font-medium text-neutral-500">Progress</span>
                                        <span className="text-xs font-semibold text-neutral-900 dark:text-white">{project.progress}%</span>
                                    </div>
                                    <div className="w-full bg-neutral-200 dark:bg-neutral-700 rounded-full h-1.5">
                                        <div className="bg-primary h-1.5 rounded-full" style={{ width: `${project.progress}%` }}></div>
                                    </div>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
}
