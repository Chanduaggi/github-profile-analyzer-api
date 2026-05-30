# GitHub Profile Analyzer API

## Tech Stack
- Node.js
- Express.js
- MySQL
- GitHub Public API

## Features
- Fetch GitHub public profile using username
- Store profile insights in MySQL
- API to get all analyzed profiles
- API to get single profile data

## Setup

### 1. Install dependencies
```bash
npm install
```

### 2. Create MySQL database
Run:
```sql
sql/schema.sql
```

### 3. Configure environment
Copy `.env.example` to `.env`

### 4. Start server
```bash
npm run dev
```

## API Endpoints

### Analyze GitHub Profile
GET
```bash
/api/github/analyze/:username
```

Example:
```bash
/api/github/analyze/octocat
```

### Get All Profiles
GET
```bash
/api/github/profiles
```

### Get Single Profile
GET
```bash
/api/github/profiles/:id
```

## Deployment
You can deploy using Render, Railway or VPS.

## Submission Includes
- Source code
- README
- Database schema
