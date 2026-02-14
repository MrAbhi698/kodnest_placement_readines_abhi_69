
import { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { CheckCircle2, Circle, Copy, Rocket, ExternalLink } from 'lucide-react';

const SUBMISSION_KEY = 'prp_final_submission';
const CHECKLIST_KEY = 'prp_test_checklist';

const BUILD_STEPS = [
    { id: '1', label: 'Verified initial routes & structure' },
    { id: '2', label: 'Implemented Landing Page' },
    { id: '3', label: 'Built Dashboard Shell' },
    { id: '4', label: 'Integrated JD Analysis Engine' },
    { id: '5', label: 'Added Company Intel Layer' },
    { id: '6', label: 'Hardened Validation Logic' },
    { id: '7', label: 'Implemented Test Checklist' },
    { id: '8', label: 'Deployed to Vercel/Netlify' },
];

export const ProofPage = () => {
    const [stepStatus, setStepStatus] = useState<Record<string, boolean>>({});
    const [links, setLinks] = useState({
        lovable: '',
        github: '',
        deployed: ''
    });
    const [checklistPassed, setChecklistPassed] = useState(false);
    const [shipped, setShipped] = useState(false);

    useEffect(() => {
        // Load saved state
        const saved = localStorage.getItem(SUBMISSION_KEY);
        if (saved) {
            const parsed = JSON.parse(saved);
            setStepStatus(parsed.stepStatus || {});
            setLinks(parsed.links || { lovable: '', github: '', deployed: '' });
        }

        // Check if 10/10 tests passed
        const checklist = localStorage.getItem(CHECKLIST_KEY);
        if (checklist) {
            const passed = Object.values(JSON.parse(checklist)).filter(Boolean).length;
            setChecklistPassed(passed >= 10);
        }
    }, []);

    useEffect(() => {
        // Save state on change
        localStorage.setItem(SUBMISSION_KEY, JSON.stringify({ stepStatus, links }));

        // Check shippable logic
        const allSteps = BUILD_STEPS.every(s => stepStatus[s.id]);
        const allLinks = links.lovable && links.github && links.deployed;
        const validLinks = validateURL(links.lovable) && validateURL(links.github) && validateURL(links.deployed);

        setShipped(allSteps && checklistPassed && !!allLinks && validLinks);
    }, [stepStatus, links, checklistPassed]);

    const toggleStep = (id: string) => {
        setStepStatus(prev => ({ ...prev, [id]: !prev[id] }));
    };

    const validateURL = (url: string) => {
        try {
            new URL(url);
            return true;
        } catch (e) {
            return false;
        }
    };

    const copyFinalSubmission = () => {
        const text = `
------------------------------------------
Placement Readiness Platform — Final Submission

Lovable Project: ${links.lovable}
GitHub Repository: ${links.github}
Live Deployment: ${links.deployed}

Core Capabilities:
- JD skill extraction (deterministic)
- Round mapping engine
- 7-day prep plan
- Interactive readiness scoring
- History persistence
------------------------------------------
        `.trim();
        navigator.clipboard.writeText(text);
        alert('Final Submission copied to clipboard!');
    };

    return (
        <div className="space-y-8 pb-12">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Proof of Work</h1>
                    <p className="text-gray-500 mt-1">Track your build progress and generate final submission.</p>
                </div>
                <div className={`px-4 py-2 rounded-full font-bold flex items-center gap-2 ${shipped ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                    {shipped ? <Rocket className="w-5 h-5" /> : <Circle className="w-5 h-5" />}
                    {shipped ? 'SHIPPED' : 'IN PROGRESS'}
                </div>
            </div>

            {/* Shipped Message */}
            {shipped && (
                <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg p-8 text-white shadow-lg animate-fade-in relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-4 opacity-10">
                        <Rocket className="w-48 h-48" />
                    </div>
                    <h2 className="text-2xl font-bold mb-4">You built a real product.</h2>
                    <p className="text-lg opacity-90 max-w-2xl">
                        Not a tutorial. Not a clone. A structured tool that solves a real problem.
                        <br />
                        This is your proof of work.
                    </p>
                </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Step Completion */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <CheckCircle2 className="w-5 h-5 text-indigo-600" />
                            Build Steps
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                        {BUILD_STEPS.map(step => (
                            <div key={step.id}
                                onClick={() => toggleStep(step.id)}
                                className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-colors ${stepStatus[step.id] ? 'bg-green-50 border-green-200' : 'hover:bg-gray-50'}`}
                            >
                                <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${stepStatus[step.id] ? 'bg-green-500 border-green-500 text-white' : 'border-gray-300'}`}>
                                    {stepStatus[step.id] && <CheckCircle2 className="w-3.5 h-3.5" />}
                                </div>
                                <span className={`text-sm font-medium ${stepStatus[step.id] ? 'text-gray-900' : 'text-gray-500'}`}>
                                    {step.label}
                                </span>
                            </div>
                        ))}
                    </CardContent>
                </Card>

                {/* Requirements & Artifacts */}
                <div className="space-y-6">
                    {/* Prerequisites */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Prerequisites</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border">
                                <span className="text-sm font-medium text-gray-700">10/10 Tests Passed</span>
                                {checklistPassed
                                    ? <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded font-bold">PASS</span>
                                    : <span className="text-xs bg-red-100 text-red-700 px-2 py-1 rounded font-bold">PENDING</span>
                                }
                            </div>
                        </CardContent>
                    </Card>

                    {/* Artifact Inputs */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <ExternalLink className="w-5 h-5 text-blue-600" />
                                Project Artifacts
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div>
                                <label className="text-xs font-semibold text-gray-500 uppercase">Lovable Project Link</label>
                                <input
                                    type="url"
                                    placeholder="https://lovable.dev/..."
                                    className={`w-full mt-1 p-2 border rounded text-sm ${links.lovable && !validateURL(links.lovable) ? 'border-red-500 focus:ring-red-200' : 'focus:ring-indigo-200'}`}
                                    value={links.lovable}
                                    onChange={e => setLinks({ ...links, lovable: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="text-xs font-semibold text-gray-500 uppercase">GitHub Repository</label>
                                <input
                                    type="url"
                                    placeholder="https://github.com/..."
                                    className={`w-full mt-1 p-2 border rounded text-sm ${links.github && !validateURL(links.github) ? 'border-red-500 focus:ring-red-200' : 'focus:ring-indigo-200'}`}
                                    value={links.github}
                                    onChange={e => setLinks({ ...links, github: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="text-xs font-semibold text-gray-500 uppercase">Deployed URL</label>
                                <input
                                    type="url"
                                    placeholder="https://my-app.vercel.app"
                                    className={`w-full mt-1 p-2 border rounded text-sm ${links.deployed && !validateURL(links.deployed) ? 'border-red-500 focus:ring-red-200' : 'focus:ring-indigo-200'}`}
                                    value={links.deployed}
                                    onChange={e => setLinks({ ...links, deployed: e.target.value })}
                                />
                            </div>
                        </CardContent>
                    </Card>

                    <Button
                        disabled={!shipped}
                        onClick={copyFinalSubmission}
                        className={`w-full py-6 text-lg font-bold shadow-lg ${shipped ? 'bg-indigo-600 hover:bg-indigo-700' : 'bg-gray-300 cursor-not-allowed'}`}
                    >
                        <Copy className="w-5 h-5 mr-2" />
                        Copy Final Submission
                    </Button>
                </div>
            </div>
        </div>
    );
};
