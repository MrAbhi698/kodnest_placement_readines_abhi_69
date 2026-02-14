
export interface CompanyProfile {
    type: 'Enterprise' | 'Startup' | 'Mid-size' | 'Unknown';
    industry: string;
    focus: string;
}

export interface AnalysisResult {
    id: string;
    createdAt: string;
    updatedAt: string;
    company: string; // "" if optional
    role: string;    // "" if optional
    jdText: string;
    extractedSkills: {
        "Core CS": string[];
        "Languages": string[];
        "Web": string[];
        "Data": string[];
        "Cloud/DevOps": string[];
        "Testing": string[];
        "General": string[]; // Fallback
    };
    baseScore: number;
    finalScore: number;
    skillConfidenceMap: Record<string, 'know' | 'practice'>;
    plan: string[]; // 7-day plan
    checklist: Record<string, string[]>; // Round-wise checklist
    questions: string[];
    companyProfile: CompanyProfile;
    roundMap: { round: string, description: string, whyItMatters: string }[];
    readinessScore: number;
}

const CATEGORIES: Record<string, string[]> = {
    "Core CS": ["DSA", "OOP", "DBMS", "OS", "Networks", "Data Structures", "Algorithms", "Object Oriented Programming", "Operating Systems", "Computer Networks"],
    "Languages": ["Java", "Python", "JavaScript", "TypeScript", "C++", "C#", "Go", "Rust", "Swift", "Kotlin", "PHP", "Ruby"],
    "Web": ["React", "Next.js", "Node.js", "Express", "REST", "GraphQL", "Vue", "Angular", "HTML", "CSS", "Tailwind", "Bootstrap"],
    "Data": ["SQL", "MongoDB", "PostgreSQL", "MySQL", "Redis", "NoSQL", "Firebase", "Supabase"],
    "Cloud/DevOps": ["AWS", "Azure", "GCP", "Docker", "Kubernetes", "CI/CD", "Linux", "Jenkins", "Git", "GitHub"],
    "Testing": ["Selenium", "Cypress", "Playwright", "JUnit", "PyTest", "Jest", "Mocha", "Chai"]
};

export const extractSkills = (jdText: string): AnalysisResult['extractedSkills'] => {
    // Initialize with empty arrays
    const extracted: AnalysisResult['extractedSkills'] = {
        "Core CS": [],
        "Languages": [],
        "Web": [],
        "Data": [],
        "Cloud/DevOps": [],
        "Testing": [],
        "General": []
    };
    const lowerJD = jdText.toLowerCase();

    let hasSkills = false;

    for (const [category, keywords] of Object.entries(CATEGORIES) as [keyof AnalysisResult['extractedSkills'], string[]][]) {
        const found = keywords.filter(keyword => {
            const escaped = keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            const regex = new RegExp(`\\b${escaped}\\b`, 'i');
            if (keyword === 'C++' || keyword === 'C#') {
                return lowerJD.includes(keyword.toLowerCase());
            }
            return regex.test(lowerJD);
        });
        if (found.length > 0) {
            extracted[category] = found;
            hasSkills = true;
        }
    }

    // Fallback if no skills detected
    if (!hasSkills) {
        extracted["General"] = ["Communication", "Problem solving", "Basic coding", "Projects"];
    }

    return extracted;
};

export const calculateReadinessScore = (
    company: string,
    role: string,
    jdText: string,
    extractedSkills: AnalysisResult['extractedSkills']
): number => {
    let score = 35; // Base score

    // +5 per detected category with items (max 30)
    const categoryCount = Object.values(extractedSkills).filter(s => s.length > 0 && s[0] !== "Communication").length;
    score += Math.min(categoryCount * 5, 30);

    // +10 if company provided
    if (company.trim().length > 0) score += 10;

    // +10 if role provided
    if (role.trim().length > 0) score += 10;

    // +10 if JD length > 800 chars
    if (jdText.length > 800) score += 10;

    return Math.min(score, 100);
};

export const generatePlan = (extractedSkills: AnalysisResult['extractedSkills']): string[] => {
    const allSkills = Object.values(extractedSkills).flat();
    const plan = [
        "Day 1-2: Basics + Core CS (OS, DBMS, OOP)",
        "Day 3-4: DSA + Coding Practice (Arrays, Strings, Trees)",
        "Day 5: Project Review + Resume Alignment",
        "Day 6: Mock Interview + Behavioral Questions",
        "Day 7: Final Revision + Weak Areas"
    ];

    if (allSkills.some(s => ["React", "HTML", "CSS", "Next.js", "Vue", "Angular"].includes(s))) {
        plan[0] = "Day 1-2: Frontend Fundamentals (DOM, Lifecycle, CSS Box Model) + Core CS";
    }

    if (allSkills.some(s => ["Node.js", "Express", "SQL", "MongoDB"].includes(s))) {
        plan[2] = "Day 3-4: Backend Architecture + API Design + DSA";
    }

    // Fallback plan logic
    if (extractedSkills["General"].length > 0 && allSkills.length <= 4) {
        plan[0] = "Day 1-2: Research Company & Role + Resume Polish";
        plan[2] = "Day 3-4: Prepare STAR stories for behavioral questions";
    }

    return plan;
};

