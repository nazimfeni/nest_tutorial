
# Day 8 — Database Basics (NestJS)

Today you’ll learn how databases work with backend applications like NestJS.

---

# What You Will Learn

* SQL vs NoSQL
* PostgreSQL basics
* MySQL basics
* ORM concepts
* Install PostgreSQL
* Install MySQL
* Install pgAdmin
* Connect database with NestJS

---

# 1. What is a Database?

A database stores application data permanently.

Example:

* Users
* Products
* Orders
* Messages
* Student information

Without database:

* Data disappears after server restart

With database:

* Data remains saved permanently

---

# 2. SQL vs NoSQL

## SQL Database

Structured data using tables.

Examples:

* PostgreSQL
* MySQL
* Microsoft SQL Server

### Structure Example

| id | name  | email                                   |
| -- | ----- | --------------------------------------- |
| 1  | Nazim | [nazim@mail.com](mailto:nazim@mail.com) |

### Features

* Tables & relations
* Fixed schema
* Powerful queries
* ACID transactions
* Best for:

  * Banking
  * ERP
  * Accounting
  * CRM
  * School systems

---

## NoSQL Database

Flexible document-based storage.

Examples:

* MongoDB
* Firebase

### Structure Example

```json
{
  "name": "Nazim",
  "skills": ["NestJS", "React"]
}
```

### Features

* Flexible schema
* Faster for some large-scale apps
* Easy horizontal scaling
* Best for:

  * Chat apps
  * Realtime apps
  * Analytics
  * Social apps

---

# SQL vs NoSQL Comparison

| Feature   | SQL                | NoSQL                     |
| --------- | ------------------ | ------------------------- |
| Structure | Table              | Document                  |
| Schema    | Fixed              | Flexible                  |
| Relations | Strong             | Weak                      |
| Scaling   | Vertical           | Horizontal                |
| Best For  | Structured systems | Flexible large-scale apps |

---

# Which Database Should You Use with NestJS?

For enterprise backend systems:

Recommended:

* PostgreSQL
* MySQL

Because:

* Better relations
* Better transactions
* Strong security
* Excellent ORM support

---

# 3. PostgreSQL Introduction

PostgreSQL is one of the most popular open-source SQL databases.

## Advantages

* Very powerful
* Enterprise-ready
* Fast
* Secure
* Advanced features
* Best with:

  * NestJS
  * Prisma
  * TypeORM

---

# 4. MySQL Introduction

MySQL is beginner-friendly and widely used.

## Advantages

* Easy to learn
* Fast
* Huge community
* Common in shared hosting

---

# 5. What is ORM?

ORM = Object Relational Mapping

ORM helps communicate with database using JavaScript/TypeScript instead of raw SQL.

Without ORM:

```sql
SELECT * FROM users;
```

With ORM:

```ts
const users = await userRepository.find();
```

---

# Popular ORMs for NestJS

| ORM       | Popularity            |
| --------- | --------------------- |
| TypeORM   | Very popular          |
| Prisma    | Modern & fast growing |
| Sequelize | Good                  |
| MikroORM  | Advanced              |

---

# Recommendation

For learning:

* Start with TypeORM

For modern production apps:

* Prisma is excellent

---

# 6. Install PostgreSQL

## Download PostgreSQL

[PostgreSQL Official Website](https://www.postgresql.org/download/?utm_source=chatgpt.com)

---

## During Installation

Remember:

* Username: `postgres`
* Password: create your own password
* Port: `5432`

---

# 7. Install pgAdmin

pgAdmin is GUI software for managing PostgreSQL.

Usually installed automatically with PostgreSQL.

If not:

[pgAdmin Official Website](https://www.pgadmin.org/download/?utm_source=chatgpt.com)

---

# 8. Install MySQL

## Download MySQL

[MySQL Official Website](https://dev.mysql.com/downloads/mysql/?utm_source=chatgpt.com)

---

## Install MySQL Workbench

GUI tool for MySQL.

[MySQL Workbench](https://dev.mysql.com/downloads/workbench/?utm_source=chatgpt.com)

---

# 9. Verify Installation

## PostgreSQL

Open terminal:

```bash
psql --version
```

Example:

```bash
psql (PostgreSQL) 17.0
```

---

## MySQL

```bash
mysql --version
```

---

# 10. Create Database in PostgreSQL

Using pgAdmin:

1. Open pgAdmin
2. Login
3. Right click “Databases”
4. Create → Database
5. Name:
   `nest_tutorial`

---

# 11. Install Database Package in NestJS

## For PostgreSQL

```bash
npm install @nestjs/typeorm typeorm pg
```

---

## For MySQL

```bash
npm install @nestjs/typeorm typeorm mysql2
```

---

# 12. Configure Database Connection

## app.module.ts

### PostgreSQL Example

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
      password: 'your_password',
      database: 'nest_tutorial',
      autoLoadEntities: true,
      synchronize: true,
    }),
  ],
})
export class AppModule {}
```

---

# Important

## synchronize: true

Automatically creates tables.

Use only in development.

Never use in production.

---

# 13. Test API Server

Run:

```bash
npm run start:dev
```

If connection succeeds:

* NestJS server starts successfully
* Database connected

---

# 14. Practice Task

Create:

* PostgreSQL database
* Connect NestJS with TypeORM
* Run server successfully

---

# Homework

## Task 1

Install:

* PostgreSQL
* pgAdmin

---

## Task 2

Create database:

```txt
school_management
```

---

## Task 3

Connect database with NestJS

---

# Day 8 Outcome

After completing Day 8 you will understand:

* Database fundamentals
* SQL vs NoSQL
* PostgreSQL basics
* MySQL basics
* ORM concepts
* Database connection in NestJS

