export const hackathons = [
    {
        hackathonId: 1,
        title: "AI Innovation Challenge",
        teamSizeMin: 2,
        teamSizeMax: 4
    },
    {
        hackathonId: 2,
        title: "Web Development Hackathon",
        teamSizeMin: 1,
        teamSizeMax: 3
    },
    {
        hackathonId: 3,
        title: "Cyber Security Challenge",
        teamSizeMin: 2,
        teamSizeMax: 3
    },
    {
        hackathonId: 4,
        title: "Data Science Hackathon",
        teamSizeMin: 1,
        teamSizeMax: 4
    }
];

export const currentUser = {
    userId: 101,
    name: "Demo Participant",
    email: "participant@example.com",
    role: "PARTICIPANT"
};
export const secondUser = {
    userId: 102,
    name: "Rahul Sharma",
    email: "rahul@example.com",
    role: "PARTICIPANT"
};
export const submissions = [
    {
        submissionId: 1,
        hackathonId: 1,
        teamName: "Code Worrier",
        projectTitle: "AI Gesture Translator",
        description: "Real-time gesture recognition system.",
        githubUrl: "https://github.com/",
        demoUrl: "",
        submittedAt: "2026-12-05T10:30:00",
        status: "PENDING"
    },
    {
        submissionId: 2,
        hackathonId: 1,
        teamName: "Tech Titans",
        projectTitle: "Smart Healthcare",
        description: "AI-based healthcare assistance platform.",
        githubUrl: "https://github.com/",
        demoUrl: "",
        submittedAt: "2026-12-05T11:30:00",
        status: "EVALUATED",
        evaluation: {
        innovation: 18,
        technicalImplementation: 17,
        uiUx: 15,
        impact: 16,
        presentation: 14,
        totalScore: 80,
        feedback: "Good concept and implementation.",
        evaluatedAt: "2026-12-05T14:30:00"
    }
    },
    {
        submissionId: 3,
        hackathonId: 1,
        teamName: "Innovators",
        projectTitle: "AI Learning Assistant",
        description: "Personalized learning platform.",
        githubUrl: "https://github.com/",
        demoUrl: "",
        submittedAt: "2026-12-05T12:30:00",
        status: "PENDING"
    }
];