export const generateChecklist = (extractedSkills: AnalysisResult['extractedSkills']): Record<string, string[]> => {
    return {
        "Round 1: Aptitude / Basics": [
            "Quantitative Aptitude (Time & Work, Probability)",
            "Logical Reasoning (Puzzles, Series)",
            "Verbal Ability (Reading Comprehension)",
            "Basic Programming Logic (Output plotting)"
        ],
        "Round 2: DSA + Core CS": [
            "Data Structures (Arrays, Linked Lists, Stacks, Queues)",
            "Algorithms (Sorting, Searching, Recursion)",
            "DBMS (Normalization, SQL Queries, ACID properties)",
            "OS (Process Management, Threading, Deadlocks)",
            "OOP Concepts (Polymorphism, Inheritance, Encapsulation)"
        ],
        "Round 3: Tech Interview": [
            "Project Deep Dive (Architecture, Challenges, Solutions)",
            "Live Coding / Machine Coding",
            "Tech Stack Specific Questions (" + (Object.values(extractedSkills).flat().slice(0, 3).join(", ") || "General") + ")",
            "System Design Basics (Scalability, Caching, Load Balancing)"
        ],
        "Round 4: Managerial / HR": [
            "Why this company?",
            "Strengths and Weaknesses",
            "Situation handling (Conflict resolution)",
            "Salary Expectations",
            "Where do you see yourself in 5 years?"
        ]
    };
};

export const generateQuestions = (extractedSkills: AnalysisResult['extractedSkills']): string[] => {
    const questions: string[] = [];
    const flatSkills = Object.values(extractedSkills).flat();

    // Default questions
    if (questions.length === 0) {
        questions.push("Tell me about yourself.");
        questions.push("Explain one project you are most proud of.");
    }

    // Keyword specific
    if (flatSkills.some(s => /sql|database/i.test(s))) {
        questions.push("Explain indexing and how it improves query performance.");
        questions.push("What is the difference between TRUNCATE and DELETE?");
    }
    if (flatSkills.some(s => /react/i.test(s))) {
        questions.push("Explain the Virtual DOM and how it works.");
        questions.push("What is the difference between State and Props?");
        questions.push("Explain useEffect dependency array.");
    }
    if (flatSkills.some(s => /node|express/i.test(s))) {
        questions.push("How does the Event Loop work in Node.js?");
        questions.push("Explain Middleware in Express.");
    }
    if (flatSkills.some(s => /java/i.test(s))) {
        questions.push("Explain the difference between JDK, JRE, and JVM.");
        questions.push("What are the pillars of OOPs? Explain with examples.");
    }
    if (flatSkills.some(s => /python/i.test(s))) {
        questions.push("What are decorators in Python?");
        questions.push("Explain list comprehension vs generators.");
    }
    if (flatSkills.some(s => /dsa|algorithm/i.test(s))) {
        questions.push("How would you find a loop in a linked list?");
        questions.push("Explain QuickSort and its time complexity.");
    }

    // Fill up to 10 if needed
    const fillers = [
        "What is your greatest weakness?",
        "Describe a time you faced a technical challenge and how you solved it.",
        "Where do you see yourself in 5 years?",
        "Do you have any questions for us?"
    ];

    while (questions.length < 10) {
        const filler = fillers.shift();
        if (filler) questions.push(filler);
        else break;
    }

    return questions.slice(0, 10);
};


