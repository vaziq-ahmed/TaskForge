import React from 'react';
import { createBrowserRouter, Navigate } from 'react-router-dom';
import App from '../App';
import Layout from '../components/layout/Layout';
import Dashboard from '../pages/Dashboard';
import Login from '../pages/Login';
import Register from '../pages/Register';
import Projects from '../pages/Projects';
import KanbanBoard from '../pages/KanbanBoard';
import Analytics from '../pages/Analytics';
import MyTasks from '../pages/MyTasks';
import Calendar from '../pages/Calendar';

// In a real app we would check token validity
const PrivateRoute = ({ children }: { children: React.ReactNode }) => {
    const token = localStorage.getItem('token');
    return token ? <>{children}</> : <Navigate to="/login" />;
};

export const router = createBrowserRouter([
    {
        path: '/',
        element: <App />,
        children: [
            {
                path: '/',
                element: (
                    <PrivateRoute>
                        <Layout />
                    </PrivateRoute>
                ),
                children: [
                    {
                        index: true,
                        element: <Dashboard />,
                    },
                    {
                        path: 'projects',
                        element: <Projects />,
                    },
                    {
                        path: 'projects/:projectId/kanban',
                        element: <KanbanBoard />,
                    },
                    {
                        path: 'tasks',
                        element: <MyTasks />,
                    },
                    {
                        path: 'calendar',
                        element: <Calendar />,
                    },
                    {
                        path: 'analytics',
                        element: <Analytics />,
                    },
                ]
            },
            {
                path: '/login',
                element: <Login />,
            },
            {
                path: '/register',
                element: <Register />,
            },
        ],
    },
]);
