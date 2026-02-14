
import { useEffect, useState, useMemo } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import type { AnalysisResult } from '../utils/analyzer';
import { getHistory, getAnalysis, updateAnalysis } from '../utils/storage';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { ArrowLeft, CheckCircle2, Calendar, Target, BrainCircuit, Download, Copy, ThumbsUp, ThumbsDown } from 'lucide-react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';

export const Results = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const [result, setResult] = useState<AnalysisResult | null>(null);
    const id = searchParams.get('id');
    const [skillConfidence, setSkillConfidence] = useState<Record<string, 'know' | 'practice'>>({});

    // Load data
    useEffect(() => {
        if (id) {
            const data = getAnalysis(id);
            if (data) {
                setResult(data);
                setSkillConfidence(data.skillConfidenceMap || {});
            }
        } else {
            // Load latest if no ID
            const history = getHistory();
            if (history.length > 0) {
                setResult(history[0]);
                setSkillConfidence(history[0].skillConfidenceMap || {});
            }
        }
    }, [id]);

    // Calculate live score (derived state)
    // eslint-disable-next-line react-hooks/exhaustive-deps
    const liveScore = useMemo(() => {
        if (!result) return 0;
        let scoreChange = 0;
        Object.values(skillConfidence).forEach(status => {
            if (status === 'know') scoreChange += 2;
            else if (status === 'practice') scoreChange -= 2;
        });
        return Math.min(100, Math.max(0, result.baseScore + scoreChange));
    }, [skillConfidence, result]);

    // Persist changes
    useEffect(() => {
        if (result && id) {
            const hasChanged = JSON.stringify(result.skillConfidenceMap) !== JSON.stringify(skillConfidence) || result.finalScore !== liveScore;
            if (hasChanged) {
                updateAnalysis(result.id, {
                    skillConfidenceMap: skillConfidence,
                    finalScore: liveScore,
                    updatedAt: new Date().toISOString()
                });
            }
        }
    }, [skillConfidence, result, id, liveScore]);

    const toggleSkill = (skill: string) => {
        setSkillConfidence(prev => {
            const current = prev[skill] || 'practice';
            return { ...prev, [skill]: current === 'know' ? 'practice' : 'know' };
        });
    };

    const copyToClipboard = (text: string, label: string) => {
        navigator.clipboard.writeText(text);
        alert(`${label} copied to clipboard!`);
    };

    const downloadTxt = () => {
        if (!result) return;
        const content = `
ANALYSIS FOR ${result.role} @ ${result.company}
Date: ${new Date(result.createdAt).toLocaleDateString()}
Readiness Score: ${liveScore}/100

COMPANY INTEL
Type: ${result.companyProfile?.type}
Industry: ${result.companyProfile?.industry}
Hiring Focus: ${result.companyProfile?.focus}

Likely Round Map:
${result.roundMap?.map(r => `${r.round}: ${r.description}`).join('\n')}

SKILLS
${Object.entries(result.extractedSkills).map(([cat, skills]) => `${cat}: ${skills.join(', ')}`).join('\n')}

7-DAY PLAN
${result.plan.join('\n')}

CHECKLIST
${Object.entries(result.checklist).map(([round, items]) => `${round}:\n${items.map(i => `- ${i}`).join('\n')}`).join('\n\n')}

QUESTIONS
${result.questions.map(q => `- ${q}`).join('\n')}
        `.trim();

        const blob = new Blob([content], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `analysis-${result.role.replace(/\s+/g, '-').toLowerCase()}.txt`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    if (!result) {
        return (
            <div className="flex flex-col items-center justify-center h-96">
                <p className="text-gray-500 mb-4">No analysis found.</p>
                <Button onClick={() => navigate('/app/dashboard')}>Go to Dashboard</Button>
            </div>
        );
    }

    // Transform categories for Radar Chart
    const radarData = Object.entries(result.extractedSkills)
        .filter(([key]) => key !== 'General')
        .map(([subject, skills]) => ({
            subject,
            A: Math.min(skills.length * 20, 100), // Mock strength based on keyword count
            fullMark: 100
        }));

    // Add default data if empty to show the shape
    if (radarData.length < 3) {
        radarData.push({ subject: 'General', A: 50, fullMark: 100 });
        if (radarData.length < 3) radarData.push({ subject: 'Basics', A: 60, fullMark: 100 });
        if (radarData.length < 3) radarData.push({ subject: 'Comms', A: 70, fullMark: 100 });
    }

    return (
        <div className="space-y-8 pb-12">
            {/* Header */}
            <div className="flex items-center gap-4">
                <Button variant="ghost" onClick={() => navigate('/app/dashboard')}>
                    <ArrowLeft className="w-5 h-5" />
                </Button>
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">
                        Analysis for {result.role} @ {result.company || 'Target Company'}
                    </h1>
                    <p className="text-gray-500 text-sm">Generated on {new Date(result.createdAt).toLocaleDateString()}</p>
                </div>
                <div className="ml-auto flex gap-2">
                    <Button variant="secondary" onClick={downloadTxt} className="flex items-center gap-2">
                        <Download className="w-4 h-4" />
                        Download Report
                    </Button>
                </div>
            </div>

            {/* Company Intel & Round Mapping */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Company Intel */}
                <Card className="md:col-span-1 bg-gradient-to-br from-indigo-50 to-white border-indigo-100">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-indigo-900">
                            <Target className="w-5 h-5" />
                            Company Intel
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div>
                            <p className="text-xs text-gray-500 uppercase tracking-widest font-semibold">Type</p>
                            <p className="font-medium text-gray-900">{result.companyProfile?.type || 'Unknown'}</p>
                        </div>
                        <div>
                            <p className="text-xs text-gray-500 uppercase tracking-widest font-semibold">Industry</p>
                            <p className="font-medium text-gray-900">{result.companyProfile?.industry || 'Unknown'}</p>
                        </div>
                        <div>
                            <p className="text-xs text-gray-500 uppercase tracking-widest font-semibold">Hiring Focus</p>
                            <p className="text-sm text-gray-700 mt-1">{result.companyProfile?.focus || 'General competency'}</p>
                        </div>
                        <div className="pt-4 border-t border-indigo-100">
                            <p className="text-[10px] text-gray-400 italic">
                                * Demo Mode: Intel generated heuristically based on company name and common patterns.
                            </p>
                        </div>
                    </CardContent>
                </Card>

                {/* Round Mapping */}
                <Card className="md:col-span-2">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <BrainCircuit className="w-5 h-5 text-purple-600" />
                            Likely Interview Process
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-6 relative pl-4 border-l-2 border-indigo-100 ml-2">
                            {result.roundMap?.map((round, index) => (
                                <div key={index} className="relative">
                                    <div className="absolute -left-[21px] top-0 w-4 h-4 rounded-full bg-indigo-600 border-4 border-white shadow-sm ring-1 ring-indigo-100"></div>
                                    <div>
                                        <h4 className="font-semibold text-gray-900 text-sm">{round.round}</h4>
                                        <p className="text-gray-600 text-sm mt-1">{round.description}</p>
                                        <div className="mt-2 bg-purple-50 text-purple-700 text-xs p-2 rounded border border-purple-100 inline-block">
                                            <span className="font-bold mr-1">Why this round?</span>
                                            {round.whyItMatters}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Top Section: Score & Skills */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Readiness Score */}
                <Card className="flex flex-col items-center justify-center p-6 bg-white min-h-[350px]">
                    <h3 className="text-xl font-semibold text-gray-700 mb-6 w-full text-left">Readiness Score</h3>
                    <div className="relative w-64 h-64 flex items-center justify-center">
                        <svg className="w-full h-full transform -rotate-90">
                            <circle cx="50%" cy="50%" r="100" fill="none" stroke="#e5e7eb" strokeWidth="16" />
                            <circle
                                cx="50%"
                                cy="50%"
                                r="100"
                                fill="none"
                                stroke={liveScore > 70 ? "#10b981" : liveScore > 40 ? "#f59e0b" : "#ef4444"}
                                strokeWidth="16"
                                strokeDasharray={`${2 * Math.PI * 100}`}
                                strokeDashoffset={`${2 * Math.PI * 100 * (1 - liveScore / 100)}`}
                                strokeLinecap="round"
                                className="transition-all duration-1000 ease-out"
                            />
                        </svg>
                        <div className="absolute flex flex-col items-center">
                            <span className="text-5xl font-bold text-gray-900">{Math.round(liveScore)}</span>
                            <span className="text-sm font-medium text-gray-500 uppercase tracking-wide mt-1">/ 100</span>
                        </div>
                    </div>
                </Card>

                {/* Detected Skills */}
                <Card className="min-h-[350px] bg-white">
                    <CardHeader>
                        <CardTitle>Skill Profile</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="h-[200px] w-full mb-4">
                            <ResponsiveContainer width="100%" height="100%">
                                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                                    <PolarGrid stroke="#e5e7eb" />
                                    <PolarAngleAxis dataKey="subject" tick={{ fill: '#4b5563', fontSize: 12 }} />
                                    <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                                    <Radar name="Skills" dataKey="A" stroke="#4f46e5" strokeWidth={3} fill="#4f46e5" fillOpacity={0.2} />
                                </RadarChart>
                            </ResponsiveContainer>
                        </div>
                        <div className="flex flex-wrap gap-2 mt-4">
                            {Object.values(result.extractedSkills).map((skills) => (
                                skills.map(skill => {
                                    const status = skillConfidence[skill] || 'practice';
                                    return (
                                        <button
                                            key={skill}
                                            onClick={() => toggleSkill(skill)}
                                            className={`px-3 py-1 rounded-full text-xs font-medium border flex items-center gap-1 transition-colors
                                                ${status === 'know'
                                                    ? 'bg-green-50 text-green-700 border-green-200 hover:bg-green-100'
                                                    : 'bg-amber-50 text-amber-700 border-amber-200 hover:bg-amber-100'
                                                }
                                            `}
                                            title="Click to toggle status"
                                        >
                                            {status === 'know' ? <ThumbsUp className="w-3 h-3" /> : <ThumbsDown className="w-3 h-3" />}
                                            {skill}
                                        </button>
                                    );
                                })
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* 7-Day Plan */}
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Calendar className="w-5 h-5 text-indigo-600" />
                        7-Day Preparation Plan
                    </CardTitle>
                    <Button
                        variant="ghost"
                        onClick={() => copyToClipboard(result.plan.join('\n'), 'Plan')}
                        className="ml-auto"
                    >
                        <Copy className="w-4 h-4 mr-2" />
                        Copy
                    </Button>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        {result.plan.map((dayPlan, index) => (
                            <div key={index} className="flex gap-4 p-4 border rounded-lg bg-gray-50/50 hover:bg-white hover:shadow-sm transition-all">
                                <div className="flex-shrink-0 w-12 h-12 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center font-bold">
                                    D{index + 1 + (index > 1 ? (index > 3 ? (index > 4 ? 2 : 1) : 0) : 0)}
                                </div>
                                <div className="flex items-center">
                                    <p className="text-gray-800 font-medium">{dayPlan}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Checklist */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Target className="w-5 h-5 text-green-600" />
                            Round-wise Checklist
                        </CardTitle>
                        <Button
                            variant="ghost"
                            onClick={() => copyToClipboard(Object.entries(result.checklist).map(([r, i]) => `${r}:\n${i.join('\n')}`).join('\n\n'), 'Checklist')}
                            className="ml-auto"
                        >
                            <Copy className="w-4 h-4" />
                        </Button>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        {Object.entries(result.checklist).map(([round, items]) => (
                            <div key={round}>
                                <h4 className="font-semibold text-gray-900 mb-2 text-sm uppercase tracking-wider">{round}</h4>
                                <ul className="space-y-2">
                                    {items.map((item, i) => (
                                        <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                                            <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5" />
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </CardContent>
                </Card>

                {/* Interview Questions */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <BrainCircuit className="w-5 h-5 text-purple-600" />
                            Likely Interview Questions
                        </CardTitle>
                        <Button
                            variant="ghost"
                            onClick={() => copyToClipboard(result.questions.join('\n'), 'Questions')}
                            className="ml-auto"
                        >
                            <Copy className="w-4 h-4" />
                        </Button>
                    </CardHeader>
                    <CardContent>
                        <ul className="space-y-3">
                            {result.questions.map((q, i) => (
                                <li key={i} className="p-3 bg-gray-50 rounded-lg text-sm text-gray-700 border-l-4 border-purple-500">
                                    {q}
                                </li>
                            ))}
                        </ul>
                    </CardContent>
                </Card>
            </div>

            {/* Action Next Box */}
            <Card className="bg-indigo-50 border-indigo-100">
                <CardContent className="p-6 flex flex-col md:flex-row items-center justify-between gap-4">
                    <div>
                        <h3 className="text-lg font-bold text-indigo-900 mb-1">Recommended Next Step</h3>
                        <p className="text-indigo-700 text-sm">
                            Focus on your weak areas:
                            <span className="font-medium">
                                {Object.keys(skillConfidence).filter(s => skillConfidence[s] === 'practice').slice(0, 3).join(', ') || 'None! Great job!'}
                            </span>
                        </p>
                    </div>
                    <Button onClick={() => window.alert("Starting Day 1 Plan...")} className="bg-indigo-600 hover:bg-indigo-700 text-white whitespace-nowrap">
                        Start Day 1 Plan Now
                    </Button>
                </CardContent>
            </Card>
        </div >
    );
};
