import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useStore } from '../store';
import api from '../services/api';
import { Task } from '../types';
import {
    DndContext,
    DragOverlay,
    closestCorners,
    KeyboardSensor,
    PointerSensor,
    useSensor,
    useSensors,
    DragStartEvent,
    DragEndEvent
} from '@dnd-kit/core';
import { sortableKeyboardCoordinates } from '@dnd-kit/sortable';
import { KanbanColumn } from '../components/kanban/KanbanColumn';
import { KanbanTaskCard } from '../components/kanban/KanbanTaskCard';
import { CreateTaskModal } from '../components/modals/CreateTaskModal';
import { Plus } from 'lucide-react';

type Status = 'To Do' | 'In Progress' | 'Completed';

export default function KanbanBoard() {
    const { projectId } = useParams();
    const { tasks, setTasks, updateTask } = useStore();
    const [activeTask, setActiveTask] = useState<Task | null>(null);
    const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);

    useEffect(() => {
        const fetchTasks = async () => {
            try {
                const res = await api.get(`/tasks/project/${projectId}`);
                setTasks(res.data.tasks);
            } catch (err) {
                console.error('Failed to fetch tasks', err);
            }
        };
        if (projectId) fetchTasks();
    }, [projectId, setTasks]);

    const sensors = useSensors(
        useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
        useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
    );

    const handleDragStart = (event: DragStartEvent) => {
        const { active } = event;
        const task = tasks.find(t => t.id === active.id) as Task;
        setActiveTask(task);
    };

    const handleDragEnd = async (event: DragEndEvent) => {
        setActiveTask(null);
        const { active, over } = event;

        if (!over) return;

        const activeId = active.id as number;
        const overId = over.id as number | string; // Could be a column ID ('To Do') or a task ID

        const activeTask = tasks.find(t => t.id === activeId);
        if (!activeTask) return;

        let newStatus: Status = activeTask.status;

        if (['To Do', 'In Progress', 'Completed'].includes(overId as string)) {
            // Dropped directly on a column
            newStatus = overId as Status;
        } else {
            // Dropped on another task
            const overTask = tasks.find(t => t.id === overId);
            if (overTask) {
                newStatus = overTask.status;
            }
        }

        if (activeTask.status !== newStatus) {
            // Optimistic UI update
            updateTask(activeId, { status: newStatus });

            try {
                await api.put(`/tasks/${activeId}`, { status: newStatus });
            } catch (err) {
                console.error('Failed to update task status', err);
                // Revert on failure (simple implementation)
                updateTask(activeId, { status: activeTask.status });
            }
        }
    };

    const columns: { id: Status; title: string }[] = [
        { id: 'To Do', title: 'To Do' },
        { id: 'In Progress', title: 'In Progress' },
        { id: 'Completed', title: 'Completed' },
    ];

    return (
        <div className="h-full flex flex-col pt-4">
            <CreateTaskModal
                isOpen={isTaskModalOpen}
                onClose={() => setIsTaskModalOpen(false)}
                defaultProjectId={projectId ? Number(projectId) : undefined}
            />

            <header className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-neutral-900 dark:text-white">Project Board</h1>
                </div>
                <button
                    onClick={() => setIsTaskModalOpen(true)}
                    className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg shadow-sm font-medium hover:bg-primary/90 transition-colors"
                >
                    <Plus className="h-4 w-4" />
                    Add Task
                </button>
            </header>

            <div className="flex-1 overflow-x-auto overflow-y-hidden pb-4">
                <DndContext
                    sensors={sensors}
                    collisionDetection={closestCorners}
                    onDragStart={handleDragStart}
                    onDragEnd={handleDragEnd}
                >
                    <div className="flex gap-6 h-full min-w-max">
                        {columns.map(col => (
                            <KanbanColumn
                                key={col.id}
                                column={col}
                                tasks={tasks.filter(t => t.status === col.id)}
                            />
                        ))}
                    </div>

                    <DragOverlay>
                        {activeTask ? <KanbanTaskCard task={activeTask} /> : null}
                    </DragOverlay>
                </DndContext>
            </div>
        </div>
    );
}
