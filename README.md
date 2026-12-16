# Movie Watchlist and Review Management

A personal web application for organizing movies, recording ratings and reviews, and exploring viewing history. Movie information is entered manually and stored in a local JSON file.

> **Project status.** In development. The backend server setup is complete. The movie features and the frontend are not built yet.

## Table of contents

- [Movie Watchlist and Review Management](#movie-watchlist-and-review-management)
  - [Table of contents](#table-of-contents)
  - [Features](#features)
  - [Tech stack](#tech-stack)
  - [Architecture](#architecture)
  - [Project structure](#project-structure)
  - [Getting started](#getting-started)
    - [Requirements](#requirements)
    - [Installation](#installation)
    - [Run the backend](#run-the-backend)
    - [Configuration](#configuration)
  - [API reference](#api-reference)
    - [Error responses](#error-responses)
  - [Data model](#data-model)
  - [Application pages](#application-pages)
  - [Design guidelines](#design-guidelines)
  - [Acceptance criteria](#acceptance-criteria)
  - [Testing](#testing)
  - [Out of scope](#out-of-scope)
  - [Progress](#progress)

## Features

These are the planned features.

| Module | Functionality |
|---|---|
| Movie management | Create, view, edit and delete movie records |
| Watchlist | Organize planned, watching and watched movies |
| Ratings and reviews | Rate from 1 to 10 and write or edit a review |
| Favorites | Mark and unmark favorite movies |
| Watch history | Record the date a movie was completed |
| Search and filters | Search by title. Filter by genre, year, status or rating |
| Dashboard | Collection size, watched count and average rating |
| Statistics | Genre distribution, viewing activity and total watch time |

## Tech stack

| Layer | Technology |
|---|---|
| Frontend | React with Vite, Tailwind CSS, React Router |
| Backend | Node.js, Express |
| Communication | REST API, JSON, Axios or Fetch |
| Storage | Local JSON file managed by the backend |
| Visualization | Recharts, Lucide React |
| Tools | VS Code, Git, GitHub, Postman |

## Architecture

```
Browser  →  React frontend  →  Express backend  →  JSON file
            Pages, forms       Validation, CRUD    Movie records
            and charts         and statistics
```

The frontend sends HTTP requests to the backend. Express validates the input, works with the file and returns JSON responses. File writes will be serialized and saved atomically to reduce the risk of file corruption.

## Project structure

This is the current structure.

```
movie-watchlist/
├── .gitignore
├── README.md
└── backend/
    ├── package.json
    ├── package-lock.json
    └── src/
        ├── config/
        │   └── env.js              Application settings
        ├── middleware/
        │   └── errorHandlers.js    Unknown routes and errors
        ├── app.js                  Builds the Express app
        └── server.js               Starts the server
```

## Getting started

### Requirements

- Node.js 18.11 or newer
- npm
- Git

### Installation

```bash
git clone https://github.com/<your-username>/movie-watchlist.git
cd movie-watchlist/backend
npm install
```

### Run the backend

| Command | Purpose |
|---|---|
| `npm run dev` | Start the server and restart it when a file changes |
| `npm start` | Start the server normally |

The server runs on `http://localhost:3000`.

### Configuration

| Variable | Default | Description |
|---|---|---|
| `PORT` | `3000` | Port the server listens on |

To use a different port, run one of these.

```bash
# macOS, Linux or Git Bash
PORT=4000 npm run dev
```

```powershell
# Windows PowerShell
$env:PORT=4000; npm run dev
```

## API reference

These routes are planned and not yet available.

| Method | Route | Purpose |
|---|---|---|
| GET | `/api/movies` | List movies with optional search and filters |
| GET | `/api/movies/:id` | Retrieve one movie |
| POST | `/api/movies` | Create a movie |
| PUT | `/api/movies/:id` | Update details, status, rating or favorite |
| DELETE | `/api/movies/:id` | Remove a movie |
| GET | `/api/statistics` | Return viewing statistics |

### Error responses

Error handling is already in place. Every error returns JSON in this shape.

```json
{
  "message": "Route not found: GET /abc"
}
```

| Status | Meaning |
|---|---|
| 400 | The request body is not valid JSON |
| 404 | The route does not exist |
| 500 | Something went wrong on the server |

## Data model

| Field | Description |
|---|---|
| `id` | Unique identifier |
| `title` | Movie title (required) |
| `releaseYear` | Release year |
| `genre` | Movie category |
| `duration` | Runtime in minutes (optional) |
| `director` | Director name (optional) |
| `posterUrl` | Poster image address (optional) |
| `description` | Movie summary (optional) |
| `status` | `PLANNED`, `WATCHING` or `WATCHED` |
| `rating` | Personal rating from 1 to 10 (optional) |
| `review` | Personal review (optional) |
| `isFavorite` | `true` or `false` |
| `addedDate` | Date the record was created |
| `watchedDate` | Date the movie was completed, may be empty |

## Application pages

| Page | Purpose |
|---|---|
| Dashboard | Summary cards and recently added movies |
| All movies | Searchable and filterable collection |
| Watchlist | Planned and currently watching movies |
| Watched and Favorites | Completed and favorite movies in separate views |
| Movie details | Movie information, rating and review |
| Add or Edit movie | Reusable form or modal |
| Statistics | Charts and viewing insights |

## Design guidelines

A cinematic dark theme with Inter or a similar sans serif font.

| Role | Color |
|---|---|
| Primary | `#E50914` |
| Background | `#101827` |
| Surface | `#243044` |
| Text | `#F9FAFB` |
| Rating | `#FACC15` |

The interface will use a responsive poster grid, consistent card spacing, clear status indicators, accessible form controls, empty states, loading feedback and clear error messages.

## Acceptance criteria

- [ ] Movie records remain after restarting the backend
- [ ] Invalid ratings, missing titles and invalid statuses are rejected
- [ ] Search, filters, watch status and statistics match the stored records
- [ ] The interface works on desktop and mobile screens
- [ ] API failures and missing records show clear error messages

## Testing

Functional and API test results will be added as the features are built.

## Out of scope

This is a single user application. It does not include a database, authentication, streaming, payments or an external movie API.

## Progress

- [x] Backend server setup and error handling
- [ ] JSON file storage
- [ ] REST API and validation
- [ ] Statistics
- [ ] React frontend
- [ ] Charts
- [ ] Testing and test results