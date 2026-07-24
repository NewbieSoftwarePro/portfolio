"use client";

import { useState, useTransition } from "react";
import { updateContactStatus } from "@/app/dashboard/queries/actions";

const statusOptions = ["Pending", "Done", "Completed", "Resolved"];

const statusColors: Record<string, string> = {
  Pending: "bg-[#FEF3C7] text-[#92400E]",
  Done: "bg-[#DBEAFE] text-[#1E40AF]",
  Completed: "bg-[#D1FAE5] text-[#065F46]",
  Resolved: "bg-[#D1FAE5] text-[#065F46]",
};

export default function StatusSelect({
  contactId,
  currentStatus,
}: {
  contactId: string;
  currentStatus: string;
}) {
  const [status, setStatus] = useState(currentStatus);
  const [isPending, startTransition] = useTransition();

  const handleChange = (newStatus: string) => {
    setStatus(newStatus); // optimistic update
    startTransition(async () => {
      try {
        await updateContactStatus(contactId, newStatus);
      } catch (error) {
        console.error("Failed to update status:", error);
        setStatus(currentStatus); // revert on failure
      }
    });
  };

  return (
    <select
      value={status}
      disabled={isPending}
      onChange={(e) => handleChange(e.target.value)}
      className={`text-xs px-2.5 py-1.5 rounded-full border-none outline-none cursor-pointer disabled:opacity-60 ${
        statusColors[status] ?? "bg-[#F1F5F9] text-[#334155]"
      }`}
    >
      {statusOptions.map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>
  );
}