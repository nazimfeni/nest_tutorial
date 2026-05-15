# Day 9 — TypeORM Integration in NestJS

Today you will learn how to connect TypeORM with NestJS and store real data into PostgreSQL or MySQL.

---

# What You Will Learn

* Configure database connection
* Install TypeORM
* Create Entity
* Use Repository pattern
* Understand `synchronize`
* Basic migration overview
* Connect Student table
* Save and fetch database data

---

# What is TypeORM?

TypeORM is an ORM (Object Relational Mapper).

It helps you:

* Write database operations using TypeScript
* Avoid raw SQL most of the time
* Map tables ↔ classes

Example:

| Database Table | TypeScript Class |
| -------------- | ---------------- |
| students       | Student Entity   |

---

# ORM Concept

Without ORM:

```sql
SELECT * FROM students;
```

With ORM:

```ts
studentRepository.find();
```

ORM converts TypeScript code into SQL automatically.

---

# Step 1 — Install Required Packages

For PostgreSQL:

```bash
npm install @nestjs/typeorm typeorm pg
```

For MySQL:

```bash
npm install @nestjs/typeorm typeorm mysql2
```

---

# Step 2 — Configure Database

Open:

```bash
src/app.module.ts
```

Example for PostgreSQL:

```ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'password',
      database: 'school_db',

      autoLoadEntities: true,

      synchronize: true,
    }),
  ],
})
export class AppModule {}
```

---

# Database Connection Explanation

| Property         | Meaning                     |
| ---------------- | --------------------------- |
| type             | Database type               |
| host             | Database server             |
| port             | Database port               |
| username         | DB username                 |
| password         | DB password                 |
| database         | Database name               |
| autoLoadEntities | Automatically load entities |
| synchronize      | Auto create/update tables   |

---

# What is synchronize?

```ts
synchronize: true
```

This automatically creates tables from entities.

Example:

```ts
Student entity → students table
```

✅ Good for development
❌ Dangerous in production

Production should use migrations instead.

---

# Step 3 — Generate Student Module

If not created already:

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

# Step 4 — Create Student Entity

Create:

```bash
src/student/entities/student.entity.ts
```

Code:

```ts
import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class Student {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  email: string;

  @Column()
  age: number;
}
```

---

# Entity Decorators

| Decorator                 | Meaning                      |
| ------------------------- | ---------------------------- |
| @Entity()                 | Makes class a database table |
| @PrimaryGeneratedColumn() | Auto increment ID            |
| @Column()                 | Normal column                |

---

# Table Structure Created

TypeORM will create:

```sql
student
```

Columns:

| id | name | email | age |
| -- | ---- | ----- | --- |

---

# Step 5 — Register Entity

Open:

```ts
student.module.ts
```

Update:

```ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Student } from './entities/student.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Student])],
})
export class StudentModule {}
```

---

# What is forFeature()?

```ts
TypeOrmModule.forFeature([Student])
```

This makes Student repository injectable inside service.

---

# Step 6 — Inject Repository

Open:

```ts
student.service.ts
```

```ts
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Student } from './entities/student.entity';

@Injectable()
export class StudentService {
  constructor(
    @InjectRepository(Student)
    private studentRepository: Repository<Student>,
  ) {}

  findAll() {
    return this.studentRepository.find();
  }

  create(data: Partial<Student>) {
    const student = this.studentRepository.create(data);

    return this.studentRepository.save(student);
  }
}
```

---

# Repository Methods

| Method    | Purpose           |
| --------- | ----------------- |
| find()    | Get all records   |
| findOne() | Get single record |
| create()  | Create object     |
| save()    | Insert/update     |
| delete()  | Delete record     |

---

# Step 7 — Create Controller

Open:

```ts
student.controller.ts
```

```ts
import { Controller, Get, Post, Body } from '@nestjs/common';
import { StudentService } from './student.service';

@Controller('students')
export class StudentController {
  constructor(private readonly studentService: StudentService) {}

  @Get()
  findAll() {
    return this.studentService.findAll();
  }

  @Post()
  create(@Body() body: any) {
    return this.studentService.create(body);
  }
}
```

---

# Step 8 — Run Application

```bash
npm run start:dev
```

---

# Step 9 — Test API

## Create Student

```http
POST /students
```

Body:

```json
{
  "name": "Nazim",
  "email": "nazim@gmail.com",
  "age": 25
}
```

---

## Get Students

```http
GET /students
```

---

# Step 10 — Check Database

Open:

* pgAdmin
* MySQL Workbench

You will see:

* student table
* inserted data

---

# Migration Overview

Instead of:

```ts
synchronize: true
```

Production applications use migrations.

Migration means:

* Version control for database
* Safe schema changes
* Team-friendly

Example:

```bash
typeorm migration:generate
typeorm migration:run
```

You will learn migrations deeply later.

---

# Folder Structure

```bash
src/
 ├── student/
 │    ├── entities/
 │    │     └── student.entity.ts
 │    ├── student.controller.ts
 │    ├── student.service.ts
 │    └── student.module.ts
```

---

# Practice Task

Build Student API with:

* Add student
* List students
* Update student
* Delete student

Add fields:

* phone
* address
* gender

---

# Mini Challenge

Try:

* Add `createdAt`
* Add `updatedAt`
* Make email unique

Hint:

```ts
@Column({ unique: true })
email: string;
```

