import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { contactSchema } from "@/lib/validators";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          message: "يرجى مراجعة الحقول المطلوبة.",
          errors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 },
      );
    }

    await prisma.contactMessage.create({ data: parsed.data });
    return NextResponse.json({
      ok: true,
      message: "تم إرسال رسالتك بنجاح. سنتواصل معك قريبًا.",
    });
  } catch {
    return NextResponse.json(
      { ok: false, message: "حدث خطأ أثناء حفظ الرسالة. حاول مرة أخرى لاحقًا." },
      { status: 500 },
    );
  }
}
