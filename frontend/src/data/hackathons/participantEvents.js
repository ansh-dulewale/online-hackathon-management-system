import { getOrganizerHackathons, getParticipantHackathons } from "./hackathonStore.js";

const demoHackathons = [
  {
    id: 1,
    title: "AI Innovation Challenge",
    category: "Artificial Intelligence",
    description:
      "Build innovative solutions using Artificial Intelligence to solve real-world problems.",
    eligibility: "Open to college students",
    registrationFee: 500,
    registrationStart: "2026-12-01",
    registrationEnd: "2026-12-20",
    hackathonStart: "2027-01-05",
    hackathonEnd: "2027-01-07",
    teamSizeMin: 2,
    teamSizeMax: 4,
    status: "Upcoming",
    rules: [
      "Participants must follow the hackathon guidelines.",
      "Teams must contain 2 to 4 members.",
      "Projects must be submitted before the deadline.",
      "Plagiarism is strictly prohibited.",
    ],
  },
  {
    id: 2,
    title: "Web Development Hackathon",
    category: "Web Development",
    description:
      "Create modern, responsive and user-friendly web applications.",
    eligibility: "Open to all registered students",
    registrationFee: 0,
    registrationStart: "2026-12-05",
    registrationEnd: "2026-12-25",
    hackathonStart: "2027-01-10",
    hackathonEnd: "2027-01-12",
    teamSizeMin: 1,
    teamSizeMax: 3,
    status: "Upcoming",
    rules: [
      "Use appropriate web development technologies.",
      "Teams can contain 1 to 3 members.",
      "Submit your project before the deadline.",
      "All submitted work must be original.",
    ],
  },
  {
    id: 3,
    title: "Cyber Security Challenge",
    category: "Cyber Security",
    description:
      "Solve practical cybersecurity problems and demonstrate your security skills.",
    eligibility: "Open to college students",
    registrationFee: 200,
    registrationStart: "2026-11-01",
    registrationEnd: "2026-11-20",
    hackathonStart: "2026-12-01",
    hackathonEnd: "2026-12-03",
    teamSizeMin: 2,
    teamSizeMax: 3,
    status: "Ongoing",
    rules: [
      "Follow the event security guidelines.",
      "Teams must contain 2 to 3 members.",
      "Only authorized testing environments may be used.",
      "Submit your solutions within the allotted time.",
    ],
  },
  {
    id: 4,
    title: "Data Science Hackathon",
    category: "Data Science",
    description:
      "Explore datasets and build intelligent data-driven solutions.",
    eligibility: "Open to all students",
    registrationFee: 0,
    registrationStart: "2026-10-01",
    registrationEnd: "2026-10-20",
    hackathonStart: "2026-11-01",
    hackathonEnd: "2026-11-03",
    teamSizeMin: 1,
    teamSizeMax: 4,
    status: "Completed",
    rules: [
      "Use the provided dataset for the challenge.",
      "Teams can contain 1 to 4 members.",
      "Explain your methodology clearly.",
      "Submit your final solution before the deadline.",
    ],
  },
];

export function getParticipantEvent(id) {
  return getParticipantHackathons().find(event => event.id === Number(id)) ??
    demoHackathons.find(event => event.id === Number(id));
}

export function getOrganizerEvent(id) {
  return getOrganizerHackathons().find(event => event.hackathon_id === Number(id)) ??
    demoHackathons.find(event => event.id === Number(id));
}

export function getRegistrationWindow(event, now = new Date()) {
  if (event.registrationOpen !== undefined) {
    return { open: event.registrationOpen, notStarted: event.registrationNotStarted, closed: event.registrationClosed };
  }

  const today = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0")
  ].join("-");
  const notStarted = today < event.registrationStart;
  const closed = today > event.registrationEnd;
  return { open: event.status === "Upcoming" && !notStarted && !closed, notStarted, closed };
}
