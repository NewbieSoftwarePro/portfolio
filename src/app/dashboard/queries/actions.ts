"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

const validStatuses = ["Pending", "Done", "Completed", "Resolved"] as const;
type Status = (typeof validStatuses)[number];

export async function updateContactStatus(contactId: string, status: string) {
  if (!validStatuses.includes(status as Status)) {
    throw new Error("Invalid status value");
  }

  await prisma.contact.update({
    where: { id: contactId },
    data: { status: status as Status },
  });

  revalidatePath("/dashboard/queries");
  revalidatePath("/dashboard");
}