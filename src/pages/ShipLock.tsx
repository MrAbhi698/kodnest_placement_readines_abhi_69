
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Lock, Rocket, CheckCircle2, ArrowLeft } from 'lucide-react';

const CHECKLIST_KEY = 'prp_test_checklist';
const TOTAL_ITEMS = 10;

export const ShipLock = () => {
    const navigate = useNavigate();
    const [isLocked] = useState(() => {
        const saved = localStorage.getItem(CHECKLIST_KEY);
        if (saved) {
            const checked = JSON.parse(saved);
            const count = Object.values(checked).filter(Boolean).length;
            return count !== TOTAL_ITEMS;
        }
        return true;
    });

    if (isLocked) {
        return (
            <div className="min-h-screen bg-red-50 flex items-center justify-center p-6">
                <Card className="max-w-md w-full border-red-200 shadow-xl bg-white">
                    <CardHeader className="text-center pb-2">
                        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Lock className="w-8 h-8 text-red-600" />
                        </div>
                        <CardTitle className="text-2xl font-bold text-red-900">Ship Locked</CardTitle>
                    </CardHeader>
                    <CardContent className="text-center space-y-6">
                        <p className="text-gray-600">
                            You cannot ship this project until all 10 verification tests have passed.
                            <br />
                            Please complete the checklist first.
                        </p>
                        <Button onClick={() => navigate('/prp/07-test')} className="w-full bg-red-600 hover:bg-red-700">
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            Go to Test Checklist
                        </Button>
                    </CardContent>
                </Card>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-indigo-900 flex items-center justify-center p-6 text-white">
            <div className="max-w-2xl w-full text-center space-y-8">
                <div className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center mx-auto shadow-2xl animate-bounce">
                    <Rocket className="w-12 h-12 text-white" />
                </div>

                <h1 className="text-5xl font-extrabold tracking-tight">Ready for Takeoff!</h1>
                <p className="text-xl text-indigo-200">
                    All systems go. The Placement Readiness Platform is hardened, tested, and ready to ship.
                </p>

                <Card className="bg-white/10 backdrop-blur-lg border-white/20 text-left p-6 mt-8">
                    <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                        <CheckCircle2 className="w-5 h-5 text-green-400" />
                        Verification Summary
                    </h3>
                    <ul className="space-y-2 text-indigo-100 text-sm">
                        <li>• Validation logic hardened</li>
                        <li>• Schema enforcement active</li>
                        <li>• Edge cases covered</li>
                        <li>• 10/10 Tests Passed manually</li>
                    </ul>
                </Card>

                <div className="pt-8">
                    <Button
                        onClick={() => window.alert('Shipping initialized... (Demo End)')}
                        className="bg-green-500 hover:bg-green-600 text-white px-8 py-4 text-lg font-bold rounded-full shadow-lg shadow-green-500/30 transform hover:scale-105 transition-all"
                    >
                        SHIP IT NOW 🚀
                    </Button>
                </div>

                <div className="pt-4">
                    <Button variant="ghost" onClick={() => navigate('/app/dashboard')} className="text-indigo-300 hover:text-white">
                        Back to Dashboard
                    </Button>
                </div>
            </div>
        </div>
    );
};