export const analyzeCompany = (company: string): CompanyProfile => {
    const name = company.toLowerCase();

    const enterprises = ['tcs', 'infosys', 'wipro', 'hcl', 'accenture', 'capgemini', 'cognizant', 'ibm', 'amazon', 'google', 'microsoft', 'oracle', 'deloitte', 'kpmg', 'ey', 'pwc', 'salesforce', 'cisco', 'intel'];
    const midSize = ['zoho', 'freshworks', 'ola', 'swiggy', 'zomato', 'flipkart', 'paytm', 'phonepe', 'meesho', 'razorpay', 'zerodha', 'cred'];

    if (enterprises.some(e => name.includes(e))) {
        return {
            type: 'Enterprise',
            industry: 'Technology Services / Product',
            focus: 'Strong fundamentals, DSA, and predictable hiring processes.'
        };
    }

    if (midSize.some(m => name.includes(m))) {
        return {
            type: 'Mid-size',
            industry: 'Tech Product / Internet',
            focus: 'Balance of DSA excellence and practical system design skills.'
        };
    }

    if (company.trim() === '') {
        return {
            type: 'Unknown',
            industry: 'Unknown',
            focus: 'Likely skills-based. Focus on core requirements.'
        };
    }

    return {
        type: 'Startup',
        industry: 'Technology / Software',
        focus: 'Speed, practical problem solving, and ability to build end-to-end features.'
    };
};

export const generateRoundMap = (
    type: 'Enterprise' | 'Startup' | 'Mid-size' | 'Unknown',
    extractedSkills: AnalysisResult['extractedSkills']
): { round: string, description: string, whyItMatters: string }[] => {
    const flatSkills = Object.values(extractedSkills).flat();
    const isFrontend = flatSkills.some(s => ['React', 'Angular', 'Vue', 'HTML', 'CSS'].includes(s));
    const isBackend = flatSkills.some(s => ['Node.js', 'Java', 'Python', 'Go', 'SQL'].includes(s));

    if (type === 'Enterprise') {
        return [
            { round: 'Round 1: Online Assessment', description: 'Aptitude + Basic DSA (Arrays/Strings) + SQL MCQs', whyItMatters: 'Elimination round. Speed and accuracy are key.' },
            { round: 'Round 2: Technical Interview 1', description: 'Deep dive into Core CS (OOP, DBMS, OS) + DSA problems', whyItMatters: 'Validates your foundational computer science knowledge.' },
            { round: 'Round 3: Technical Interview 2', description: 'Project discussion + advanced DSA or System Design basics', whyItMatters: 'Tests your ability to apply knowledge to real-world scenarios.' },
            { round: 'Round 4: HR / Managerial', description: 'Behavioral questions, "Why this company?", relocation check', whyItMatters: 'Ensures cultural fit and long-term commitment.' }
        ];
    } else if (type === 'Startup' || type === 'Mid-size') {
        const round1 = isFrontend || isBackend
            ? { round: 'Round 1: Practical/Machine Coding', description: `Build a small ${isFrontend ? 'UI component' : 'API'} or fix bugs in existing code`, whyItMatters: 'Startups value hands-on coding skills over theoretical knowledge.' }
            : { round: 'Round 1: Screening / DSA', description: 'Problem solving discussion + Resume walkthrough', whyItMatters: 'Quick check of communication and claimed skills.' };

        return [
            round1,
            { round: 'Round 2: Technical Deep Dive', description: 'System Design discussions, Scalability, Database choices', whyItMatters: 'Can you build software that scales and perform well?' },
            { round: 'Round 3: Founder/CTO Round', description: 'Culture fit, passion for product, "What would you change in our app?"', whyItMatters: 'Founders hire for passion and ownership mentality.' }
        ];
    }

    return [
        { round: 'Round 1: Technical Screening', description: 'Resume based questions + Basic coding problems', whyItMatters: 'Standard initial filter.' },
        { round: 'Round 2: Main Technical Interview', description: 'In-depth skill validation', whyItMatters: 'Core competency check.' },
        { round: 'Round 3: Final Discussion', description: 'Salary negotiation and culture fit', whyItMatters: 'Closing the deal.' }
    ];
};

export const analyzeJD = (company: string, role: string, jdText: string): AnalysisResult => {
    const skills = extractSkills(jdText);
    const score = calculateReadinessScore(company, role, jdText, skills); // Base Score
    const plan = generatePlan(skills);
    const checklist = generateChecklist(skills);
    const questions = generateQuestions(skills);
    const companyProfile = analyzeCompany(company);
    const roundMap = generateRoundMap(companyProfile.type, skills);

    return {
        id: generateUUID(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        company,
        role,
        jdText,
        extractedSkills: skills,
        baseScore: score,
        finalScore: score, // Initially same as base
        skillConfidenceMap: {},
        plan,
        checklist,
        questions,
        companyProfile,
        roundMap,
        readinessScore: score
    };
};

function generateUUID() {
    if (typeof crypto !== 'undefined' && crypto.randomUUID) {
        return crypto.randomUUID();
    }
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
        const r = Math.random() * 16 | 0, v = c == 'x' ? r : (r & 0x3 | 0x8);
        return v.toString(16);
    });
}
