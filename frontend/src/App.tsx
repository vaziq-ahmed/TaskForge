import { Outlet } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function App() {
  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900 text-neutral-900 dark:text-neutral-50 font-sans">
      <main className="flex-1">
        <Outlet />
      </main>
      <ToastContainer position="bottom-right" />
    </div>
  );
}

export default App;
