# Deployment Guide: Poovathoor Sree Chavarambalam Website to Vercel

This guide will help you deploy your temple website to Vercel.

## 1. Prerequisites
- **GitHub Account**: [Sign up here](https://github.com/join).
- **Vercel Account**: [Sign up here](https://vercel.com/signup).
- **Git Installed**: If not installed, download from [git-scm.com](https://git-scm.com/downloads).

## 2. Initialize Git Repository
Since Git is not in your system path, you need to install it first. After installation:
1.  Open Terminal/Command Prompt in the project folder (`temple-website`).
2.  Run:
    ```bash
    git init
    git add .
    git commit -m "Initial commit"
    ```

## 3. Push to GitHub
1.  Create a **New Repository** on GitHub.
2.  Run the commands shown on GitHub (e.g., `git remote add origin ...`, `git push ...`).

## 4. Deploy on Vercel
1.  Go to [Vercel Dashboard](https://vercel.com/dashboard).
2.  Click **Add New Project**.
3.  Import from **GitHub**.
4.  Select your repository.
5.  Click **Deploy**.

## ⚠️ Important Database Note (SQLite)
Your project uses **SQLite**, creating a local database file (`dev.db`).
- **On Vercel**: The file system is temporary (read-only for persistent storage).
- **What this means**: Any new bookings or admin updates made on the live site **will disappear** shortly after being saved.
- **Solution**: For a real production site, switch to a cloud database like **Vercel Postgres** or **Supabase**.

### How to use Vercel Postgres (Recommended)
1.  In Vercel Project Dashboard -> **Storage** -> Create Database (Postgres).
2.  Update `prisma/schema.prisma`:
    ```prisma
    datasource db {
      provider = "postgresql"
      url      = env("POSTGRES_PRISMA_URL")
      directUrl = env("POSTGRES_URL_NON_POOLING")
    }
    ```
3.  Run `npx prisma generate` locally.
4.  Push changes to GitHub.
