# Vercel Deployment

This repository has two deployable apps:

- Backend: root folder, Express API exposed through `api/index.js`
- Frontend: `frontend`, Vite React app

Deploy them as two separate Vercel projects from the same GitHub repository.

## 1. Push To GitHub

From this project folder:

```bash
git init
git add .
git commit -m "Prepare Vercel deployment"
git branch -M main
git remote add origin https://github.com/<your-user>/<your-repo>.git
git push -u origin main
```

If you are working from Google Colab, clone or upload the project there first, then run the same Git commands from the project directory.

## 2. Deploy Backend

In Vercel:

- Import the GitHub repository.
- Set Root Directory to the repository root.
- Framework Preset: Other.
- Build Command: leave empty or use Vercel default.
- Output Directory: leave empty.

Backend environment variables:

```text
MONGODB_URI=<your MongoDB Atlas connection string>
JWT_SECRET=<strong random secret>
FRONTEND_ORIGINS=https://your-frontend.vercel.app
CODE_RUN_TIMEOUT_MS=5000
```

After deploy, the backend health URL should return JSON:

```text
https://your-backend.vercel.app/
```

## 3. Deploy Frontend

Create a second Vercel project from the same GitHub repository:

- Root Directory: `frontend`
- Framework Preset: Vite
- Build Command: `npm run build`
- Output Directory: `dist`

Frontend environment variables:

```text
VITE_API_BASE_URL=https://your-backend.vercel.app
```

Do not add a trailing slash to `VITE_API_BASE_URL`.

## Important Runtime Note

The backend is shaped for Vercel serverless deployment, writes temporary generated files to the system temp folder, and has execution timeouts.

However, the code runner endpoints still depend on native `g++` and Python commands. Vercel serverless does not provide a dedicated online-judge sandbox, so these endpoints may fail or be unreliable there. For a production coding platform, move code execution to an external judge service or a Docker-based backend host, then keep the frontend on Vercel.
