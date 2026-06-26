# LinkForge

**LinkForge** is an open source, self-hosted smart link management platform designed to help you organize, manage, and share your most important links. Easily create customizable, human-readable shortcuts to streamline your link management.

## Project Overview

In today's workplace, essential information is often scattered across the cloud in the form of links. We understand the frustration of endlessly searching through emails, messages, and websites just to find the right link. 

That's why we developed LinkForge, a solution that transforms these links into easily accessible, discoverable, and shareable shortcuts. Welcome the organizational ease of LinkForge into your daily online workflow.

## Features

- **URL Shortening**: Create customizable short links for any URL.
- **Collections**: Group related shortcuts into shared collections.
- **Sharing**: Share short links publicly or only with your teammates.
- **Analytics**: View statistics on your dashboard.
- **Theme Support**: Built-in Light and Dark modes.
- **Responsive Design**: Mobile, tablet, and desktop ready.

## Screenshots

*(Placeholders for future screenshots)*

- Dashboard
- Analytics
- Link Management
- Dark Mode
- Light Mode

## Tech Stack

- **Frontend**: React, TypeScript, TailwindCSS, Radix UI, Vite
- **Backend**: Go (Golang)
- **Database**: SQLite (default), PostgreSQL
- **Build Tools**: pnpm, Make (if configured), Docker

## Installation Guide

### Clone Repository

```bash
git clone https://linkforge.example.com/repository.git
cd slash
```

### Install Dependencies

We use `pnpm` for the frontend dependencies:

```bash
cd frontend/web
pnpm install
cd ../../
```

### Configure Environment

Copy the example environment configuration:

```bash
cp .env.example .env
```

Review and edit `.env` to suit your needs:
- `LINKFORGE_MODE`: Set to `dev` for development, `prod` for production.
- `LINKFORGE_PORT`: The port the backend will bind to (default 5231).
- `LINKFORGE_DATA`: Where the database file will be stored.
- `LINKFORGE_DRIVER`: Either `sqlite` or `postgres`.
- `LINKFORGE_DSN`: Your database connection string or file path.

### Run Without Docker

If you prefer to run LinkForge locally without Docker, follow these steps.

**Prerequisites**:
- Node.js (v18+)
- pnpm
- Go (1.23+)

**1. Run the Frontend Development Server**
In your first terminal:
```bash
cd frontend/web
pnpm dev
```
The frontend will start on `http://localhost:3000`.

**2. Run the Backend Server**
In a second terminal, run the backend API server. It will automatically create the SQLite database in the specified `LINKFORGE_DATA` directory.
```bash
go run ./bin/slash/main.go --mode dev --port 8082
```

The backend server is now running on `http://localhost:8082`. Access the application via `http://localhost:3000` to utilize the live-reloading Vite dev server.

### Production Build (Local)

To build and run a monolithic production binary locally without Docker:

```bash
# 1. Build frontend
cd frontend/web
pnpm build
# 2. Copy the frontend build to the backend route directory
cp -r dist ../../server/route/frontend/
cd ../../
# 3. Build Go executable
go build -o ./build/linkforge ./bin/slash/main.go
# 4. Run the production binary
./build/linkforge --mode prod
```

### Deploy with Docker

We provide a `docker-compose.yml` file for easy deployment:

```bash
docker-compose up -d
```

## Troubleshooting

- **No embeddable frontend found**: You are running the backend in production mode without building the frontend first. Follow the "Production Build" steps above.
- **Port Conflicts**: If port 8082 or 5231 is in use, modify the `LINKFORGE_PORT` environment variable or the `--port` flag.
- **Dependency Issues**: Ensure you have `corepack enable` if your `pnpm` is not globally accessible, or just use `npm install -g pnpm`.

## Cleanup Guide

### Removing Generated Files

If you need to reset your workspace, you can remove generated files with:

```bash
# On Linux / macOS / WSL
rm -rf frontend/web/node_modules
rm -rf frontend/web/dist
rm -rf build

# On Windows (PowerShell)
Remove-Item -Recurse -Force frontend\web\node_modules, frontend\web\dist, build -ErrorAction SilentlyContinue
```

## Contribution Guide

- **Branch Naming**: Use `feature/xyz` or `fix/xyz`.
- **Commit Messages**: Follow standard conventional commits format.
- **Pull Requests**: Provide a clear description and attach screenshots if making UI changes.

## License

This project is open-sourced under its original license. Please refer to the `LICENSE` file for more details.
