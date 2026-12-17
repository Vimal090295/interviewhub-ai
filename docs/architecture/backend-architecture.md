
# InterviewHub AI – Backend Architecture

## Architecture Style
Modular Monolith

## Technology
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- Zod
- JWT
- bcrypt

## Application Layers

1. Routes – API endpoint definitions
2. Middleware – Authentication, authorization and validation
3. Controllers – HTTP request and response handling
4. Services – Business logic
5. Repositories – Database operations
6. Models – MongoDB document schemas

## Business Modules

- Auth
- Users
- Applications
- Resumes
- Interviews
- AI

## Architectural Principles

- Separation of concerns
- Single responsibility
- Reusable middleware
- Centralized error handling
- Backend owns authorization
- AI cannot bypass business rules
- Modules should have clear responsibilities

## Request Flow

Client
  -> Routes
  -> Middleware
  -> Controller
  -> Service
  -> Repository
  -> Model
  -> MongoDB Atlas
