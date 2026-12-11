# Deploying EmployeeMS

## 1. MongoDB Atlas

Create an Atlas cluster and database user, then copy its connection string.
Add the hosting provider's network access in Atlas.

## 2. Deploy the API on Render

Create a **Web Service** from this repository.

Set the Render **Root Directory** to `server`.

- Build command: `npm install`
- Start command: `npm start`
- Health-check path: `/api/health`

Add these environment variables in Render:

```text
MONGODB_URI=<Atlas connection string>
DB_NAME=EMS
JWT_SECRET=<long random secret>
CLIENT_URL=<frontend URL, added after frontend deployment>
ADMIN_NAME=System Admin
ADMIN_EMAIL=<admin email>
ADMIN_PASSWORD=<strong password>
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=<sender Gmail address>
SMTP_PASS=<Gmail app password>
EMAIL_FROM=EmployeeMS <sender Gmail address>
```

Copy the deployed API URL, for example `https://ems-api.onrender.com`.

## 3. Deploy the frontend on Netlify

Import the same repository as a Netlify site and set its **Base directory** to `frontend`. `netlify.toml` supplies the build settings.
Add this environment variable before deploying:

```text
VITE_API_URL=https://ems-api.onrender.com
```

Copy the Netlify site URL and update the Render `CLIENT_URL` value to it. If you use both a custom domain and the Netlify URL, separate them with commas.

## Security

Never commit `.env` or `server/.env`. Use your host's encrypted environment-variable settings for production secrets.
