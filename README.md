# JKO Assignment - Monorepo

link: https://jko-fe.lavif.me/

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** 22.0.0 or higher
- **pnpm** 10.14.0+ (`npm install -g pnpm`)
- **Docker** and **Docker Compose** (for containerized development)
- **Git**

## 📁 Project Structure

```
jko-assignment/
├── backend/                 # Fastify API server
│   ├── src/
│   │   ├── server.ts       # Server entry point
│   │   ├── app.ts          # Fastify app configuration
│   │   ├── plugins/        # Fastify plugins (e.g., Prisma)
│   │   └── routes/         # API endpoint definitions
│   ├── prisma/ 
│   │   ├── schema.prisma   # Database schema
│   │   ├── migrations/     # Database migrations
│   │   └── seed.ts         # Database seeding script
│   ├── generated/
│   │   └── prisma/         # Generated Prisma Client types
│   └── package.json
│
├── frontend/                # React Vite application
│   ├── src/
│   │   ├── main.tsx        # App entry point
│   │   ├── routes/         # routes components been applied
│   │   ├── features/       # Feature modules
│   │   ├── components/     # general Reusable UI components
│   │   └── utils/          # Utility functions
│   └── package.json
│
├── scripts/                 # Utility scripts
│   ├── startup.sh          # Environment setup
│   ├── vm-create.sh        # VM creation
│   ├── vm-ssh.sh           # VM SSH access
│   ├── image-push.sh       # Docker image push
│   └── ...
│
├── compose.yaml            # Docker Compose configuration
├── pnpm-workspace.yaml     # pnpm workspace configuration
└── package.json            # Root workspace package

```

## 🛠️ Setup and Installation

### 1. Clone and Install Dependencies

```bash
# Clone the repository
git clone <repository-url>
cd jko-assignment

# Install all dependencies (both backend and frontend)
pnpm install
```

### 2. Environment Configuration

This repo uses three separate `.env` files because the Docker stack, frontend app, and backend app read configuration from different locations.

- root `.env`: used by the workspace-level tooling and `compose.yaml` ans `./scripts/*`. Put shared infrastructure values here.
- `frontend/.env`: used by Vite in the frontend app.
- `backend/.env`: used by the Fastify server and Prisma when running backend commands


### 3. Database Setup

```bash
# Generate Prisma Client
pnpm dlx prisma generate

# Run migrations
pnpm dlx prisma migrate dev

# (Optional) Seed the database
pnpm dlx prisma db seed
```

bonus: you can use `scripts/vm-ssh-tunnel.sh` to connect db any where you want

## development

### Backend development

0. setup the .env file
1. start db with `pnpm docker:dev:postgres` in repo root dir
2. start backend service with `pnpm run dev` in backend project root dir

### front end development

0. setup the .env file
1. `pnpm run dev`

## production 

### frontend

just push it, project is setup for vercel. Which is darn convenient


### backend

prerequisite: 
- setup root level env file
- your docker image is already push to registry
- your VM is setup ready like: firewall, security group...

let's start!

1. push compose file to VM with `scripts/vm-push.sh`
2. connect to ssh tunnel with `scripts/vm-ssh-tunnel.sh`
3. `cd /usr/app` or the path you config
4. `docker compose up` start up the BE service
