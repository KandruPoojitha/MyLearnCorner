# MyLearnCorner

Your personal project hub — like your own version of GitHub. Create an account, sign in, and use your dashboard to showcase projects as you build them.

## Features

- Landing page with sign up and sign in
- User accounts stored in MongoDB (passwords hashed with bcrypt)
- Secure session-based auth with HTTP-only cookies
- Personal dashboard (launch page) for each logged-in user
- Ready to extend with project management

## Tech Stack

- **Next.js 15** (App Router)
- **MongoDB** for user storage
- **Tailwind CSS** for styling
- **jose** for JWT sessions
- **bcryptjs** for password hashing

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Set up MongoDB

Create a free cluster at [MongoDB Atlas](https://cloud.mongodb.com), or run MongoDB locally.

1. Create a database user with read/write access
2. Add your IP to the Network Access allowlist
3. Copy your connection string

### 3. Configure environment variables

Copy the example file and fill in your values:

```bash
cp .env.example .env.local
```

Edit `.env.local`:

```
MONGODB_URI=mongodb+srv://your-user:your-password@your-cluster.mongodb.net/?retryWrites=true&w=majority
MONGODB_DB_NAME=mylearncorner
JWT_SECRET=a-long-random-secret-string
```

### 4. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
src/
├── app/
│   ├── api/auth/     # Register, login, logout, me
│   ├── dashboard/    # User launch page (protected)
│   ├── signin/
│   ├── signup/
│   └── page.tsx      # Landing page
├── components/       # UI components
├── lib/
│   ├── auth.ts       # Session & JWT helpers
│   ├── mongodb.ts    # DB connection
│   └── users.ts      # User CRUD
└── middleware.ts     # Route protection
```

## What's Next

The dashboard is set up with a placeholder for projects. Future additions:

- Add / edit / delete projects
- Project status tracking (in progress, deployed, archived)
- Public profile pages
- Live demo links and screenshots
