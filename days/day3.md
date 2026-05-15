# Day 3 — Controllers Deep Dive in NestJS

Today you’ll learn how APIs receive and process requests in NestJS.

---

# 1. What is a Controller?

A **Controller** handles incoming HTTP requests.

Example:

* User requests → `/students`
* Controller receives request
* Controller sends response

Think of controller as:

```text
Client Request → Controller → Service → Database
```

---

# 2. Create a Student Module

Generate module, controller, and service.

```bash
nest g module students
nest g controller students
nest g service students
```

Generated structure:

```text
src/
 └── students/
      ├── students.module.ts
      ├── students.controller.ts
      └── students.service.ts
```

---

# 3. Basic Controller

## students.controller.ts

```ts
import { Controller, Get } from '@nestjs/common';

@Controller('students')
export class StudentsController {

  @Get()
  findAll() {
    return 'All Students';
  }

}
```

---

# 4. Understanding Routes

## Controller Route Prefix

```ts
@Controller('students')
```

This means:

```text
/students
```

is the base route.

---

## Method Routes

```ts
@Get()
```

Means:

```text
GET /students
```

---

# 5. REST API Basics

REST APIs use HTTP methods.

| Method | Purpose             |
| ------ | ------------------- |
| GET    | Read data           |
| POST   | Create data         |
| PUT    | Update full data    |
| PATCH  | Update partial data |
| DELETE | Remove data         |

---

# 6. CRUD Routes Example

## Full Manual CRUD

```ts
import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Patch,
} from '@nestjs/common';

@Controller('students')
export class StudentsController {

  @Get()
  findAll() {
    return 'Get All Students';
  }

  @Get('active')
  activeStudents() {
    return 'Active Students';
  }

  @Post()
  create() {
    return 'Student Created';
  }

  @Put()
  update() {
    return 'Student Updated';
  }

  @Patch()
  partialUpdate() {
    return 'Student Partially Updated';
  }

  @Delete()
  remove() {
    return 'Student Deleted';
  }
}
```

---

# 7. Route Parameters

Used for dynamic values.

Example:

```text
/students/5
```

---

## Example

```ts
import { Controller, Get, Param } from '@nestjs/common';

@Controller('students')
export class StudentsController {

  @Get(':id')
  findOne(@Param('id') id: string) {
    return `Student ID: ${id}`;
  }

}
```

---

## Test

```text
GET /students/10
```

Response:

```text
Student ID: 10
```

---

# 8. Query Parameters

Used for filtering/searching.

Example:

```text
/students?name=nazim
```

---

## Example

```ts
import { Controller, Get, Query } from '@nestjs/common';

@Controller('students')
export class StudentsController {

  @Get()
  search(@Query('name') name: string) {
    return `Searching for ${name}`;
  }

}
```

---

## Test

```text
GET /students?name=rahim
```

Response:

```text
Searching for rahim
```

---

# 9. Request Body

Used mostly with POST/PUT/PATCH.

---

## Example

```ts
import { Controller, Post, Body } from '@nestjs/common';

@Controller('students')
export class StudentsController {

  @Post()
  create(@Body() body: any) {
    return body;
  }

}
```

---

## Example Request

```json
{
  "name": "Nazim",
  "email": "nazim@gmail.com"
}
```

---

# 10. HTTP Status Codes

| Code | Meaning      |
| ---- | ------------ |
| 200  | Success      |
| 201  | Created      |
| 400  | Bad Request  |
| 401  | Unauthorized |
| 404  | Not Found    |
| 500  | Server Error |

---

# 11. Custom Status Code

```ts
import {
  Controller,
  Post,
  HttpCode,
} from '@nestjs/common';

@Controller('students')
export class StudentsController {

  @Post()
  @HttpCode(200)
  create() {
    return 'Student Created';
  }

}
```

---

# 12. Full Real Example

```ts
import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Query,
  Body,
} from '@nestjs/common';

@Controller('students')
export class StudentsController {

  private students = [];

  @Get()
  findAll(@Query('name') name?: string) {

    if (name) {
      return this.students.filter(
        student => student.name === name,
      );
    }

    return this.students;
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.students[id];
  }

  @Post()
  create(@Body() body: any) {
    this.students.push(body);

    return {
      message: 'Student Created',
      data: body,
    };
  }

  @Put(':id')
  update(
    @Param('id') id: string,
    @Body() body: any,
  ) {

    this.students[id] = body;

    return {
      message: 'Student Updated',
    };
  }

  @Delete(':id')
  remove(@Param('id') id: string) {

    this.students.splice(Number(id), 1);

    return {
      message: 'Student Deleted',
    };
  }
}
```

---

# 13. Testing APIs

Use:

* Postman
* Insomnia
* VS Code REST Client Extension

---

# 14. Practice Tasks

## Task 1

Create routes:

```text
GET /courses
POST /courses
DELETE /courses/:id
```

---

## Task 2

Build a fake products API:

```text
/products
/products/:id
/products?category=phone
```

---

## Task 3

Create User Controller:

```text
/users/register
/users/login
/users/profile
```

---

# 15. Homework Challenge

Build this API manually:

| Route      | Method |
| ---------- | ------ |
| /books     | GET    |
| /books/:id | GET    |
| /books     | POST   |
| /books/:id | PUT    |
| /books/:id | DELETE |

---

# Summary

Today you learned:

* Controllers
* Routes
* Route params
* Query params
* Request body
* Status codes
* REST API basics
* Manual CRUD APIs
