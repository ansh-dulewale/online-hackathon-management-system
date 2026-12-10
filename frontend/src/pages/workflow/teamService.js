const STORAGE_KEY = "hackathon_teams";

// Retrieve all teams
export const getTeams = () => {
    const data = localStorage.getItem(STORAGE_KEY);

    return data ? JSON.parse(data) : [];
};

// Save teams
export const saveTeams = (teams) => {
    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(teams)
    );
};

// Retrieve teams for a particular hackathon
export const getTeamsByHackathon = (hackathonId) => {
    return getTeams().filter(
        team => team.hackathonId === Number(hackathonId)
    );
};

// Retrieve a particular team
export const getTeamById = (teamId) => {
    return getTeams().find(
        team => team.teamId === Number(teamId)
    );
};

// Check whether a user already belongs to a team
export const getUserTeam = (hackathonId, userId) => {
    return getTeamsByHackathon(hackathonId).find(
        team => team.members.some(
            member => member.userId === userId
        )
    );
};

export const canJoinTeam = (team, user) =>
    !team.registration || team.registration.memberEmails.includes(user.email.toLowerCase());

export const getEventRegistrations = hackathonId =>
    getTeamsByHackathon(hackathonId).filter(team => team.registration);

export const getTeamInvitation = (hackathonId, email) =>
    getEventRegistrations(hackathonId).find(team =>
        team.registration.memberEmails.includes(email.toLowerCase())
    );

export function registerTeam(hackathon, captain, teamName, memberEmails) {
    const name = teamName.trim();
    const emails = memberEmails.map(email => email.trim().toLowerCase()).filter(Boolean);
    const allEmails = [captain.email.toLowerCase(), ...emails];
    if (!name) {
        throw new Error("Enter a team name.");
    }
    if (new Set(allEmails).size !== allEmails.length) {
        throw new Error("The same email address cannot be entered more than once.");
    }
    if (allEmails.length < hackathon.teamSizeMin || allEmails.length > hackathon.teamSizeMax) {
        throw new Error(`Enter a roster of ${hackathon.teamSizeMin} to ${hackathon.teamSizeMax} people, including the captain.`);
    }

    const teams = getTeams();
    const existingTeam = getUserTeam(hackathon.id, captain.userId);
    if (existingTeam && (existingTeam.registration ||
        existingTeam.createdBy !== captain.userId ||
        existingTeam.teamName.toLowerCase() !== name.toLowerCase())) {
        throw new Error("You already belong to a team in this hackathon. Captains can register an existing team using its current name.");
    }
    if (existingTeam?.members.some(member => !allEmails.includes(member.email.toLowerCase()))) {
        throw new Error("Include all current members when registering your existing team.");
    }
    const conflictingTeam = teams.some(team => team.hackathonId === hackathon.id &&
        team.teamId !== existingTeam?.teamId &&
        [...team.members.map(member => member.email.toLowerCase()), ...(team.registration?.memberEmails ?? [])]
            .some(email => allEmails.includes(email)));
    if (conflictingTeam) {
        throw new Error("A roster email already belongs to another team or invitation in this hackathon.");
    }

    const registration = {
        hackathonId: hackathon.id,
        hackathonTitle: hackathon.title,
        teamName: existingTeam?.teamName ?? name,
        leaderName: captain.name,
        leaderEmail: captain.email,
        memberEmails: emails,
        registeredAt: new Date().toISOString()
    };

    if (existingTeam) {
        saveTeams(teams.map(team => team.teamId === existingTeam.teamId ? { ...team, registration } : team));
    } else {
        createTeam({
            teamId: Math.max(Date.now(), ...teams.map(team => team.teamId + 1)),
            hackathonId: hackathon.id,
            teamName: name,
            createdBy: captain.userId,
            createdAt: registration.registeredAt,
            registration
        }, captain);
    }

    return registration;
}

// Create a new team
export const createTeam = (team, currentUser) => {

    const teams = getTeams();

    // Check duplicate team name
    const duplicate = teams.some(
        item =>
            item.hackathonId === team.hackathonId &&
            item.teamName.toLowerCase() ===
            team.teamName.toLowerCase()
    );

    if (duplicate) {
        throw new Error("Team name already exists.");
    }

    // Check existing membership
    if (getUserTeam(team.hackathonId, currentUser.userId)) {
        throw new Error(
            "You already belong to a team in this hackathon."
        );
    }

    if (getTeamInvitation(team.hackathonId, currentUser.email)) {
        throw new Error("Your email is already listed on a team registration for this hackathon.");
    }

    const newTeam = {
        ...team,
        members: [
            {
                userId: currentUser.userId,
                name: currentUser.name,
                email: currentUser.email,
                isCaptain: true
            }
        ]
    };
    

    teams.push(newTeam);

    saveTeams(teams);

    return newTeam;
};

// Join an existing team
export const joinTeam = (teamId, user, maxTeamSize) => {

    const teams = getTeams();

    const team = teams.find(
        item => item.teamId === Number(teamId)
    );

    if (!team) {
        throw new Error("Team not found.");
    }

    const invitation = getTeamInvitation(team.hackathonId, user.email);
    if (!canJoinTeam(team, user) || (invitation && invitation.teamId !== team.teamId)) {
        throw new Error("Sign in with an email listed on this team's registration.");
    }

    // Check existing membership
    if (getUserTeam(team.hackathonId, user.userId)) {
        throw new Error(
            "You already belong to a team in this hackathon."
        );
    }

    // Check available slots
    if (team.members.length >= maxTeamSize) {
        throw new Error("Team is already full.");
    }

    // Add new member
    team.members.push({
        userId: user.userId,
        name: user.name,
        email: user.email,
        isCaptain: false
    });

    saveTeams(teams);

    return team;
};
// Remove a team member (Captain only)

export const removeMember = (
    teamId,
    memberId,
    captainId
) => {

    const teams = getTeams();

    const team = teams.find(
        item => item.teamId === Number(teamId)
    );

    if (!team) {
        throw new Error("Team not found.");
    }

    const captain = team.members.find(
        member =>
            member.userId === captainId &&
            member.isCaptain
    );

    if (!captain) {
        throw new Error(
            "Only the captain can remove members."
        );
    }

    if (memberId === captainId) {
        throw new Error(
            "Captain cannot remove themselves."
        );
    }

    const removedMember = team.members.find(member => member.userId === memberId);
    team.members = team.members.filter(
        member => member.userId !== memberId
    );

    if (team.registration && removedMember) {
        team.registration.memberEmails = team.registration.memberEmails.filter(
            email => email !== removedMember.email.toLowerCase()
        );
    }

    saveTeams(teams);

    return team;
};


// Leave a team (Ordinary member only)

export const leaveTeam = (teamId, userId) => {

    const teams = getTeams();

    const team = teams.find(
        item => item.teamId === Number(teamId)
    );

    if (!team) {
        throw new Error("Team not found.");
    }

    const member = team.members.find(
        item => item.userId === userId
    );

    if (!member) {
        throw new Error(
            "You are not a member of this team."
        );
    }

    if (member.isCaptain) {
        throw new Error(
            "Captain cannot leave the team."
        );
    }

    team.members = team.members.filter(
        item => item.userId !== userId
    );

    if (team.registration) {
        team.registration.memberEmails = team.registration.memberEmails.filter(
            email => email !== member.email.toLowerCase()
        );
    }

    saveTeams(teams);

    return team;
};
