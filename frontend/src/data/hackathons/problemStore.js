import { getOrganizerHackathons } from "./hackathonStore.js";

const storageKey = "hackathon_problem_statements";

const demoProblems = [
  {
    problem_id: 1,
    hackathon_id: 1,
    title: "AI-Based Healthcare Assistant",
    description:
      "Build an AI-powered healthcare assistant that helps users understand health-related queries.",
    requirements:
      "React, Java, Spring Boot, MySQL",
  },
  {
    problem_id: 2,
    hackathon_id: 1,
    title: "Smart Traffic Management",
    description:
      "Develop a smart traffic management solution to reduce congestion using real-time data.",
    requirements:
      "Java, Python, Machine Learning",
  },
  {
    problem_id: 3,
    hackathon_id: 2,
    title: "Secure Online Payment System",
    description:
      "Create a secure online payment platform with transaction tracking.",
    requirements:
      "React, Node.js, MySQL",
  },
];

function getCreatedProblems() {
    return JSON.parse(localStorage.getItem(storageKey) ?? "[]");
}

export function getProblemStatements() {
    return [...getCreatedProblems().reverse(), ...demoProblems];
}

export function getProblemsForHackathon(hackathonId) {
    return getProblemStatements().filter(problem => problem.hackathon_id === Number(hackathonId));
}

export function createProblemStatement(formData) {
    const hackathonId = Number(formData.hackathon_id);
    const title = formData.title.trim();
    const description = formData.description.trim();

    if (!getOrganizerHackathons().some(event => event.hackathon_id === hackathonId)) {
        throw new Error("Select a hackathon.");
    }
    if (!title || title.length > 200 || !description) {
        throw new Error("Enter a title of up to 200 characters and a description.");
    }

    const problems = getCreatedProblems();
    problems.push({
        problem_id: (problems.at(-1)?.problem_id ?? demoProblems.length) + 1,
        hackathon_id: hackathonId,
        title,
        description,
        requirements: formData.requirements.trim()
    });
    localStorage.setItem(storageKey, JSON.stringify(problems));
}
