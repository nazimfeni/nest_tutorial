# Day 4 — Providers & Services in NestJS

- Service Layer
- Business Logic Separation
- `@Injectable()`
- Dependency Injection (DI)
- Singleton Behavior
- CRUD Logic Service এ Move করা

---

# 1. What is a Provider in NestJS?

NestJS এ Provider মানে এমন class যাকে NestJS manage করে।

সবচেয়ে common provider হলো:

- Service
- Repository
- Helper
- Factory

Example:

```ts
@Injectable()
export class StudentsService {}
```

এখানে `StudentsService` হলো Provider।

---

# 2. What is a Service Layer?

Service Layer এ থাকে:

- Business Logic
- Database Logic
- Validation Logic
- Reusable Logic

Controller শুধু request receive করবে।

Service কাজ করবে।

---

# Without Service (Bad Practice)

```ts
@Controller('students')
export class StudentsController {
  private students = [];

  @Get()
  findAll() {
    return this.students;
  }
}
```

সব logic controller এ থাকলে project messy হয়ে যায়।

---

# With Service (Best Practice)

## Controller

```ts
@Controller('students')
export class StudentsController {
  constructor(private readonly studentsService: StudentsService) {}

  @Get()
  findAll() {
    return this.studentsService.findAll();
  }
}
```

## Service

```ts
@Injectable()
export class StudentsService {
  private students = [];

  findAll() {
    return this.students;
  }
}
```

এখন code clean হয়েছে।

---

# 3. What is `@Injectable()` ?

`@Injectable()` NestJS কে বলে:

> "এই class dependency injection এর জন্য available"

Example:

```ts
@Injectable()
export class StudentsService {}
```

---

# 4. Dependency Injection (DI)

NestJS automatically object create করে দেয়।

তুমি manually object create করবে না।

❌ Bad

```ts
const service = new StudentsService();
```

✅ Good

```ts
constructor(private studentsService: StudentsService) {}
```

NestJS automatically inject করবে।

---

# 5. Singleton Behavior

NestJS এ service default ভাবে Singleton।

মানে:

- পুরো app এ একটাই instance তৈরি হয়
- বারবার নতুন object হয় না

Example:

```ts
@Injectable()
export class StudentsService {
  constructor() {
    console.log('Service Created');
  }
}
```

Server start করলে একবারই print হবে।

---

# 6. Full CRUD Example

---

# students.service.ts

```ts
import { Injectable } from '@nestjs/common';

@Injectable()
export class StudentsService {
  private students = [
    {
      id: 1,
      name: 'Nazim',
      email: 'nazim@gmail.com',
    },
  ];

  findAll() {
    return this.students;
  }

  findOne(id: number) {
    return this.students.find((student) => student.id === id);
  }

  create(student: any) {
    this.students.push(student);

    return {
      message: 'Student Created',
      student,
    };
  }

  update(id: number, updatedData: any) {
    const index = this.students.findIndex((student) => student.id === id);

    if (index === -1) {
      return { message: 'Student Not Found' };
    }

    this.students[index] = {
      ...this.students[index],
      ...updatedData,
    };

    return {
      message: 'Student Updated',
      student: this.students[index],
    };
  }

  remove(id: number) {
    this.students = this.students.filter((student) => student.id !== id);

    return {
      message: 'Student Deleted',
    };
  }
}
```

---

# students.controller.ts

```ts
import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
} from '@nestjs/common';

import { StudentsService } from './students.service';

@Controller('students')
export class StudentsController {
  constructor(private readonly studentsService: StudentsService) {}

  @Get()
  findAll() {
    return this.studentsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.studentsService.findOne(Number(id));
  }

  @Post()
  create(@Body() body: any) {
    return this.studentsService.create(body);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: any) {
    return this.studentsService.update(Number(id), body);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.studentsService.remove(Number(id));
  }
}
```

---

# 7. How NestJS Connects Service?

Inside module:

```ts
@Module({
  controllers: [StudentsController],
  providers: [StudentsService],
})
export class StudentsModule {}
```

`providers` এ add না করলে injection কাজ করবে না।

---

# 8. Folder Structure

```txt
src/
│
├── students/
│   ├── students.module.ts
│   ├── students.controller.ts
│   ├── students.service.ts
```

---

# 9. Testing APIs

Use:

- Postman
- Insomnia
- VS Code REST Client

---

# 10. Practice Tasks

## Task 1

Service এ:

- `findAll`
- `findOne`
- `create`

Implement করো।

---

## Task 2

Controller thin রাখো।

সব logic service এ নাও।

---

## Task 3

নতুন `TeachersModule` তৈরি করো।

Files:

```txt
teachers/
├── teachers.controller.ts
├── teachers.service.ts
├── teachers.module.ts
```

---

# 11. Important Interview Questions

## Q1: Why use Services?

- Reusable logic
- Clean architecture
- Separation of concerns

---

## Q2: What is Dependency Injection?

এক class এর dependency অন্য class এ automatically provide করা।

---

## Q3: Why is Singleton useful?

- Memory efficient
- Faster
- Shared state

---

# 12. CLI Commands

Generate Service:

```bash
nest g service students
```

Short:

```bash
nest g s students
```

Generate Controller:

```bash
nest g controller students
```

Generate Module:

```bash
nest g module students
```

Generate Everything Together:

```bash
nest g resource students
```

---

# Mini Real-Life Flow

```txt
Client Request
     ↓
Controller
     ↓
Service
     ↓
Database
     ↓
Response
```

এটাই হলো real production architecture।
