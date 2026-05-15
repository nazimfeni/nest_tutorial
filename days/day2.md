# Day 2 — Understanding Core Architecture in NestJS

Today you’ll learn the **heart of NestJS architecture**.

NestJS is built using:

- Modules
- Controllers
- Providers (Services)
- Dependency Injection (DI)

This architecture makes applications:

- Scalable
- Clean
- Easy to maintain
- Enterprise-ready

---

# 1. NestJS Architecture Overview

```text
Client Request
      ↓
Controller
      ↓
Service (Provider)
      ↓
Database / Business Logic
      ↓
Controller
      ↓
Response
```

Example:

```text
Browser/Postman
   ↓
StudentController
   ↓
StudentService
   ↓
Data Returned
```

---

# 2. What is a Module?

A Module organizes related files together.

Example:

```text
Student Module
├── student.controller.ts
├── student.service.ts
├── student.module.ts
```

Every feature in NestJS usually has its own module.

Examples:

- UserModule
- AuthModule
- StudentModule
- ChatModule

---

# 3. What is a Controller?

Controller handles:

- Incoming requests
- Routes
- Sending responses

Example:

```ts
@Get()
findAll() {
  return 'All students';
}
```

If user visits:

```text
GET /students
```

Controller responds.

---

# 4. What is a Provider (Service)?

Provider contains:

- Business logic
- Database queries
- Reusable functions

Example:

```ts
getStudents() {
  return ['Nazim', 'Rahim'];
}
```

Controllers should stay clean.

Business logic belongs in Services.

---

# 5. Dependency Injection (DI)

One of the MOST important concepts.

Instead of manually creating objects:

❌ Bad:

```ts
const service = new StudentService();
```

NestJS automatically injects dependencies.

✅ Good:

```ts
constructor(private studentService: StudentService) {}
```

This is called:

# Dependency Injection

Benefits:

- Clean code
- Easy testing
- Loose coupling
- Scalable architecture

---

# 6. Request Lifecycle

When request comes:

```text
Request
  ↓
Middleware
  ↓
Guards
  ↓
Interceptors
  ↓
Pipes
  ↓
Controller
  ↓
Service
  ↓
Response
```

For now remember:

```text
Request → Controller → Service → Response
```

Advanced topics later.

---

# 7. Create Student Module (Practice)

---

# Step 1 — Create Project

```bash
nest new school-app
```

Go inside:

```bash
cd school-app
```

Run server:

```bash
npm run start:dev
```

---

# Step 2 — Generate Student Module

```bash
nest g module student
```

Shortcut:

```bash
nest g mo student
```

Generated:

```text
src/student/student.module.ts
```

---

# Step 3 — Generate Controller

```bash
nest g controller student
```

Shortcut:

```bash
nest g co student
```

Generated:

```text
student.controller.ts
```

---

# Step 4 — Generate Service

```bash
nest g service student
```

Shortcut:

```bash
nest g s student
```

Generated:

```text
student.service.ts
```

---

# 8. Understand File Structure

```text
src/
├── student/
│   ├── student.module.ts
│   ├── student.controller.ts
│   ├── student.service.ts
```

---

# 9. Write Student Service

## student.service.ts

```ts
import { Injectable } from '@nestjs/common';

@Injectable()
export class StudentService {
  getStudents() {
    return [
      {
        id: 1,
        name: 'Nazim',
      },
      {
        id: 2,
        name: 'Rahim',
      },
    ];
  }
}
```

---

# 10. Write Student Controller

## student.controller.ts

```ts
import { Controller, Get } from '@nestjs/common';
import { StudentService } from './student.service';

@Controller('students')
export class StudentController {
  constructor(private studentService: StudentService) {}

  @Get()
  findAll() {
    return this.studentService.getStudents();
  }
}
```

---

# 11. Module Setup

Usually auto-configured.

## student.module.ts

```ts
import { Module } from '@nestjs/common';
import { StudentController } from './student.controller';
import { StudentService } from './student.service';

@Module({
  controllers: [StudentController],
  providers: [StudentService],
})
export class StudentModule {}
```

---

# 12. How Everything Connects

```text
GET /students
      ↓
StudentController
      ↓
StudentService
      ↓
Returns data
```

---

# 13. Test API

Open browser:

```text
http://localhost:3000/students
```

OR use:

- Postman
- Thunder Client

Response:

```json
[
  {
    "id": 1,
    "name": "Nazim"
  },
  {
    "id": 2,
    "name": "Rahim"
  }
]
```

---

# 14. Important Concepts Summary

| Concept           | Purpose             |
| ----------------- | ------------------- |
| Module            | Organize feature    |
| Controller        | Handle request      |
| Service/Provider  | Business logic      |
| DI                | Inject dependencies |
| Request Lifecycle | Flow of request     |

---

# 15. Real-Life Example

WhatsApp-like app:

| Module             | Responsibility     |
| ------------------ | ------------------ |
| AuthModule         | Login/Register     |
| UserModule         | User management    |
| ChatModule         | Messages           |
| CallModule         | Audio/Video call   |
| NotificationModule | Push notifications |

This is why NestJS is great for enterprise apps.

---

# Homework

## Task 1

Create:

```text
TeacherModule
```

---

## Task 2

Add route:

```text
GET /teachers
```

Return:

```json
[
  {
    "id": 1,
    "name": "Mr Karim"
  }
]
```
