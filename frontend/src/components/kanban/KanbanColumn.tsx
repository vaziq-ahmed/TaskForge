import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { Task } from '../../types';
import { KanbanTaskCard } from './KanbanTaskCard';

interface KanbanColumnProps {
    column: { id: string; title: string };
    tasks: Task[];
}

export function KanbanColumn({ column, tasks }: KanbanColumnProps) {
    const { setNodeRef, isOver } = useDroppable({
        id: column.id,
    });

    return (
        <div className="flex flex-col w-80 shrink-0">
            <div className="mb-4 flex items-center justify-between">
                <h3 className="font-semibold text-neutral-700 dark:text-neutral-300">
                    {column.title}
                </h3>
                <span className="bg-neutral-200 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 text-xs py-1 px-2.5 rounded-full font-medium">
                    {tasks.length}
                </span>
            </div>

            <div
                ref={setNodeRef}
                className={`flex-1 overflow-y-auto bg-neutral-100 dark:bg-neutral-900/50 rounded-2xl p-3 border-2 border-transparent transition-colors ${isOver ? 'border-primary/30 bg-primary/5 dark:bg-primary/5' : ''
                    }`}
            >
                <div className="flex flex-col gap-3 min-h-[150px]">
                    <SortableContext items={tasks.map(t => t.id)} strategy={verticalListSortingStrategy}>
                        {tasks.map(task => (
                            <KanbanTaskCard key={task.id} task={task} />
                        ))}
                    </SortableContext>
                </div>
            </div>
        </div>
    );
}
