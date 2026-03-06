import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Task } from '../../types';
import { Paperclip, MessageSquare } from 'lucide-react';
import { cn } from '../../lib/utils';

interface KanbanTaskCardProps {
    task: Task;
}

const priorityColors = {
    Low: 'bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-400',
    Medium: 'bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-400',
    High: 'bg-orange-100 text-orange-700 dark:bg-orange-500/20 dark:text-orange-400',
    Urgent: 'bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-400',
};

export function KanbanTaskCard({ task }: KanbanTaskCardProps) {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging,
    } = useSortable({ id: task.id, data: { type: 'Task', task } });

    const style = {
        transition,
        transform: CSS.Transform.toString(transform),
    };

    return (
        <div
            ref={setNodeRef}
            style={style}
            {...attributes}
            {...listeners}
            className={cn(
                "bg-white dark:bg-neutral-800 p-4 rounded-xl shadow-sm border border-neutral-200 dark:border-neutral-700 cursor-grab active:cursor-grabbing hover:shadow-md transition-shadow relative group",
                isDragging ? "opacity-30 z-50 ring-2 ring-primary border-transparent" : "opacity-100"
            )}
        >
            <div className="flex justify-between items-start mb-3">
                <span className={cn(
                    "px-2.5 py-1 text-xs font-semibold rounded-md",
                    priorityColors[task.priority] || priorityColors.Medium
                )}>
                    {task.priority}
                </span>

                {/* Dropdown menu trigger could go here */}
            </div>

            <h4 className="font-semibold text-neutral-900 dark:text-white text-sm leading-tight mb-2 group-hover:text-primary transition-colors">
                {task.title}
            </h4>

            {task.description && (
                <p className="text-xs text-neutral-500 dark:text-neutral-400 line-clamp-2 mb-4">
                    {task.description}
                </p>
            )}

            <div className="flex items-center justify-between mt-auto border-t border-neutral-100 dark:border-neutral-700/50 pt-3">
                <div className="flex gap-3 text-neutral-400">
                    <div className="flex items-center gap-1 hover:text-neutral-600 dark:hover:text-neutral-300 transition-colors">
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span className="text-xs font-medium">0</span>
                    </div>
                    <div className="flex items-center gap-1 hover:text-neutral-600 dark:hover:text-neutral-300 transition-colors">
                        <Paperclip className="w-3.5 h-3.5" />
                        <span className="text-xs font-medium">0</span>
                    </div>
                </div>

                {task.assigned_user && (
                    <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-[10px] text-primary font-bold">
                        U
                    </div>
                )}
            </div>
        </div>
    );
}
