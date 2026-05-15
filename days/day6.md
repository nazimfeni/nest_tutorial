# Day 6 — Modules System in NestJS

আজ আমরা শিখবো কীভাবে NestJS application কে clean, scalable এবং reusable architecture এ organize করতে হয় using **Modules**।

---

# 1. What is Module in NestJS?

NestJS এ Module হচ্ছে application এর একটা logical boundary।

প্রতিটি feature আলাদা module এ থাকে।

Example:

* Auth Module
* Student Module
* User Module
* Payment Module

NestJS internally সব কিছু module দিয়ে organize করে।

---

# 2. Why Modules Important?

Without modules:

* সব controller/service এক জায়গায় চলে আসে
* project messy হয়ে যায়
* maintain করা কঠিন হয়

With modules:

✅ Clean architecture
✅ Reusable code
✅ Better scalability
✅ Team collaboration easy
✅ Large application manageable

---

# 3. Basic Module Structure

NestJS এ module file looks like this:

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

# 4. @Module() Decorator বুঝা

```ts
@Module({
  imports: [],
  controllers: [],
  providers: [],
  exports: [],
})
```

---

## imports

Other modules import করার জন্য।

```ts
imports: [AuthModule]
```

---

## controllers

এই module এর controllers।

```ts
controllers: [StudentController]
```

---

## providers

Services/providers এখানে থাকে।

```ts
providers: [StudentService]
```

---

## exports

যদি অন্য module এ service use করতে চান।

```ts
exports: [StudentService]
```

---

# 5. Create Student Module

Command:

```bash
nest g module student
```

Short:

```bash
nest g mo student
```

---

## Generate Controller

```bash
nest g controller student
```

---

## Generate Service

```bash
nest g service student
```

---

# 6. Folder Structure

```txt
src/
│
├── student/
│   ├── student.module.ts
│   ├── student.controller.ts
│   ├── student.service.ts
│
├── app.module.ts
```

---

# 7. Student Module Example

## student.service.ts

```ts
import { Injectable } from '@nestjs/common';

@Injectable()
export class StudentService {
  getStudents() {
    return ['Nazim', 'Rahim', 'Karim'];
  }
}
```

---

## student.controller.ts

```ts
import { Controller, Get } from '@nestjs/common';
import { StudentService } from './student.service';

@Controller('students')
export class StudentController {
  constructor(private studentService: StudentService) {}

  @Get()
  getAllStudents() {
    return this.studentService.getStudents();
  }
}
```

---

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

# 8. Import Module into AppModule

## app.module.ts

```ts
import { Module } from '@nestjs/common';
import { StudentModule } from './student/student.module';

@Module({
  imports: [StudentModule],
})
export class AppModule {}
```

---

# 9. Test API

Run:

```bash
npm run start:dev
```

Open:

```txt
http://localhost:3000/students
```

Output:

```json
["Nazim", "Rahim", "Karim"]
```

---

# 10. Feature Modules

Feature-based architecture হলো best practice।

Example:

```txt
auth/
student/
user/
payment/
chat/
```

প্রতিটি folder contains:

* controller
* service
* dto
* entity
* module

এটাই scalable architecture।

---

# 11. Shared Module

যে service অনেক module এ use হবে সেটা Shared Module এ রাখা হয়।

Example:

* Logger Service
* Database Service
* Mail Service
* Cache Service

---

## Create Shared Module

```bash
nest g module shared
```

---

# 12. Example Shared Logger Service

```bash
nest g service shared/logger
```

---

## logger.service.ts

```ts
import { Injectable } from '@nestjs/common';

@Injectable()
export class LoggerService {
  log(message: string) {
    console.log('[LOG]:', message);
  }
}
```

---

## shared.module.ts

```ts
import { Module } from '@nestjs/common';
import { LoggerService } from './logger/logger.service';

@Module({
  providers: [LoggerService],
  exports: [LoggerService],
})
export class SharedModule {}
```

---

# 13. Use Shared Module in Student Module

## student.module.ts

```ts
import { Module } from '@nestjs/common';
import { StudentController } from './student.controller';
import { StudentService } from './student.service';
import { SharedModule } from '../shared/shared.module';

@Module({
  imports: [SharedModule],
  controllers: [StudentController],
  providers: [StudentService],
})
export class StudentModule {}
```

---

## student.service.ts

```ts
import { Injectable } from '@nestjs/common';
import { LoggerService } from '../shared/logger/logger.service';

@Injectable()
export class StudentService {
  constructor(private logger: LoggerService) {}

  getStudents() {
    this.logger.log('Fetching students');

    return ['Nazim', 'Rahim'];
  }
}
```

---

# 14. Global Module

যদি কোন module সব জায়গায় automatically available করতে চান তাহলে Global Module ব্যবহার করা হয়।

---

## Example

```ts
import { Global, Module } from '@nestjs/common';

@Global()
@Module({
  providers: [LoggerService],
  exports: [LoggerService],
})
export class SharedModule {}
```

---

Now no need:

```ts
imports: [SharedModule]
```

কারণ এটা globally available।

---

# 15. When NOT to Use Global Module

সব কিছু global করবেন না।

কারণ:

❌ Tight coupling
❌ Hard debugging
❌ Hidden dependencies

Use global only for:

* ConfigService
* Logger
* Cache
* Database connection

---

# 16. Reusable Architecture

Professional NestJS architecture:

```txt
src/
│
├── auth/
├── student/
├── user/
├── shared/
├── common/
├── config/
├── database/
```

---

# 17. Difference Between Common vs Shared

| Shared                    | Common                 |
| ------------------------- | ---------------------- |
| Reusable modules/services | Utility/helper code    |
| Injectable providers      | Pure functions/classes |
| Example: MailService      | Example: constants     |

---

# 18. Practice Project

আজকের practice:

Create:

## Auth Module

```bash
nest g mo auth
nest g co auth
nest g s auth
```

---

## Student Module

```bash
nest g mo student
nest g co student
nest g s student
```

---

# 19. Practice Goal

Build:

## Auth API

```txt
GET /auth/login
```

Return:

```json
{
  "message": "Login Success"
}
```

---

## Student API

```txt
GET /students
```

Return:

```json
[
  {
    "id": 1,
    "name": "Nazim"
  }
]
```

---

# 20. Real Industry Structure

Large production apps:

```txt
modules/
 ├── auth/
 ├── users/
 ├── payments/
 ├── chats/
 ├── notifications/
```

Each module independently scalable।

এটাই NestJS এর সবচেয়ে powerful concept।

---

# Homework

## Task 1

Create:

* Teacher Module
* Course Module

---

## Task 2

Create Shared LoggerService

Use it inside:

* AuthService
* StudentService

---

## Task 3

Make SharedModule global

Test without importing it manually.

