# Feedback API

A simple RESTful API built with **Express** and **TypeScript** that allows users to submit, retrieve, and delete feedback messages

---

## Features

- ✅ Add new feedback via `POST /feedback`
- ✅ Retrieve all feedback via `GET /feedback`
- ✅ Delete feedback by ID via `DELETE /feedback/:id`
- ✅ Input validation for feedback messages
- ✅ Unique IDs for each feedback (UUID)
- ✅ Written in TypeScript with strict typing

---

## Getting Started

### Prerequisites

- Node.js v14 or higher
- npm

### Installation

Clone the repo and install dependencies:

```bash
git clone https://github.com/yourusername/feedback-api.git
cd feedback-api
npm install
```

## Running the Development Server

```bash
npm run dev
```

Server will be running at: `http://localhost:3000`

---

# API Endpoints
## Get all feedback
```bash
GET /feedback
```

## Response example:
```json
[
  {
    "id": "uuid",
    "message": "Great app!",
    "date": "2024-08-07T15:00:00.000Z"
  }
]
```

---

## Add new feedback
```bash
POST /feedback
Content-Type: application/json

{
  "message": "Your feedback message here"
}
```

## Success response:
- Status: 201 Created
- Returns the created feedback object

---

## Delete feedback by ID
```bash
DELETE /feedback/:id
```

## Success response:
- Status: `204 No Content`

---

# Project Structure
```bash
feedback-api/
├── src/
│   ├── index.ts           # App entry point
│   ├── routes/
│   │   └── feedback.ts    # Feedback API routes
│   └── types/
│       └── Feedback.ts    # Feedback TypeScript interface
├── package.json
├── tsconfig.json
└── README.md
```

---

# Technologies Used
- Node.js
- Express
- TypeScript
- UUID