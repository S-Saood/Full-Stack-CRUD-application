project 2 - Task Manager

Functional requirements :
Create a task
Get all tasks
Get a single task
Update a task
Delete a task
Mark a task as completed
Filter tasks by status
Search tasks by title


Schema :
title, description, status: enum ["pending", "in-progress", "completed"]


API endpoints :

POST -> /api/tasks
GET -> /api/tasks
GET -> /api/tasks/:taskId
PUT -> /api/tasks/:tasksId
DELETE -> /api/tasks/:taskId
PATCH -> /api/tasks/:taskId/status


Additional one :
Filter tasks by status
search tasks by title
sort tasks




5. Frontend requirements

Task creation form
All tasks list
Pending tasks
Completed tasks
Search bay
Status filter
Delete button
Edit task button
Mark as completed button