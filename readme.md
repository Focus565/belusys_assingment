# School Management System

A simple school management application for managing students and classrooms.

nodejs version 24.19.0

## Getting Started

### 1. Clone the repository

```bash
git clone <repository-url>
cd <project-folder>
```

### 2. Backend Setup

```bash
cd backend
yarn install
```

Create a `.env` file in the backend directory and configure your database connection:

```env
DB_HOST=db_host
DB_PORT=3306
DB_USERNAME=db_username
DB_PASSWORD=db_password
DB_DATABASE=db_database
```

Start the backend:

```bash
yarn start
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
yarn install
yarn dev
```

Open http://localhost:5173/

## Implemented Features

- Student management
- Classroom management
- Assigning students to classrooms
- Removing students from classrooms
- GraphQL API integration

## MissingFeatures
- Academic year management and historical classroom enrollment.
- Additional validation and error handling
-


