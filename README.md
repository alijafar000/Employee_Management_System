# Employee Management System

A full-stack Employee Management System with separate Admin and Employee portals.

## Project folders

- `frontend/` — React, Vite, Tailwind CSS and React Router application.
- `server/` — Node.js, Express, MongoDB and JWT MVC API.

## Local setup

Open two terminals:

```bash
cd server
npm install
npm run dev
```

```bash
cd frontend
npm install
npm run dev
```

Create `server/.env` from `server/.env.example`. For a production frontend API URL, create `frontend/.env` from `frontend/.env.example`.

## Features

- JWT role-based Admin and Employee authentication
- Employee and department management
- Leave and attendance management
- Salary management
- Assignable employee tasks with Pending, Accepted, Completed and Failed status
- SMTP-based task assignment email notifications

See [DEPLOYMENT.md](DEPLOYMENT.md) for MongoDB Atlas, Render and Netlify deployment instructions.
