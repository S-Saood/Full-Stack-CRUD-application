# Task Manager

A full-stack Task Management application designed to help users organize, prioritize, and track their daily tasks efficiently.

## Preview

![Task Manager Preview](./assets/task-manager-preview.webp)

## Features

- Create new tasks with title and description
- View all tasks in one place
- Filter tasks by Pending and Completed status
- Search tasks by title
- Mark tasks as completed
- Edit existing tasks
- Delete tasks
- Track total tasks

## Tech Stack

**Frontend**
- React.js
- JavaScript
- CSS

**Backend**
- Node.js
- Express.js

**Database**
- MongoDB

## Project Structure

```text
task-manager/
├── frontend/
├── backend/
├── assets/
├── README.md
└── .gitignore
```

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/S-Saood/task-manager.git
cd task-manager
```

### 2. Install dependencies

Install frontend and backend dependencies separately:

```bash
cd frontend
npm install
```

```bash
cd ../backend
npm install
```

### 3. Configure environment variables

Create a `.env` file in the backend directory and add your required configuration:

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Adjust these variables according to your actual backend configuration.

### 4. Run the application

Start the backend and frontend in separate terminals using their respective development scripts.

## Author

**Syed Saood Mian**

- GitHub: [@S-Saood](https://github.com/S-Saood)
- LinkedIn: [Connect with me](https://linkedin.com/in/saoodmian/)

---

If you find this project useful, feel free to explore the repository!