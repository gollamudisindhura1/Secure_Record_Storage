# Lab 2: Secure Record Storage

A secure, authenticated RESTful API for managing user-owned notes.  
This lab takes a pre-existing notes API and adds authorization logic so users can only view, update, or delete notes they personally created.

## Overview

A notes application allows logged-in users to create notes, but originally had a security flaw: any authenticated user could access/edit/delete any note.  
Your task was to fix this by enforcing ownership — users can only manage their own notes.

## Learning Objectives
- Associate documents (notes) with their owner (user) using Mongoose references
- Use authentication middleware (`req.user`) to enforce ownership checks
- Implement secure CRUD with authorization:
  - Only owners can read/update/delete their notes
  - Return 403 Forbidden for unauthorized actions
- Prevent data leaks and unauthorized access

## Tech Stack
- Node.js + Express
- Mongoose (MongoDB ODM)
- JSON Web Tokens (JWT) for authentication
- bcrypt for password hashing
- dotenv for environment variables

## Acceptance Criteria Met
- Note model has required user field (ObjectId ref to User)
- POST /api/notes assigns logged-in user's ID
- GET /api/notes filters by owner only
- PUT & DELETE check ownership → 403 for non-owners
- API rejects unauthorized access

## How to Test
1. Register a user - get token
POST http://localhost:3001/api/users/register
{
  "username": "testuser_2026",
  "email": "test2026@example.com",
  "password": "testpass123"
}
2. Login - get fresh token
POST http://localhost:3001/api/users/login
3. Create note (use Bearer token in headers)
POST http://localhost:3001/api/notes
{
  "title": "Secure Test Note",
  "content": "This note belongs only to me"
}
4. Get notes - should only show your notes
GET http://localhost:3001/api/notes
5. Ownership test:
Register/login second user
Try GET/PUT/DELETE first user's note ID - expect 403 Forbidden