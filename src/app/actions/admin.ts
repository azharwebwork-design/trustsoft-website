"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { projectSchema, serviceSchema } from "@/lib/validators";

export async function updateMessageStatus(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") || "");
  const status = String(formData.get("status") || "new");
  if (!["new", "contacted", "closed"].includes(status)) return;
  await prisma.contactMessage.update({ where: { id }, data: { status } });
  revalidatePath("/admin");
}

export async function saveService(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") || "");
  const parsed = serviceSchema.safeParse({
    title: formData.get("title"),
    description: formData.get("description"),
    icon: formData.get("icon"),
    isActive: formData.get("isActive") === "on",
  });
  if (!parsed.success) return;

  if (id) {
    await prisma.service.update({ where: { id }, data: parsed.data });
  } else {
    await prisma.service.create({ data: parsed.data });
  }
  revalidatePath("/services");
  revalidatePath("/admin/services");
  redirect("/admin/services");
}

export async function deleteService(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") || "");
  if (id) await prisma.service.delete({ where: { id } });
  revalidatePath("/services");
  revalidatePath("/admin/services");
}

export async function saveProject(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") || "");
  const parsed = projectSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return;

  if (id) {
    await prisma.project.update({ where: { id }, data: parsed.data });
  } else {
    await prisma.project.create({ data: parsed.data });
  }
  revalidatePath("/projects");
  revalidatePath("/admin/projects");
  redirect("/admin/projects");
}

export async function deleteProject(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") || "");
  if (id) await prisma.project.delete({ where: { id } });
  revalidatePath("/projects");
  revalidatePath("/admin/projects");
}
