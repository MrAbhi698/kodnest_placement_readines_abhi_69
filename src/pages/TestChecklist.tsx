
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { CheckCircle2, AlertTriangle, Lock, Unlock, RotateCcw } from 'lucide-react';
import { Progress } from '../components/ui/Progress';

const CHECKLIST_KEY = 'prp_test_checklist';

const TEST_ITEMS = [
    { id: 'jd_req', label: 'JD required validation works', hint: 'Try analyzing without text. Expect alert.' },
    { id: 'short_jd', label: 'Short JD warning shows for <200 chars', hint: 'Paste short text. Expect warning.' },
    { id: 'skills_grp', label: 'Skills extraction groups correctly', hint: 'Check Skills Profile for categories.' },
    { id: 'round_map', label: 'Round mapping changes based on company + skills', hint: 'Compare Enterprise vs Startup results.' },
    { id: 'score_det', label: 'Score calculation is deterministic', hint: 'Score should be same for same JD.' },
    { id: 'skill_tgl', label: 'Skill toggles update score live', hint: 'Toggle skills in results and check score.' },
    { id: 'pers_refresh', label: 'Changes persist after refresh', hint: 'Reload page after toggling skills.' },
    { id: 'history_ok', label: 'History saves and loads correctly', hint: 'Check /app/history for entries.' },
    { id: 'export_ok', label: 'Export buttons copy the correct content', hint: 'Click Copy on Plan/Checklist.' },
    { id: 'no_console', label: 'No console errors on core pages', hint: 'Check DevTools Console.' }
];

export const TestChecklist = () => {
    const navigate = useNavigate();
    const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>(() => {
        const saved = localStorage.getItem(CHECKLIST_KEY);
        return saved ? JSON.parse(saved) : {};
    });

    const toggleItem = (id: string) => {
        setCheckedItems(prev => {
            const next = { ...prev, [id]: !prev[id] };
            localStorage.setItem(CHECKLIST_KEY, JSON.stringify(next));
            return next;
        });
    };

    const resetChecklist = () => {
        if (confirm('Are you sure you want to reset the checklist?')) {
            setCheckedItems({});
            localStorage.removeItem(CHECKLIST_KEY);
        }
    };

    const checkedCount = Object.values(checkedItems).filter(Boolean).length;
    const isComplete = checkedCount === TEST_ITEMS.length;
    const progress = (checkedCount / TEST_ITEMS.length) * 100;

    return (
        <div className="min-h-screen bg-gray-50 p-8 flex justify-center">
            <div className="max-w-2xl w-full space-y-6">

                {/* Header Card */}
                <Card className="border-indigo-100 shadow-md">
                    <CardHeader>
                        <div className="flex justify-between items-center mb-2">
                            <CardTitle className="text-2xl font-bold text-indigo-900">
                                Placement Readiness Test Checklist
                            </CardTitle>
                            <span className={`px-3 py-1 rounded-full text-sm font-bold ${isComplete ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                                {checkedCount} / {TEST_ITEMS.length} Passed
                            </span>
                        </div>
                        <Progress value={progress} className="h-3 bg-gray-100" />
                        <p className="text-sm text-gray-500 mt-2 flex items-center gap-2">
                            {isComplete
                                ? <><CheckCircle2 className="w-4 h-4 text-green-600" /> All tests passed! Ready to ship.</>
                                : <><AlertTriangle className="w-4 h-4 text-amber-500" /> Complete all items to unlock shipping.</>
                            }
                        </p>
                    </CardHeader>
                </Card>

                {/* Checklist Items */}
                <Card className="bg-white shadow-sm">
                    <CardContent className="divide-y divide-gray-100">
                        {TEST_ITEMS.map((item) => (
                            <div key={item.id} className="py-4 flex items-start gap-4 hover:bg-gray-50 p-4 transition-colors rounded-lg">
                                <input
                                    type="checkbox"
                                    id={item.id}
                                    checked={!!checkedItems[item.id]}
                                    onChange={() => toggleItem(item.id)}
                                    className="mt-1 w-5 h-5 text-indigo-600 rounded focus:ring-indigo-500 border-gray-300 cursor-pointer"
                                />
                                <div className="flex-1">
                                    <label htmlFor={item.id} className={`font-medium cursor-pointer ${checkedItems[item.id] ? 'text-gray-900 line-through opacity-70' : 'text-gray-900'}`}>
                                        {item.label}
                                    </label>
                                    <p className="text-xs text-gray-500 mt-1">Hint: {item.hint}</p>
                                </div>
                            </div>
                        ))}
                    </CardContent>
                </Card>

                {/* Footer and Actions */}
                <div className="flex justify-between items-center pt-4">
                    <Button variant="ghost" className="text-gray-500 hover:text-red-600 flex items-center gap-2" onClick={resetChecklist}>
                        <RotateCcw className="w-4 h-4" /> Reset Checklist
                    </Button>

                    <Button
                        disabled={!isComplete}
                        onClick={() => navigate('/prp/08-ship')}
                        className={`px-8 py-6 text-lg shadow-lg flex items-center gap-2 ${isComplete ? 'bg-green-600 hover:bg-green-700' : 'bg-gray-300 cursor-not-allowed'}`}
                    >
                        {isComplete ? <Unlock className="w-5 h-5" /> : <Lock className="w-5 h-5" />}
                        {isComplete ? "Proceed to Ship" : "Locked: Finish Testing"}
                    </Button>
                </div>
            </div>
        </div>
    );
};
