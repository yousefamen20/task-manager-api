# Task Manager API

A RESTful Task Management API built with Node.js, Express.js, and MongoDB. The API provides CRUD operations for managing tasks, input validation, and automated testing.

## Features

- Create, retrieve, update, and delete tasks.
- RESTful API design.
- MongoDB integration using Mongoose.
- Input validation and error handling.
- Health check endpoint.
- Automated API testing using Jest and Supertest.
- Isolated test database using MongoDB Memory Server.

## Tech Stack

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | Backend framework |
| MongoDB | NoSQL database |
| Mongoose | MongoDB object modeling |
| Jest | Testing framework |
| Supertest | HTTP API testing |
| MongoDB Memory Server | Isolated testing database |

## Project Structure

```text
task-manager-api/
│
├── src/
│   ├── server.js
│   └── ...
│
├── tests/
│   ├── globalSetup.js
│   ├── globalTeardown.js
│   └── tasks.test.js
│
├── .github/
│   └── workflows/
│       └── ci.yml
│
├── package.json
├── package-lock.json
└── README.md
```

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/yousefamen20/task-manager-api.git
```

### 2. Navigate to the project directory

```bash
cd task-manager-api
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the root directory and add your MongoDB connection settings.

Make sure the variable names match those used in your application configuration.

### 5. Run the application

```bash
npm start
```

## API Endpoints

Base URL: `http://localhost:3000`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check API health |
| GET | `/api/tasks` | Get all tasks |
| GET | `/api/tasks/:id` | Get a task by ID |
| POST | `/api/tasks` | Create a new task |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

## Task Data Structure

A task contains the following fields:

```json
{
  "title": "Learn Node.js",
  "description": "Practice Express and MongoDB",
  "completed": false
}
```

## Testing

The project uses Jest and Supertest for automated API testing.

Run the test suite:

```bash
npm test
```

The test suite covers:

- CRUD operations.
- Input validation.
- Invalid task IDs.
- Error handling.
- API health endpoint.

Tests use MongoDB Memory Server to provide an isolated database environment.

## Continuous Integration

GitHub Actions is used to automate the testing process.

The CI workflow is configured to run on:

- Push events to the `main` branch.
- Pull requests targeting the `main` branch.

The workflow installs dependencies and runs the automated test suite.

## Author

**Yousef Amen**

- GitHub: [@yousefamen20](https://github.com/yousefamen20)

---

Built as a backend development project to practice REST API development, database integration, automated testing, and CI/CD workflows.