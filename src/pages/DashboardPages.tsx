
import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Code, BookOpen, Trophy, User, Settings, Star, Clock, AlertCircle } from 'lucide-react';

export { Dashboard } from './Dashboard';
export { Results } from './Results';
export { History } from './History';

export const Practice = () => (
    <div className="space-y-6">
        <div>
            <h2 className="text-2xl font-bold text-gray-900">Practice Problems</h2>
            <p className="text-gray-500">Sharpen your skills with curated problems.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {['Arrays & Strings', 'Linked Lists', 'Trees & Graphs', 'Dynamic Programming', 'System Design'].map((topic) => (
                <Card key={topic} className="hover:shadow-md transition-shadow cursor-pointer">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-base">
                            <Code className="w-5 h-5 text-indigo-600" />
                            {topic}
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-gray-500 mb-4">Master the fundamentals of {topic.toLowerCase()}.</p>
                        <Button variant="secondary" className="w-full text-xs">Start Practice</Button>
                    </CardContent>
                </Card>
            ))}
        </div>
    </div>
);

export const Assessments = () => (
    <div className="space-y-6">
        <div>
            <h2 className="text-2xl font-bold text-gray-900">Assessments</h2>
            <p className="text-gray-500">Evaluate your readiness with timed tests.</p>
        </div>

        <Card className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white border-none">
            <CardContent className="p-8">
                <div className="flex items-center justify-between">
                    <div>
                        <h3 className="text-2xl font-bold mb-2">Weekly Mock Assessment</h3>
                        <p className="text-indigo-100 mb-6 max-w-xl">
                            Simulate a real coding interview environment. 2 questions, 45 minutes.
                        </p>
                        <Button className="bg-white text-indigo-600 hover:bg-indigo-50 border-none">
                            Start Assessment
                        </Button>
                    </div>
                    <Trophy className="w-32 h-32 text-white opacity-20 hidden md:block" />
                </div>
            </CardContent>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
                <CardHeader>
                    <CardTitle className="text-lg">Past Performance</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 bg-green-100 text-green-600 rounded-full flex items-center justify-center font-bold text-xs">
                                        P
                                    </div>
                                    <div>
                                        <div className="text-sm font-medium text-gray-900">Mock Test #{i}</div>
                                        <div className="text-xs text-gray-500">Completed 2 days ago</div>
                                    </div>
                                </div>
                                <span className="text-sm font-bold text-gray-900">8{i}%</span>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle className="text-lg">Recommended Areas</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="space-y-3">
                        {['Dynamic Programming', 'Graph Theory', 'Bit Manipulation'].map(topic => (
                            <div key={topic} className="flex items-center gap-2 text-sm text-gray-600">
                                <AlertCircle className="w-4 h-4 text-amber-500" />
                                {topic}
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
    </div>
);

export const Resources = () => (
    <div className="space-y-6">
        <div>
            <h2 className="text-2xl font-bold text-gray-900">Learning Resources</h2>
            <p className="text-gray-500">Curated materials to boost your knowledge.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {['Interview Handbook', 'System Design Primer', 'Behavioral Guide'].map((resource) => (
                <Card key={resource} className="hover:border-indigo-200 transition-colors cursor-pointer">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-base">
                            <BookOpen className="w-5 h-5 text-indigo-600" />
                            {resource}
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-gray-500 mb-4">Comprehensive guide for aceing your interviews.</p>
                        <div className="flex items-center gap-4 text-xs text-gray-400">
                            <span className="flex items-center gap-1"><Star className="w-3 h-3" /> 4.9</span>
                            <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> 15 min read</span>
                        </div>
                    </CardContent>
                </Card>
            ))}
        </div>
    </div>
);

export const Profile = () => {
    const [darkMode, setDarkMode] = useState(false);
    const [emailNotifs, setEmailNotifs] = useState(true);

    useEffect(() => {
        // Check local storage or system preference
        const isDark = localStorage.getItem('theme') === 'dark' ||
            (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches);
        setDarkMode(isDark);
        if (isDark) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, []);

    const toggleDarkMode = () => {
        const newMode = !darkMode;
        setDarkMode(newMode);
        if (newMode) {
            document.documentElement.classList.add('dark');
            localStorage.setItem('theme', 'dark');
        } else {
            document.documentElement.classList.remove('dark');
            localStorage.setItem('theme', 'light');
        }
    };

    return (
        <div className="max-w-2xl mx-auto space-y-6">
            <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Profile Settings</h2>
                <p className="text-gray-500 dark:text-gray-400">Manage your account preferences and details.</p>
            </div>

            <Card className="dark:bg-gray-800 dark:border-gray-700">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 dark:text-gray-100">
                        <User className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                        Personal Information
                    </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase">First Name</label>
                            <input type="text" value="User" disabled className="w-full mt-1 p-2 border rounded bg-gray-50 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200" />
                        </div>
                        <div>
                            <label className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase">Last Name</label>
                            <input type="text" value="Name" disabled className="w-full mt-1 p-2 border rounded bg-gray-50 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200" />
                        </div>
                    </div>
                    <div>
                        <label className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase">Email</label>
                        <input type="email" value="user@example.com" disabled className="w-full mt-1 p-2 border rounded bg-gray-50 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200" />
                    </div>
                </CardContent>
            </Card>

            <Card className="dark:bg-gray-800 dark:border-gray-700">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 dark:text-gray-100">
                        <Settings className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                        Preferences
                    </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                    <div className="flex items-center justify-between p-2">
                        <span className="text-sm text-gray-700 dark:text-gray-300">Email Notifications</span>
                        <div
                            className={`w-10 h-6 rounded-full relative cursor-pointer transition-colors ${emailNotifs ? 'bg-indigo-600' : 'bg-gray-300 dark:bg-gray-600'}`}
                            onClick={() => setEmailNotifs(!emailNotifs)}
                        >
                            <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${emailNotifs ? 'left-5' : 'left-1'}`}></div>
                        </div>
                    </div>
                    <div className="flex items-center justify-between p-2">
                        <span className="text-sm text-gray-700 dark:text-gray-300">Dark Mode</span>
                        <div
                            className={`w-10 h-6 rounded-full relative cursor-pointer transition-colors ${darkMode ? 'bg-indigo-600' : 'bg-gray-300 dark:bg-gray-600'}`}
                            onClick={toggleDarkMode}
                        >
                            <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${darkMode ? 'left-5' : 'left-1'}`}></div>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};
