# Day 1 — Introduction to NestJS

## 1. What is NestJS?

NestJS is a progressive backend framework for building:

* REST APIs
* Realtime applications
* Enterprise backend systems
* Microservices
* WebSocket applications

It is built on top of:

* Node.js
* Express (default)
* or Fastify

NestJS uses:

* TypeScript
* Dependency Injection
* Modular architecture
* Decorators
* Clean architecture concepts

---

# 2. Why NestJS over Express?

| Feature              | Express            | NestJS           |
| -------------------- | ------------------ | ---------------- |
| Structure            | Manual             | Built-in         |
| Scalability          | Medium             | Excellent        |
| TypeScript Support   | Optional           | Native           |
| Architecture         | Flexible           | Enterprise-ready |
| Dependency Injection | Manual             | Built-in         |
| Testing              | Manual setup       | Easier           |
| Maintainability      | Hard in large apps | Easier           |

## Express Problem

In large projects:

* routes become messy
* business logic mixes everywhere
* hard to scale
* difficult team collaboration

## NestJS Solution

NestJS gives:

* Modules
* Controllers
* Services
* Guards
* Interceptors
* Dependency Injection

This makes enterprise applications easier to manage.

---

# 3. MVC vs Modular Architecture

## MVC Architecture

Traditional structure:

```txt
Model → Database
View → UI
Controller → Request handling
```

Example:

```txt
controllers/
models/
views/
```

Good for small apps.

---

## Modular Architecture (NestJS)

NestJS uses modules.

Example:

```txt
users/
├── users.module.ts
├── users.controller.ts
├── users.service.ts
```

Each feature stays isolated.

Advantages:

* scalable
* reusable
* clean
* team friendly

---

# 4. Install Required Software

## Install Node.js

Download:

[Node.js Official Website](https://nodejs.org?utm_source=chatgpt.com)

Check installation:

```bash
node -v
npm -v
```

---

## Install Nest CLI

Command:

```bash
npm install -g @nestjs/cli
```

Check version:

```bash
nest -v
```

---

## Install Visual Studio Code

Download:

[VS Code Official Website](https://code.visualstudio.com?utm_source=chatgpt.com)

Recommended Extensions:

* NestJS Files
* Thunder Client
* ESLint
* Prettier
* Prisma
* Docker

---

# 5. Create First NestJS Project

Command:

```bash
nest new first-nest-app
```

Choose:

```txt
npm
```

Move into project:

```bash
cd first-nest-app
```

---

# 6. Project Folder Structure

Example structure:

```txt
src/
├── app.controller.ts
├── app.service.ts
├── app.module.ts
├── main.ts
```

## Explanation

| File              | Purpose                 |
| ----------------- | ----------------------- |
| main.ts           | Application entry point |
| app.module.ts     | Root module             |
| app.controller.ts | Handles routes          |
| app.service.ts    | Business logic          |

---

# 7. Run Development Server

Command:

```bash
npm run start:dev
```

Server runs on:

```txt
http://localhost:3000
```

---

# 8. Understanding Basic Flow

Request flow:

```txt
Client Request
   ↓
Controller
   ↓
Service
   ↓
Response
```

NestJS separates:

* routing
* logic
* data handling

This is why code stays clean.

---

# 9. Practice — Create “Hello API”

## Step 1: Open app.controller.ts

Replace code with:

```ts
import { Controller, Get } from '@nestjs/common';

@Controller()
export class AppController {

  @Get()
  getHello(): string {
    return 'Hello NestJS!';
  }

}
```

---

# 10. Run Server

```bash
npm run start:dev
```

Open browser:

```txt
http://localhost:3000
```

Output:

```txt
Hello NestJS!
```

---

# 11. What Happened Here?

## `@Controller()`

Defines controller.

```ts
@Controller()
```

---

## `@Get()`

Handles GET request.

```ts
@Get()
```

---

## `getHello()`

Function that returns response.

```ts
getHello(): string {
  return 'Hello NestJS!';
}
```

---

# 12. Day 1 Summary

Today you learned:

* What NestJS is
* Why NestJS is powerful
* MVC vs Modular Architecture
* Installing Node.js & Nest CLI
* Creating first project
* Folder structure
* Running server
* Creating first API

---

# Homework

## Task 1

Create these APIs:

```txt
/about
/contact
/help
```

Example:

```ts
@Get('about')
about() {
  return 'About Page';
}
```

---

## Task 2

Try changing port number.

File:

```txt
main.ts
```

Example:

```ts
await app.listen(5000);
```




