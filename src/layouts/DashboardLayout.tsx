
import { Outlet, NavLink } from 'react-router-dom';
import { LayoutDashboard, Code, ClipboardCheck, BookOpen, User, ShieldCheck, Rocket } from 'lucide-react';

export const DashboardLayout = () => {
    const navItems = [
        { icon: LayoutDashboard, label: 'Dashboard', path: '/app/dashboard' },
        { icon: Code, label: 'Practice', path: '/app/practice' },
        { icon: ClipboardCheck, label: 'Assessments', path: '/app/assessments' },
        { icon: BookOpen, label: 'Resources', path: '/app/resources' },
        { icon: User, label: 'Profile', path: '/app/profile' },
        { icon: ShieldCheck, label: 'Test Checklist', path: '/prp/07-test' },
        { icon: Rocket, label: 'Ship Project', path: '/prp/08-ship' },
        { icon: ClipboardCheck, label: 'Submission', path: '/prp/proof' },
    ];

    return (
        <div className="flex h-screen bg-gray-50 font-sans">
            {/* Sidebar */}
            <aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
                <div className="h-16 flex items-center px-6 border-b border-gray-200">
                    <span className="text-xl font-bold text-primary">PlacementPrep</span>
                </div>
                <nav className="flex-1 p-4 space-y-1">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) =>
                                `flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive
                                    ? 'bg-primary/10 text-primary'
                                    : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
                                }`
                            }
                        >
                            <item.icon size={20} />
                            {item.label}
                        </NavLink>
                    ))}
                </nav>
                <div className="p-4 border-t border-gray-200">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
                            U
                        </div>
                        <div className="text-sm">
                            <div className="font-medium text-gray-900">User Name</div>
                            <div className="text-gray-500 text-xs">user@example.com</div>
                        </div>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1 flex flex-col overflow-hidden">
                {/* Header */}
                <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 lg:px-8">
                    <h1 className="text-lg font-semibold text-gray-900">Dashboard</h1>
                    {/* Add more header items if needed */}
                </header>

                {/* Page Content */}
                <main className="flex-1 overflow-auto p-6 lg:p-8">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};
