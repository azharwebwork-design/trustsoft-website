"use server";

import { prisma } from "@/lib/prisma";
import { contactSchema } from "@/lib/validators";

export type ContactState = {
  ok: boolean;
  message: string;
  errors?: Record<string, string[]>;
};

export async function submitContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const parsed = contactSchema.safeParse(Object.fromEntries(formData));

  if (!parsed.success) {
    return {
      ok: false,
      message: "يرجى مراجعة الحقول المطلوبة.",
      errors: parsed.error.flatten().fieldErrors,
    };
  }

  try {
    await prisma.contactMessage.create({ data: parsed.data });
    return { ok: true, message: "تم إرسال رسالتك بنجاح. سنتواصل معك قريبًا." };
  } catch {
    return { ok: false, message: "حدث خطأ أثناء حفظ الرسالة. حاول مرة أخرى لاحقًا." };
  }
}
