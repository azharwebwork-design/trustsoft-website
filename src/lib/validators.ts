import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "الاسم مطلوب ويجب أن يحتوي على حرفين على الأقل"),
  phone: z.string().trim().min(7, "رقم الهاتف غير صحيح"),
  email: z.string().trim().email("البريد الإلكتروني غير صحيح"),
  serviceType: z.string().trim().min(2, "اختر نوع الخدمة المطلوبة"),
  message: z.string().trim().min(10, "اكتب رسالة أوضح من 10 أحرف"),
});

export const serviceSchema = z.object({
  title: z.string().trim().min(2, "عنوان الخدمة مطلوب"),
  description: z.string().trim().min(10, "الوصف قصير جدًا"),
  icon: z.string().trim().min(2, "الأيقونة مطلوبة"),
  isActive: z.coerce.boolean().default(false),
});

export const projectSchema = z.object({
  title: z.string().trim().min(2, "اسم المشروع مطلوب"),
  description: z.string().trim().min(10, "الوصف قصير جدًا"),
  imageUrl: z.string().trim().min(2, "رابط الصورة مطلوب"),
  category: z.string().trim().min(2, "التصنيف مطلوب"),
});
