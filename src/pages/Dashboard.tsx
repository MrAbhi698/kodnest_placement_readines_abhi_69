
import {
    Radar,
    RadarChart,
    PolarGrid,
    PolarAngleAxis,
    PolarRadiusAxis,
    ResponsiveContainer,
} from 'recharts';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { Progress } from '../components/ui/Progress';
import { Button } from '../components/ui/Button'; // Assuming Button exists based on previous code
import { Play, Calendar, CheckCircle2, Search } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { analyzeJD } from '../utils/analyzer';
import { saveAnalysis } from '../utils/storage';

const skillData = [
    { subject: 'DSA', A: 75, fullMark: 100 },
    { subject: 'System Design', A: 60, fullMark: 100 },
    { subject: 'Communication', A: 80, fullMark: 100 },
    { subject: 'Resume', A: 85, fullMark: 100 },
    { subject: 'Aptitude', A: 70, fullMark: 100 },
];

const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
const activeDays = [true, true, false, true, true, false, false]; // Mon, Tue, Thu, Fri active

export const Dashboard = () => {
    const navigate = useNavigate();
    const [company, setCompany] = useState('');
    const [role, setRole] = useState('');
    const [jd, setJd] = useState('');
    const [loading, setLoading] = useState(false);

    const handleAnalyze = () => {
        if (!jd.trim()) {
            alert("Please paste a Job Description.");
            return;
        }

        if (jd.length < 200) {
            alert("This JD is too short to analyze deeply. Paste full JD for better output.");
            // We allow proceeding, just warn roughly as per instructions "calm warning"
        }

        setLoading(true);
        // Simulate processing delay for effect
        setTimeout(() => {
            try {
                const result = analyzeJD(company, role, jd);
                saveAnalysis(result);
                navigate(`/app/results?id=${result.id}`);
            } catch (error) {
                console.error("Analysis failed:", error);
                alert("Failed to analyze JD. Please try again.");
                setLoading(false);
            }
        }, 800);
    };

    return (
        <div className="space-y-6">
            <h2 className="text-3xl font-bold text-gray-900 tracking-tight">Dashboard</h2>

            {/* Analysis Input Section */}
            <Card className="bg-white border-indigo-100 shadow-sm">
                <CardHeader>
                    <div className="flex justify-between items-center">
                        <CardTitle className="flex items-center gap-2 text-indigo-700">
                            <Search className="w-5 h-5" />
                            New Analysis
                        </CardTitle>
                        <Button variant="ghost" onClick={() => navigate('/app/history')} className="text-sm text-gray-500 hover:text-indigo-600">
                            View History
                        </Button>
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        <input
                            type="text"
                            placeholder="Company Name (Optional)"
                            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                            value={company}
                            onChange={(e) => setCompany(e.target.value)}
                        />
                        <input
                            type="text"
                            placeholder="Role / Job Title (Optional)"
                            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                            value={role}
                            onChange={(e) => setRole(e.target.value)}
                        />
                    </div>
                    <textarea
                        placeholder="Paste Job Description (JD) here to analyze skills and readiness..."
                        className="flex min-h-[120px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 mb-4"
                        value={jd}
                        onChange={(e) => setJd(e.target.value)}
                    />
                    <Button className="w-full md:w-auto" onClick={handleAnalyze} disabled={loading}>
                        {loading ? 'Analyzing...' : 'Analyze JD Pattern'}
                    </Button>
                </CardContent>
            </Card>

            {/* Top Section: Readiness & Skills */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Overall Readiness */}
                <Card className="flex flex-col items-center justify-center p-6 bg-white min-h-[400px]">
                    <h3 className="text-xl font-semibold text-gray-700 mb-6 w-full text-left">Overall Readiness</h3>
                    <div className="relative w-64 h-64 flex items-center justify-center">
                        {/* Custom SVG Circular Progress */}
                        <svg className="w-full h-full transform -rotate-90">
                            <circle
                                cx="50%"
                                cy="50%"
                                r="110"
                                fill="none"
                                stroke="#e5e7eb"
                                strokeWidth="20"
                            />
                            <circle
                                cx="50%"
                                cy="50%"
                                r="110"
                                fill="none"
                                stroke="#4f46e5" // Indigo-600 (Primary)
                                strokeWidth="20"
                                strokeDasharray={`${2 * Math.PI * 110}`}
                                strokeDashoffset={`${2 * Math.PI * 110 * (1 - 72 / 100)}`}
                                strokeLinecap="round"
                                className="transition-all duration-1000 ease-out"
                            />
                        </svg>
                        <div className="absolute flex flex-col items-center">
                            <span className="text-5xl font-bold text-gray-900">72</span>
                            <span className="text-sm font-medium text-gray-500 uppercase tracking-wide mt-1">Readiness Score</span>
                        </div>
                    </div>
                </Card>

                {/* Skill Breakdown */}
                <Card className="min-h-[400px] bg-white">
                    <CardHeader>
                        <CardTitle>Skill Breakdown</CardTitle>
                    </CardHeader>
                    <CardContent className="h-[320px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={skillData}>
                                <PolarGrid stroke="#e5e7eb" />
                                <PolarAngleAxis dataKey="subject" tick={{ fill: '#4b5563', fontSize: 12 }} />
                                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                                <Radar
                                    name="Global Scale"
                                    dataKey="A"
                                    stroke="#4f46e5"
                                    strokeWidth={3}
                                    fill="#4f46e5"
                                    fillOpacity={0.2}
                                />
                            </RadarChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>
            </div>

            {/* Bottom Section: 3 Columns for specific widgets */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

                {/* Continue Practice */}
                <Card className="bg-white">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Play className="w-5 h-5 text-primary" />
                            Continue Practice
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-gray-500 mb-2">Last Topic</p>
                        <h4 className="text-lg font-semibold text-gray-900 mb-4">Dynamic Programming</h4>

                        <div className="flex justify-between text-sm text-gray-600 mb-2">
                            <span>Progress</span>
                            <span>3/10</span>
                        </div>
                        <Progress value={30} className="h-2 mb-6" />

                        <Button className="w-full" onClick={() => { }}>
                            Continue
                        </Button>
                    </CardContent>
                </Card>

                {/* Weekly Goals */}
                <Card className="bg-white">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <CheckCircle2 className="w-5 h-5 text-green-600" />
                            Weekly Goals
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-gray-500 mb-4">Problems Solved</p>
                        <div className="flex items-end gap-2 mb-4">
                            <span className="text-3xl font-bold text-gray-900">12</span>
                            <span className="text-gray-500 mb-1">/ 20</span>
                        </div>
                        <Progress value={60} className="h-2 mb-6" />

                        <div className="flex justify-between pt-2 border-t border-gray-100">
                            {days.map((day, i) => (
                                <div key={i} className="flex flex-col items-center gap-2">
                                    <div
                                        className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium transition-colors
                        ${activeDays[i] ? 'bg-primary text-white' : 'bg-gray-100 text-gray-400'}
                      `}
                                    >
                                        {activeDays[i] ? <CheckCircle2 size={14} /> : null}
                                    </div>
                                    <span className="text-xs text-gray-400">{day}</span>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                {/* Upcoming Assessments */}
                <Card className="bg-white">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Calendar className="w-5 h-5 text-orange-500" />
                            Upcoming Assessments
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {[
                                { title: 'DSA Mock Test', time: 'Tomorrow, 10:00 AM', color: 'bg-blue-50 border-blue-100' },
                                { title: 'System Design Review', time: 'Wed, 2:00 PM', color: 'bg-purple-50 border-purple-100' },
                                { title: 'HR Interview Prep', time: 'Friday, 11:00 AM', color: 'bg-pink-50 border-pink-100' },
                            ].map((item, i) => (
                                <div key={i} className={`p-3 rounded-lg border ${item.color}`}>
                                    <h5 className="font-semibold text-gray-900">{item.title}</h5>
                                    <p className="text-sm text-gray-500 mt-1 flex items-center gap-1">
                                        <Calendar size={14} />
                                        {item.time}
                                    </p>
                                </div>
                            ))}
                        </div>

                        <Button variant="ghost" className="w-full mt-4 text-primary hover:text-primary/80">
                            View Calendar
                        </Button>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};
