# O'quv Markazi CRM - Backend API

NestJS + PostgreSQL + TypeORM asosida qurilgan CRM tizimi.

## Texnologiyalar
- **Framework**: NestJS (v11)
- **Database**: PostgreSQL + TypeORM
- **Auth**: JWT + Passport + Google OAuth
- **Docs**: Swagger (OpenAPI)
- **Validation**: class-validator

## O'rnatish

```bash
# 1. Paketlarni o'rnatish
npm install

# 2. .env fayl yaratish
cp .env.example .env
# .env faylini tahrirlang va o'z ma'lumotlaringizni kiriting

# 3. PostgreSQL da databaza yaratish
# psql -U postgres -c "CREATE DATABASE PANEL;"

# 4. Loyihani ishga tushirish
npm run start:dev
```

## API Endpointlar

| Method | URL | Tavsif |
|--------|-----|--------|
| POST | /auth/login | Login, JWT token olish |
| GET | /auth/google | Google OAuth |
| GET | /dashboard/stats | Dashboard statistikasi |
| GET/POST | /users | Foydalanuvchilar CRUD |
| GET/POST | /students | O'quvchilar CRUD |
| GET/POST | /groups | Guruhlar CRUD |
| GET/POST | /payments | To'lovlar CRUD |
| GET/POST | /attendance | Davomat CRUD |

## Swagger Docs
Server ishga tushgach: `http://localhost:3000/api/docs`

## Muhim eslatmalar
- Production'da `NODE_ENV=production` qiling (synchronize o'chadi)
- `SECRET_KEY` ni murakkab qiling
- `.env` faylini git'ga yuklamang
