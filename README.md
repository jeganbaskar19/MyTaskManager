# Full Stack Task Management Application

A complete task management application built with Spring Boot backend and React frontend.

## Tech Stack

### Backend
- **Spring Boot 3.2.0** - Java framework
- **MySQL** - Database
- **Spring Data JPA** - ORM
- **Maven** - Build tool

### Frontend
- **React 18** - Frontend framework
- **Axios** - HTTP client
- **Recharts** - Charts library
- **CSS3** - Styling

## Features

### Authentication
- User registration with email/password
- User login
- Session management with localStorage

### Task Management
- Create, read, update, delete tasks
- Mark tasks as completed/incomplete
- Automatic timestamp tracking
- Task filtering (all, completed, incomplete)

### Analytics
- Daily, weekly, and monthly completion statistics
- Interactive bar charts
- Visual progress tracking

### UI/UX
- Responsive design
- Modern, clean interface
- Modal-based forms
- Loading states and error handling

## Setup Instructions

### Backend Setup

1. **Prerequisites**
   - Java 17 or higher
   - MySQL 8.0 or higher
   - Maven 3.6 or higher

2. **Database Setup**
   ```sql
   CREATE DATABASE taskmanager;
   ```

3. **Configuration**
   - Update `backend/src/main/resources/application.properties`
   - Set your MySQL username/password
   ```properties
   spring.datasource.username=your_username
   spring.datasource.password=your_password
   ```

4. **Run Backend**
   ```bash
   cd backend
   mvn spring-boot:run
   ```
   Backend will run on `http://localhost:8080`

### Frontend Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```
   Frontend will run on `http://localhost:5173`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login

### Tasks
- `GET /api/tasks/user/{userId}` - Get user's tasks
- `POST /api/tasks` - Create new task
- `PUT /api/tasks/{taskId}` - Update task
- `DELETE /api/tasks/{taskId}` - Delete task
- `GET /api/tasks/stats/{userId}` - Get task statistics

## Project Structure

```
├── backend/
│   ├── src/main/java/com/taskmanager/
│   │   ├── controller/          # REST controllers
│   │   ├── dto/                 # Data transfer objects
│   │   ├── entity/              # JPA entities
│   │   ├── repository/          # Data repositories
│   │   └── service/             # Business logic
│   └── src/main/resources/
│       └── application.properties
├── src/
│   ├── components/              # React components
│   ├── pages/                   # Page components
│   ├── services/                # API services
│   └── App.jsx                  # Main app component
└── package.json
```

## Usage

1. **Registration**: Create a new account with email and password
2. **Login**: Sign in with your credentials
3. **Dashboard**: View your tasks and statistics
4. **Add Tasks**: Click "Add New Task" to create tasks
5. **Manage Tasks**: Edit, complete, or delete tasks
6. **View Reports**: Toggle reports to see completion statistics

## Development Notes

- No authentication tokens required - uses simple user ID validation
- Automatic database table creation via JPA
- CORS enabled for frontend-backend communication
- Responsive design works on mobile and desktop
- Error handling and loading states included

## Security Considerations

This is a development/demo application. For production use, consider:
- Password hashing (bcrypt)
- JWT authentication
- Input validation and sanitization
- Rate limiting
- HTTPS enforcement