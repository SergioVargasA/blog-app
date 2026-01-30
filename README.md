# Blog App - Full Stack Blog Platform
A full-stack blog application with a modern React frontend and Express.js backend, powered by PostgreSQL.


## Features
- Create, read, update, and delete blog posts
- Modern, responsive UI
- RESTful API architecture
- PostgreSQL database with automatic schema setup

## Tech Stack
**Frontend:** React, Vite, Axios
**Backend:** Node.js, Express.js
**Database:** PostgreSQL

## Quick Start

### Prerequisites
- Node.js 16+
- PostgreSQL 12+

### Backend Setup
```bash
cd server
npm install

# Create .env file
cp .env.example .env
# Edit .env with your PostgreSQL credentials

npm start
```
Backend runs on http://localhost:4000

### Frontend Setup
```bash
cd client
npm install
npm run dev
```
Frontend runs on http://localhost:3000

## Project Structure
```
blog-app/
├── server/
│   ├── index.js            # Express API server
│   ├── db.js               # Database configuration
│   ├── .env.example        # Environment template
│   └── package.json        # Node dependencies
├── client/
│   ├── src/
│   │   ├── App.jsx         # Main component
│   │   ├── App.css         # Styles
│   │   └── components/     # React components
│   ├── package.json        # Node dependencies
│   └── vite.config.js      # Vite config
└── README.md
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/posts` | Get all posts |
| GET | `/posts/:id` | Get a specific post |
| POST | `/posts` | Create a new post |
| PATCH | `/posts/:id` | Update a post |
| DELETE | `/posts/:id` | Delete a post |

## Environment Variables

Create `server/.env`:
```
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=your_password_here
DB_NAME=blog_db
```

> Never commit your `.env` file to GitHub!

## Deployment
- **Backend:** Deploy to Render/Heroku/Railway (set database credentials in environment variables)
- **Frontend:** Deploy to Vercel/Netlify (build command: `npm run build`, output: `dist`)

## Troubleshooting
- **Port in use:** Change port in `server/index.js` or `client/vite.config.js`
- **Database connection errors:** Verify PostgreSQL is running and credentials in `.env` are correct
- **Module errors:** Reinstall dependencies with `npm install`

## Author
Sergio Vargas Aguilar - George Mason University
