import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getHistory } from '../utils/storage';
import type { AnalysisResult } from '../utils/analyzer';
import { Card, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { History as HistoryIcon, ArrowRight, Trash2 } from 'lucide-react';
import { clearHistory } from '../utils/storage';

export const History = () => {
    const navigate = useNavigate();
    const [history, setHistory] = useState<AnalysisResult[]>([]);

    useEffect(() => {
        setHistory(getHistory());
    }, []);

    const handleClear = () => {
        if (confirm("Are you sure you want to clear all history?")) {
            clearHistory();
            setHistory([]);
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-gray-900">Analysis History</h1>
                {history.length > 0 && (
                    <Button variant="secondary" onClick={handleClear} className="text-red-500 hover:bg-red-50 hover:text-red-600 border-red-200">
                        <Trash2 className="w-4 h-4 mr-2" />
                        Clear History
                    </Button>
                )}
            </div>

            {history.length === 0 ? (
                <Card className="p-12 text-center bg-gray-50 border-dashed">
                    <HistoryIcon className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900">No History Yet</h3>
                    <p className="text-gray-500 mb-6">Analyze a job description to get started.</p>
                    <Button onClick={() => navigate('/app/dashboard')}>Go to Dashboard</Button>
                </Card>
            ) : (
                <div className="grid grid-cols-1 gap-4">
                    {history.map((item) => (
                        <Card key={item.id} className="hover:shadow-md transition-shadow cursor-pointer group" onClick={() => navigate(`/app/results?id=${item.id}`)}>
                            <CardContent className="p-6 flex items-center justify-between">
                                <div>
                                    <div className="flex items-center gap-3 mb-1">
                                        <h3 className="text-lg font-semibold text-gray-900">{item.role || 'Unknown Role'}</h3>
                                        <span className="text-sm font-medium px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700">
                                            Score: {item.readinessScore}
                                        </span>
                                    </div>
                                    <p className="text-gray-500">{item.company || 'Unknown Company'} • {new Date(item.createdAt).toLocaleDateString()} {new Date(item.createdAt).toLocaleTimeString()}</p>
                                </div>
                                <ArrowRight className="w-5 h-5 text-gray-300 group-hover:text-indigo-600 transition-colors" />
                            </CardContent>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    );
};
