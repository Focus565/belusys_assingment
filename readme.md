# School Management System

A simple school management application for managing students and classrooms.

nodejs version 24.19.0

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/Focus565/belusys_assingment.git
cd belusys_assingment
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

## Missing Features
- Academic year management and historical classroom enrollment.
- Additional validation and error handling
- Teacher assignment can be left unchanged when editing a classroom, but there is no explicit option to clear the assigned teacher.
- Student name prefixes are not validated against gender.
- Student grade level can be changed without checking existing classroom enrollment.
- Classroom room numbers are not validated against a specific format.
- Duplicate student enrollment in the same classroom is not prevented.

