import type { AnalysisResult } from './analyzer';

const STORAGE_KEY = 'kodnest_analysis_history';

export const saveAnalysis = (result: AnalysisResult): void => {
    try {
        const history = getHistory();
        history.unshift(result); // Add new result to the beginning
        localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
    } catch (error) {
        console.error("Failed to save analysis to localStorage:", error);
    }
};

export const getHistory = (): AnalysisResult[] => {
    try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (!stored) return [];

        const parsed = JSON.parse(stored);
        if (!Array.isArray(parsed)) return [];

        // Strictly valid schema
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const validHistory = parsed.filter((item: any) => {
            return item &&
                typeof item.id === 'string' &&
                typeof item.createdAt === 'string' &&
                item.finalScore !== undefined && // Key valid check
                typeof item.extractedSkills === 'object';
        });

        if (validHistory.length < parsed.length) {
            console.warn("Some corrupted history entries were filtered out.");
        }

        return validHistory;
    } catch (error) {
        console.error("Failed to retrieve history from localStorage:", error);
        return [];
    }
};

export const getAnalysis = (id: string): AnalysisResult | undefined => {
    const history = getHistory();
    return history.find(item => item.id === id);
};

export const clearHistory = (): void => {
    localStorage.removeItem(STORAGE_KEY);
};

export const updateAnalysis = (id: string, updates: Partial<AnalysisResult>): void => {
    try {
        const history = getHistory();
        const index = history.findIndex(item => item.id === id);
        if (index !== -1) {
            history[index] = { ...history[index], ...updates };
            localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
        }
    } catch (error) {
        console.error("Failed to update analysis in localStorage:", error);
    }
};
