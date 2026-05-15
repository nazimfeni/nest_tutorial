# Day 5 — DTO & Validation in NestJS

আজ আমরা শিখবো:

* DTO কী
* কেন DTO ব্যবহার করা হয়
* DTO class তৈরি
* `ValidationPipe`
* `class-validator`
* `class-transformer`
* Student form validation

---

# 1. DTO কী?

DTO = **Data Transfer Object**

এটা এমন একটি class যা client থেকে আসা data validate এবং structure করার জন্য ব্যবহার করা হয়।

ধরুন frontend থেকে এই data আসলো:

```json
{
  "name": "Nazim",
  "email": "nazim@gmail.com",
  "age": 25
}
```

DTO নিশ্চিত করে:

✅ required field আছে কিনা
✅ data type ঠিক আছে কিনা
✅ invalid data block করা
✅ clean structure maintain করা

---

# 2. কেন DTO ব্যবহার করবো?

Without DTO:

```ts
create(@Body() body: any)
```

সমস্যা:

* validation নাই
* structure নাই
* security risk
* maintain করা কঠিন

With DTO:

```ts
create(@Body() createStudentDto: CreateStudentDto)
```

এখন:

✅ type safety
✅ validation
✅ better architecture
✅ scalable code

---

# 3. Install Required Packages

টার্মিনালে:

```bash
npm install class-validator class-transformer
```

---

# 4. Create Student DTO

Generate DTO manually:

```bash
mkdir src/student/dto
```

Create file:

```bash
src/student/dto/create-student.dto.ts
```

---

# 5. Basic DTO Class

```ts
export class CreateStudentDto {
  name: string;
  email: string;
  age: number;
}
```

এখন controller এ use করবো।

---

# 6. Use DTO in Controller

## student.controller.ts

```ts
import {
  Body,
  Controller,
  Post,
} from '@nestjs/common';

import { StudentService } from './student.service';
import { CreateStudentDto } from './dto/create-student.dto';

@Controller('students')
export class StudentController {
  constructor(
    private readonly studentService: StudentService,
  ) {}

  @Post()
  create(
    @Body() createStudentDto: CreateStudentDto,
  ) {
    return this.studentService.create(
      createStudentDto,
    );
  }
}
```

---

# 7. Update Service

## student.service.ts

```ts
import { Injectable } from '@nestjs/common';
import { CreateStudentDto } from './dto/create-student.dto';

@Injectable()
export class StudentService {
  create(createStudentDto: CreateStudentDto) {
    return {
      message: 'Student Created',
      data: createStudentDto,
    };
  }
}
```

---

# 8. Validation যোগ করা

এখন validation decorator ব্যবহার করবো।

---

# 9. class-validator Decorators

## create-student.dto.ts

```ts
import {
  IsEmail,
  IsInt,
  IsNotEmpty,
  IsString,
  Min,
} from 'class-validator';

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

# 10. ValidationPipe Enable করা

## main.ts

```ts
import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';

import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(
    new ValidationPipe(),
  );

  await app.listen(3000);
}

bootstrap();
```

---

# 11. Test Valid Request

## POST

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

Response:

```json
{
  "message": "Student Created",
  "data": {
    "name": "Nazim",
    "email": "nazim@gmail.com",
    "age": 25
  }
}
```

---

# 12. Test Invalid Request

Body:

```json
{
  "name": "",
  "email": "wrong-email",
  "age": -5
}
```

Response:

```json
{
  "statusCode": 400,
  "message": [
    "name should not be empty",
    "email must be an email",
    "age must not be less than 1"
  ],
  "error": "Bad Request"
}
```

---

# 13. class-transformer

`class-transformer` plain object কে class instance এ convert করে।

সবচেয়ে useful feature:

```ts
transform: true
```

---

## Update main.ts

```ts
app.useGlobalPipes(
  new ValidationPipe({
    transform: true,
  }),
);
```

এখন string number convert হতে পারবে।

Example:

```json
{
  "age": "25"
}
```

Automatically:

```ts
age: 25
```

---

# 14. More Useful Validators

## String Length

```ts
@MinLength(3)
@MaxLength(20)
```

---

## Optional Field

```ts
@IsOptional()
```

---

## Boolean

```ts
@IsBoolean()
```

---

## Array

```ts
@IsArray()
```

---

## Phone

```ts
@IsPhoneNumber('BD')
```

---

# 15. Better ValidationPipe Config

## Production Standard

```ts
app.useGlobalPipes(
  new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
  }),
);
```

---

## whitelist: true

Extra field remove করবে।

Input:

```json
{
  "name": "Nazim",
  "email": "nazim@gmail.com",
  "age": 25,
  "isAdmin": true
}
```

`isAdmin` remove হয়ে যাবে।

---

## forbidNonWhitelisted: true

Extra field দিলে error দিবে।

```json
{
  "statusCode": 400,
  "message": [
    "property isAdmin should not exist"
  ]
}
```

---

# 16. Real-Life DTO Structure

```txt
student/
│
├── dto/
│   ├── create-student.dto.ts
│   ├── update-student.dto.ts
│
├── student.controller.ts
├── student.service.ts
├── student.module.ts
```

---

# 17. Practice Task

নিজে করার চেষ্টা করুন:

## Task 1

Create DTO:

```json
{
  "name": "",
  "email": "",
  "phone": "",
  "address": ""
}
```

Validation যোগ করুন।

---

## Task 2

Add validation:

* name minimum 3 characters
* phone must be BD number
* address optional

---

## Task 3

Invalid request test করুন Postman দিয়ে।

---

# 18. Interview Questions

## DTO কেন ব্যবহার করি?

* validation
* structure
* clean architecture
* type safety

---

## ValidationPipe কী?

NestJS pipe যা incoming request validate করে।

---

## class-validator কী?

Decorator-based validation library।

---

## transform:true কী করে?

Plain object → DTO class instance convert করে।

---

# 19. Day 5 Summary

আজ শিখলেন:

✅ DTO
✅ ValidationPipe
✅ class-validator
✅ class-transformer
✅ Validation decorators
✅ Real-life validation setup



