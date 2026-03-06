import { useEffect, useState } from 'react';
import { io, Socket } from 'socket.io-client';
import { useStore } from '../store';

let socket: Socket | null = null;

export const useSocket = (projectId?: string) => {
    const [isConnected, setIsConnected] = useState(false);
    const { updateTask } = useStore();

    useEffect(() => {
        // Only connect if we have a valid token
        const token = localStorage.getItem('token');
        if (!token) return;

        if (!socket) {
            socket = io('http://localhost:5000', {
                auth: { token },
            });

            socket.on('connect', () => {
                setIsConnected(true);
            });

            socket.on('disconnect', () => {
                setIsConnected(false);
            });
        }

        if (projectId && socket) {
            socket.emit('join_project', { project_id: projectId });

            socket.on('task_changed', (data) => {
                if (data.task && data.task.id) {
                    updateTask(data.task.id, data.task);
                }
            });
        }

        return () => {
            if (projectId && socket) {
                socket.emit('leave_project', { project_id: projectId });
                socket.off('task_changed');
            }
        };
    }, [projectId, updateTask]);

    const emitTaskUpdate = (task: any) => {
        if (socket && isConnected) {
            socket.emit('task_updated', { project_id: projectId, task });
        }
    };

    return { isConnected, emitTaskUpdate };
};
