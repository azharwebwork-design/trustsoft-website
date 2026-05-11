import bcrypt from "bcryptjs";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const services = [
  ["تصميم وتطوير المواقع", "مواقع تعريفية وتجارية سريعة، متجاوبة، ومهيأة لمحركات البحث.", "Globe"],
  ["أنظمة إدارة الشركات", "لوحات تشغيل داخلية لإدارة العملاء، العمليات، التقارير، والصلاحيات.", "Briefcase"],
  ["أنظمة المختبرات والمراكز الطبية", "حلول لإدارة العينات، النتائج، المرضى، والفوترة مع قابلية التوسع.", "Activity"],
  ["تطبيقات الويب", "تطبيقات تفاعلية مبنية بتقنيات حديثة وتجربة استخدام عملية.", "Code"],
  ["قواعد البيانات", "تصميم قواعد PostgreSQL، تحسين الأداء، النسخ الاحتياطي، وترحيل البيانات.", "Database"],
  ["الاستشارات التقنية", "تحليل المتطلبات، اختيار البنية التقنية، ومراجعة جودة الأنظمة.", "Lightbulb"],
  ["الدعم الفني والصيانة", "متابعة الأعطال، تحسينات دورية، مراقبة، وتحديثات أمنية.", "LifeBuoy"],
];

const projects = [
  ["نظام إدارة مختبر", "إدارة طلبات التحاليل والنتائج والمراجعين بتدفق عمل واضح.", "/projects/lab-system.jpg", "أنظمة طبية"],
  ["بوابة شركة خدمات", "موقع تعريفي مع نموذج تواصل وإدارة محتوى للخدمات والمشاريع.", "/projects/company-portal.jpg", "مواقع شركات"],
  ["لوحة إدارة عمليات", "لوحة متابعة مؤشرات ومهام يومية للفرق التشغيلية.", "/projects/operations-dashboard.jpg", "أنظمة أعمال"],
];

async function main() {
  const adminEmail = process.env.ADMIN_EMAIL;
  const adminPassword = process.env.ADMIN_PASSWORD;

  if (!adminEmail || !adminPassword) {
    throw new Error("Set ADMIN_EMAIL and ADMIN_PASSWORD before running prisma:seed.");
  }

  await prisma.user.upsert({
    where: { email: adminEmail },
    update: { name: "Trust Soft Admin", role: "admin" },
    create: {
      name: "Trust Soft Admin",
      email: adminEmail,
      passwordHash: await bcrypt.hash(adminPassword, 12),
      role: "admin",
    },
  });

  for (const [title, description, icon] of services) {
    await prisma.service.upsert({
      where: { title },
      update: { description, icon, isActive: true },
      create: { title, description, icon, isActive: true },
    });
  }

  for (const [title, description, imageUrl, category] of projects) {
    await prisma.project.upsert({
      where: { title },
      update: { description, imageUrl, category },
      create: { title, description, imageUrl, category },
    });
  }
}

main()
  .finally(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    process.exit(1);
  });
