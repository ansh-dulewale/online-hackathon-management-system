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

    team.members = team.members.filter(
        member => member.userId !== memberId
    );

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

    saveTeams(teams);

    return team;
};