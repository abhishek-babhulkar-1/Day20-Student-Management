
# Student Management System

A full-stack Student Management Application developed using React,
Django REST Framework, and PostgreSQL.

## Project Objective

To understand frontend development, backend development,
database connectivity, REST APIs, and CRUD operations.

## Technologies Used

- React.js
- JavaScript
- HTML
- CSS
- Python
- Django
- Django REST Framework
- PostgreSQL
- Axios
- Git and GitHub

## Features

- Add new students
- View all student records
- Update student information
- Delete student records
- Search students
- Dashboard statistics
- PostgreSQL database integration
- Responsive user interface

## Project Structure

Day20_Student_Management/
- backend/
- frontend/
- README.md

## Backend Setup

1. Navigate to backend:

   cd backend

2. Create virtual environment:

   python -m venv venv

3. Activate environment:

   venv\Scripts\activate

4. Install packages:

   pip install -r requirements.txt

5. Configure PostgreSQL credentials in settings.py.

6. Run migrations:

   python manage.py makemigrations
   python manage.py migrate

7. Start server:

   python manage.py runserver

## Frontend Setup

1. Navigate to frontend:

   cd frontend

2. Install packages:

   npm install

3. Start React:

   npm run dev

## API Endpoints

| Method | Endpoint | Operation |
|--------|----------|-----------|
| GET | /api/students/ | View students |
| POST | /api/students/ | Add student |
| GET | /api/students/1/ | View one student |
| PUT | /api/students/1/ | Update student |
| DELETE | /api/students/1/ | Delete student |

## Database

PostgreSQL

Database Name: student_management

Table Name: students_student

## Learning Outcomes

- React frontend development
- Django REST Framework
- PostgreSQL connectivity
- REST API integration
- CRUD operations
- GitHub documentation
