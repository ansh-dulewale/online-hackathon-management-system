const storageKey = "hackathon_created_events";

const participantStatuses = {
    OPEN: "Upcoming",
    ONGOING: "Ongoing",
    COMPLETED: "Completed"
};

export function getCreatedHackathons() {
    return JSON.parse(localStorage.getItem(storageKey) ?? "[]");
}

export function createHackathon(formData) {
    const details = Object.fromEntries(
        Array.from(formData, ([key, value]) => [key, value.trim()])
    );
    const { registration_start, registration_end, start_date, end_date } = details;
    const min = Number(details.team_size_min);
    const max = Number(details.team_size_max);

    if (!details.title) {
        throw new Error("Enter a hackathon title.");
    }
    if (!(registration_start < registration_end &&
        registration_end <= start_date && start_date < end_date)) {
        throw new Error("Registration must end before or at the event start, and each end time must follow its start time.");
    }
    if (min > max) {
        throw new Error("Maximum team size must be at least the minimum team size.");
    }

    const events = getCreatedHackathons();
    const event = {
        ...details,
        hackathon_id: Math.max(Date.now(), (events.at(-1)?.hackathon_id ?? 0) + 1),
        registration_fee: Number(details.registration_fee),
        team_size_min: min,
        team_size_max: max,
        participants: 0
    };
    localStorage.setItem(storageKey, JSON.stringify([...events, event]));
}

export function getParticipantHackathons() {
    const now = Date.now();
    return getCreatedHackathons()
        .filter(event => Object.hasOwn(participantStatuses, event.status))
        .map(event => {
            const registrationNotStarted = now < Date.parse(event.registration_start);
            const registrationClosed = now > Date.parse(event.registration_end);

            return {
                id: event.hackathon_id,
                title: event.title,
                category: "",
                description: event.description,
                bannerUrl: event.banner_url,
                eligibility: event.eligibility,
                rules: event.rules.split(/\r?\n/).filter(line => line.trim()),
                registrationFee: event.registration_fee,
                registrationStart: event.registration_start,
                registrationEnd: event.registration_end,
                hackathonStart: event.start_date,
                hackathonEnd: event.end_date,
                teamSizeMin: event.team_size_min,
                teamSizeMax: event.team_size_max,
                status: participantStatuses[event.status],
                registrationNotStarted,
                registrationClosed,
                registrationOpen: event.status === "OPEN" && !registrationNotStarted && !registrationClosed
            };
        });
}
