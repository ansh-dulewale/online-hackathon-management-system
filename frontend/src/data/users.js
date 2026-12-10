const users = [
    {
        userId:1,
        name: "Test Participant",
        email: "participant@gmail.com",
        password:"Test123",
        role:"PARTICIPANT"
    },
    {
        userId:2,
        name: "Test Organizer",
        email: "organizer@gmail.com",
        password:"Test123",
        role:"ORGANIZER"
    }
]

const storageKey = "hackathon_demo_users";

function getRegisteredUsers() {
    return JSON.parse(localStorage.getItem(storageKey) ?? "[]");
}

export function findUserByEmail(email) {
    const normalizedEmail = email.trim().toLowerCase();
    return [...users, ...getRegisteredUsers()].find(user => user.email === normalizedEmail);
}

export function registerUser({ name, email, password, role }) {
    if (findUserByEmail(email)) {
        throw new Error("An account with this email already exists.");
    }

    const registeredUsers = getRegisteredUsers();
    const userIds = [...users, ...registeredUsers].map(user => user.userId);
    registeredUsers.push({
        userId: Math.max(...userIds) + 1,
        name: name.trim(),
        email: email.trim().toLowerCase(),
        password,
        role
    });
    localStorage.setItem(storageKey, JSON.stringify(registeredUsers));
}
