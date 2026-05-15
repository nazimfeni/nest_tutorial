# Project Title

A brief description of what this project does and who it's for

# Day 7 — Mini Project 1

## Student Management REST API (NestJS)

Today you will combine everything learned from Day 1–6 and build a complete mini project using:

- Modules
- Controllers
- Services
- DTO
- Validation
- REST API
- Dependency Injection
- Clean Modular Structure

---

# 🎯 Project Goal

Build a Student Management API with these features:

✅ Add Student
✅ Get All Students
✅ Get Single Student
✅ Update Student
✅ Delete Student
✅ Validation
✅ Modular Architecture

---

# 📁 Final Project Structure

```txt
src/
│
├── app.module.ts
│
├── student/
│   ├── dto/
│   │   ├── create-student.dto.ts
│   │   └── update-student.dto.ts
│   │
│   ├── student.controller.ts
│   ├── student.service.ts
│   └── student.module.ts
│
├── main.ts
```

---

# Step 1 — Create Project

```bash
nest new student-management-api
```

Go inside project:

```bash
cd student-management-api
```

Run server:

```bash
npm run start:dev
```

---

# Step 2 — Generate Module, Controller, Service

```bash
nest g module student
nest g controller student
nest g service student
```

Shortcut:

```bash
nest g resource student
```

---

# Step 3 — Enable ValidationPipe

Install validation packages:

```bash
npm install class-validator class-transformer
```

---

## main.ts

```ts
import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  await app.listen(3000);
}
bootstrap();
```

---

# Step 4 — Create DTO

---

## create-student.dto.ts

```ts
import { IsEmail, IsInt, IsNotEmpty, IsString, Min } from 'class-validator';

export class CreateStudentDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsEmail()
  email: string;

  @IsInt()
  @Min(1)
  age: number;
}
```

---

## update-student.dto.ts

```ts
import { PartialType } from '@nestjs/mapped-types';
import { CreateStudentDto } from './create-student.dto';

export class UpdateStudentDto extends PartialType(CreateStudentDto) {}
```

Install:

```bash
npm install @nestjs/mapped-types
```

---

# Step 5 — Create Service Logic

## student.service.ts

```ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateStudentDto } from './dto/create-student.dto';
import { UpdateStudentDto } from './dto/update-student.dto';

@Injectable()
export class StudentService {
  private students = [];

  create(createStudentDto: CreateStudentDto) {
    const student = {
      id: Date.now(),
      ...createStudentDto,
    };

    this.students.push(student);

    return {
      message: 'Student created successfully',
      data: student,
    };
  }

  findAll() {
    return this.students;
  }

  findOne(id: number) {
    const student = this.students.find((student) => student.id === id);

    if (!student) {
      throw new NotFoundException('Student not found');
    }

    return student;
  }

  update(id: number, updateStudentDto: UpdateStudentDto) {
    const student = this.findOne(id);

    Object.assign(student, updateStudentDto);

    return {
      message: 'Student updated successfully',
      data: student,
    };
  }

  remove(id: number) {
    const index = this.students.findIndex((student) => student.id === id);

    if (index === -1) {
      throw new NotFoundException('Student not found');
    }

    const deletedStudent = this.students[index];

    this.students.splice(index, 1);

    return {
      message: 'Student deleted successfully',
      data: deletedStudent,
    };
  }
}
```

---

# Step 6 — Create Controller

## student.controller.ts

```ts
import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';

import { StudentService } from './student.service';
import { CreateStudentDto } from './dto/create-student.dto';
import { UpdateStudentDto } from './dto/update-student.dto';

@Controller('students')
export class StudentController {
  constructor(private readonly studentService: StudentService) {}

  @Post()
  create(@Body() createStudentDto: CreateStudentDto) {
    return this.studentService.create(createStudentDto);
  }

  @Get()
  findAll() {
    return this.studentService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.studentService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateStudentDto: UpdateStudentDto,
  ) {
    return this.studentService.update(id, updateStudentDto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.studentService.remove(id);
  }
}
```

---

# Step 7 — Module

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

# Step 8 — Import Module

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

# 🚀 API Testing

Use:

- [Postman Official Website](https://www.postman.com/?utm_source=chatgpt.com)
- [Insomnia Official Website](https://insomnia.rest/?utm_source=chatgpt.com)
- VS Code REST Client

---

# 📌 API Routes

| Method | Route         | Description        |
| ------ | ------------- | ------------------ |
| POST   | /students     | Add student        |
| GET    | /students     | Get all students   |
| GET    | /students/:id | Get single student |
| PATCH  | /students/:id | Update student     |
| DELETE | /students/:id | Delete student     |

---

# Example Request

## POST `/students`

```json
{
  "name": "Nazim",
  "email": "nazim@gmail.com",
  "age": 24
}
```

---

# Example Validation Error

```json
{
  "message": ["email must be an email"],
  "error": "Bad Request",
  "statusCode": 400
}
```

---

# 🧠 What You Learned

Today you learned:

- Real project structure
- REST API architecture
- DTO validation
- Service layer
- Dependency Injection
- Modular architecture
- CRUD operations
- Exception handling

---

# 🔥 Bonus Challenge

Try adding:

✅ Search student by email
✅ Pagination
✅ Swagger Documentation
✅ Database integration with PostgreSQL
✅ Prisma ORM
✅ Authentication with JWT
