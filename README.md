# Online Hackathon Management System

A web-based platform designed to simplify the organization and management of hackathons. It provides separate functionalities for organizers and participants, covering hackathon creation, registration, team formation, project submissions, evaluation, and results.

## Project Overview

The Online Hackathon Management System aims to bring the complete hackathon process onto one platform.

Organizers can create and manage hackathons, define problem statements, and evaluate project submissions. Participants can explore hackathons, register, form teams, submit projects, and view results.

## User Roles

The system supports two user roles:

### 1. Organizer
- Create and manage hackathons.
- Add and manage problem statements.
- View participant registrations.
- Evaluate project submissions.
- Provide scores and feedback.
- Publish hackathon results.

### 2. Participant
- Create and manage a profile.
- Browse and search available hackathons.
- View hackathon details and rules.
- Register for hackathons.
- Complete registration payments where applicable.
- Create or join teams.
- Submit projects.
- View leaderboards and results.

## Key Features

- User authentication and profile management.
- Hackathon creation and management.
- Hackathon registration and payment tracking.
- Team creation and team member management.
- Problem statement management.
- Project submission with GitHub and demo links.
- Submission evaluation and scoring.
- Leaderboards and result publication.

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React.js |
| Build Tool | Vite |
| Programming Language | JavaScript |
| Styling | Tailwind CSS |
| Backend | Java, Spring Boot (planned) |
| Database | MySQL |
| Version Control | Git and GitHub |

## Database Design

The MySQL database is named `hackathon_management`.

It currently contains the following nine tables:

| No. | Table | Purpose |
|---|---|---|
| 1 | users | Stores organizer and participant details |
| 2 | hackathons | Stores hackathon information |
| 3 | problem_statements | Stores hackathon problem statements |
| 4 | registrations | Tracks participant registrations |
| 5 | payments | Stores registration payment details |
| 6 | teams | Stores teams created for hackathons |
| 7 | team_members | Tracks team members and captains |
| 8 | submissions | Stores submitted projects |
| 9 | evaluations | Stores scores and evaluation feedback |

The database creation script is available at `db_script/main.sql`.

## Project Structure

```text
online-hackathon-management-system/
│
├── db_script/
│   └── main.sql
│
├── frontend/
│   ├── public/
│   ├── src/
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js
│
└── README.md
```

## Getting Started

### Prerequisites

Install the following software:

- Node.js and npm
- MySQL Server
- Git

### 1. Clone the repository

```bash
git clone https://github.com/ansh-dulewale/online-hackathon-management-system.git
```

### 2. Set up the database

1. Open MySQL Workbench or your preferred MySQL client.
2. Open `db_script/main.sql`.
3. Execute the script to create the `hackathon_management` database and its tables.

### 3. Run the frontend

Open a terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install the dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL displayed in your terminal (usually `http://localhost:5173`).

## Team Members and Responsibilities

| Team Member | Module / Responsibility |
|---|---|
| Ansh | Authentication and Profile Management |
| Swayam | Participant Module |
| Rohit | Organizer and Hackathon Management |
| Apurva | Teams, Submissions, Evaluation and Results |

## Development Status

The project is under development. The frontend setup and initial MySQL database script are available in the repository. Backend implementation and frontend-backend integration will be added as development progresses.

## Future Enhancements

- Secure authentication and authorization.
- Online payment gateway integration.
- Real-time notifications.
- Advanced hackathon search and filtering.
- Automated leaderboard generation.
- Improved project evaluation and reporting.