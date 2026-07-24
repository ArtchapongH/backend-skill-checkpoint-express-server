# Backend Express Server for Quara

Minimal Express API for managing questions and answers in Quara like webpage backed by PostgreSQL.

## Overview

This project provides REST endpoints for:

- listing questions
- fetching a question by ID
- creating, updating, and deleting questions
- listing, creating, and deleting answers for a specific question
- voting for a specific question or answer

## Tech Stack

- Node.js
- Express
- PostgreSQL
- nodemon

## Project Structure

```text
app.mjs
package.json
apps/
	answerRouter.js
	questionRouter.js
middleware/
	createQuestionValidation.js
	searchQuestionValidation.js
	updateQuestionValidation.js
utils/
	db.mjs
```

## Requirements

- Node.js installed
- PostgreSQL installed and running
- Database and tables created

## Setup

1. Clone the repository.
2. Install dependencies:

```bash
npm install express nodemon
```

3. Configure your database connection in `utils/db.mjs`.
4. Start the server:

```bash
npm run start
```

## Scripts

- `npm run start` - starts the server with nodemon

## Base URL

```text
http://localhost:4002
```

## API Endpoints

### Questions

- `GET /questions` - get all questions
- `GET /questions?title=&category=` - search questions
- `GET /questions/:questionId` - get a question by ID
- `POST /questions` - create a question
- `PUT /questions/:questionId` - update a question
- `DELETE /questions/:questionId` - delete a question

### Answers

- `GET /questions/:questionId/answers` - get all answers for a question
- `POST /questions/:questionId/answers` - create an answer for a question
- `DELETE /questions/:questionId/answers` - delete all answers for a question

### Votes
- `POST /questions/:questionId/vote` - vote on a question
- `/answers/:answerId/vote` - vote on an answer

## Example Requests

### Create a Question

```bash
curl -X POST http://localhost:4002/questions \
	-H "Content-Type: application/json" \
	-d '{
		"title": "Sample question",
		"description": "Describe your question here",
		"category": "general"
	}'
```

### Get Answers for a Question

```bash
curl http://localhost:4002/questions/55/answers
```

### Delete Answers for a Question

```bash
curl -X DELETE http://localhost:4002/questions/55/answers
```

### Vote for a Question

```bash
curl -X POST http://localhost:4002/questions/1/vote
```


## Environment Variables

Add your database configuration here if needed:

```env
DB_HOST=
DB_PORT=
DB_USER=
DB_PASSWORD=
DB_NAME=
```

## Notes

- Update this README with your actual database setup.
- Add schema details for the all tables.
- Document validation rules if they change.

## TODO

- [ ] Add database schema documentation
- [ ] Add API response examples
- [ ] Add deployment instructions
- [ ] Add testing instructions
