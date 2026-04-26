# Task Manager Backend

A RESTful API for managing tasks built with Node.js, Express, and Prisma ORM.

## Features

- Create tasks with title and description
- PostgreSQL database integration
- Input validation using Joi
- CORS support for cross-origin requests

## Technology Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **ORM**: Prisma
- **Database**: PostgreSQL
- **Validation**: Joi
- **Development**: Nodemon

## Prerequisites

- Node.js (version 14 or higher)
- PostgreSQL database
- npm or yarn package manager

## Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   cd task-manager/backend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Set up environment variables:
   Create a `.env` file in the backend directory with the following:
   ```
   DATABASE_URL="postgresql://username:password@localhost:5432/taskmanager"
   ```
   Replace with your actual PostgreSQL connection details.

4. Set up the database:
   ```
   npx prisma migrate dev --name init
   npx prisma generate
   ```

## Usage

1. Start the development server:
   ```
   npm run dev
   ```
   The server will run on `http://localhost:3000` (or the port specified in your configuration).

2. API Endpoints:

   - **POST /tasks**: Create a new task
     - Request body:
       ```json
       {
         "title": "Task Title",
         "description": "Task Description (optional)"
       }
     ```
     - Response:
       ```json
       {
         "success": true,
         "message": "Task created",
         "createdTask": {
           "id": 1,
           "title": "Task Title",
           "description": "Task Description",
           "completed": false,
           "createdAt": "2023-01-01T00:00:00.000Z",
           "updatedAt": "2023-01-01T00:00:00.000Z"
         }
       }
     ```

## Project Structure

```
backend/
├── config/
│   └── db.js              # Database configuration
├── controllers/
│   └── taskController.js  # Task-related business logic
├── generated/
│   └── prisma/            # Generated Prisma client
├── prisma/
│   └── schema.prisma      # Database schema
├── routes/                # API routes (to be implemented)
├── server.js              # Application entry point
├── package.json           # Dependencies and scripts
└── .env                   # Environment variables (not committed)
```

## Development

- Run tests: `npm test`
- Lint code: (Add linting script if needed)
- Format code: (Add formatting script if needed)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests
5. Submit a pull request

## License

This project is licensed under the ISC License.