# 🏢 Employee Management System — Complete Setup Guide

## Tech Stack
- **Backend**: Java 8, Spring Boot 2.7, Hibernate/JPA, MySQL
- **Frontend**: Angular 15, Bootstrap 5
- **API Docs**: Swagger UI
- **Build**: Maven

---

## 📦 Prerequisites — Install These First

| Tool | Download | Purpose |
|------|----------|---------|
| Java 8 JDK | https://adoptium.net | Run Spring Boot |
| Maven 3.8+ | https://maven.apache.org | Build Java project |
| MySQL 8.0 | https://dev.mysql.com/downloads/ | Database |
| Node.js 16+ | https://nodejs.org | Run Angular |
| Angular CLI | `npm install -g @angular/cli` | Angular commands |

---

## 🗄️ Step 1 — Create MySQL Database

Open MySQL Workbench or terminal:

```sql
-- Connect to MySQL first:
-- mysql -u root -p

-- Create the database
CREATE DATABASE empdb;

-- Verify it was created
SHOW DATABASES;
```

That's it! JPA will create the `employees` table automatically.

---

## ⚙️ Step 2 — Configure Database Password

Open `backend/src/main/resources/application.properties`:

```properties
# Change these to match YOUR MySQL credentials
spring.datasource.username=root
spring.datasource.password=root      ← put your actual password here
```

---

## 🚀 Step 3 — Run the Backend

```bash
cd backend

# Download dependencies and start
./mvnw spring-boot:run        # Mac/Linux
mvnw.cmd spring-boot:run      # Windows
```

You should see:
```
✅ Employee Management System started!
📋 Swagger UI → http://localhost:8080/swagger-ui.html
🔗 API Base   → http://localhost:8080/api/employees
```

### Verify backend is working:
Open browser → `http://localhost:8080/api/employees`
Should return: `{ "content": [], "totalElements": 0 ... }`

### View API Documentation:
Open browser → `http://localhost:8080/swagger-ui.html`

---

## 🌐 Step 4 — Run the Frontend

```bash
cd frontend

# Install all npm packages (first time only)
npm install

# Start Angular dev server
ng serve
```

Open browser → `http://localhost:4200`

---

## 📋 API Endpoints Reference

| Method | URL | Description |
|--------|-----|-------------|
| GET | `/api/employees` | Get all (paginated) |
| GET | `/api/employees?search=john` | Search employees |
| GET | `/api/employees?page=0&size=5` | Paginated list |
| GET | `/api/employees/{id}` | Get one by ID |
| POST | `/api/employees` | Create new employee |
| PUT | `/api/employees/{id}` | Update employee |
| DELETE | `/api/employees/{id}` | Delete employee |
| GET | `/api/employees/stats` | Dashboard stats |

---

## 📂 Project Structure Explained

```
ems/
├── backend/
│   └── src/main/java/com/ems/
│       ├── EmployeeManagementApplication.java   ← Main class (start here)
│       ├── model/
│       │   └── Employee.java                   ← DB table definition
│       ├── repository/
│       │   └── EmployeeRepository.java          ← DB queries
│       ├── service/
│       │   └── EmployeeService.java             ← Business logic
│       ├── controller/
│       │   └── EmployeeController.java          ← REST API endpoints
│       ├── exception/
│       │   ├── ResourceNotFoundException.java   ← 404 error
│       │   ├── DuplicateEmailException.java      ← 409 error
│       │   └── GlobalExceptionHandler.java      ← Catches all errors
│       └── config/
│           ├── SwaggerConfig.java               ← API documentation
│           └── CorsConfig.java                  ← Allows Angular requests
│
└── frontend/
    └── src/app/
        ├── app.module.ts                        ← Registers everything
        ├── app-routing.module.ts                ← URL → Component map
        ├── models/employee.model.ts             ← TypeScript interfaces
        ├── services/employee.service.ts         ← All API calls
        └── components/
            ├── navbar/                          ← Top navigation
            ├── employee-list/                   ← Table + search + pagination
            └── employee-form/                   ← Add & Edit form
```

---

## 🧪 Test with Postman

### Create employee:
```
POST http://localhost:8080/api/employees
Content-Type: application/json

{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john.doe@company.com",
  "phone": "9876543210",
  "department": "Engineering",
  "position": "Software Engineer",
  "salary": 75000,
  "status": "ACTIVE",
  "city": "Pune",
  "country": "India"
}
```

### Search employees:
```
GET http://localhost:8080/api/employees?search=john&page=0&size=5
```

---

## ❗ Common Errors & Fixes

| Error | Fix |
|-------|-----|
| `Access denied for user 'root'` | Update password in application.properties |
| `Unknown database 'empdb'` | Run `CREATE DATABASE empdb;` in MySQL |
| `Port 8080 already in use` | Kill process: `lsof -i :8080` then kill |
| `CORS error in browser` | Check CorsConfig.java allows localhost:4200 |
| `ng: command not found` | Run `npm install -g @angular/cli` |
| `Cannot GET /api/employees` | Start Spring Boot first |

---

## 📸 Features Checklist
- [x] View all employees with pagination
- [x] Search by name, email, department, position
- [x] Sort by any column
- [x] Add new employee with form validation
- [x] Edit existing employee
- [x] Delete with confirmation
- [x] Dashboard stats (total, active, by dept)
- [x] Swagger API documentation
- [x] Error handling (404, 409, 500)
- [x] Responsive Bootstrap UI
