# Trust Soft Website

موقع تعريفي احترافي لشركة Trust Soft مبني بـ Next.js App Router و TypeScript و Tailwind CSS و Prisma مع PostgreSQL، ويدعم العربية واتجاه RTL.

## المتطلبات

- Node.js 20 أو أحدث
- PostgreSQL
- npm

## التثبيت

```bash
npm install
```

## إعداد البيئة

انسخ `.env.example` إلى `.env` ثم عدل القيم:

```env
DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/trustsoft?schema=public"
ADMIN_EMAIL="admin@example.com"
ADMIN_PASSWORD="replace-with-a-strong-password"
SESSION_SECRET="replace-with-a-long-random-secret"
```

لا تضع كلمات المرور الحقيقية داخل الكود أو في المستودع.

## قاعدة البيانات

لتشغيل PostgreSQL محليًا عبر Docker:

```bash
docker compose up -d postgres
```

توليد Prisma Client:

```bash
npm run prisma:generate
```

تشغيل migration أثناء التطوير:

```bash
npm run prisma:migrate
```

تشغيل migrations في الإنتاج:

```bash
npm run prisma:deploy
```

إضافة بيانات أولية للخدمات والمشاريع والمدير:

```bash
npm run prisma:seed
```

## التشغيل

```bash
npm run dev
```

افتح:

```text
http://localhost:3000
```

لوحة التحكم:

```text
http://localhost:3000/admin
```

## البناء

```bash
npm run build
```

ثم:

```bash
npm start
```

## النشر

1. أنشئ قاعدة PostgreSQL في مزود الاستضافة.
2. أضف متغيرات البيئة `DATABASE_URL` و `ADMIN_EMAIL` و `ADMIN_PASSWORD` و `SESSION_SECRET`.
3. شغل `npm run prisma:deploy`.
4. شغل `npm run prisma:seed` مرة واحدة لإنشاء المدير والبيانات الأولية.
5. شغل `npm run build` ثم انشر تطبيق Next.js.
