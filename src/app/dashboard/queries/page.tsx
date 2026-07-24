import { prisma } from "@/lib/prisma";
import StatusSelect from "@/components/dashboard/StatusSelect";

export default async function QueriesPage() {
  const contacts = await prisma.contact.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <h1 className="text-2xl font-bold text-[#0F172A] mb-8">
        Contact Queries
      </h1>

      <div className="bg-white rounded-2xl border border-[#E2E8F0] overflow-hidden">
        {contacts.length === 0 ? (
          <p className="p-6 text-sm text-[#64748B]">
            No contact submissions yet.
          </p>
        ) : (
          <table className="w-full text-sm">
            <thead className="bg-[#F8FAFC] text-[#64748B] text-left">
              <tr>
                <th className="px-6 py-3 font-medium">Name</th>
                <th className="px-6 py-3 font-medium">Email</th>
                <th className="px-6 py-3 font-medium">Subject</th>
                <th className="px-6 py-3 font-medium">Message</th>
                <th className="px-6 py-3 font-medium">Submitted</th>
                <th className="px-6 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {contacts.map((contact) => (
                <tr key={contact.id} className="border-t border-[#E2E8F0]">
                  <td className="px-6 py-3 text-[#0F172A] whitespace-nowrap">
                    {contact.name}
                  </td>
                  <td className="px-6 py-3 text-[#64748B]">
                    {contact.email}
                  </td>
                  <td className="px-6 py-3 text-[#64748B]">
                    {contact.subject}
                  </td>
                  <td className="px-6 py-3 text-[#64748B] max-w-xs truncate">
                    {contact.message}
                  </td>
                  <td className="px-6 py-3 text-[#64748B] whitespace-nowrap">
                    {contact.createdAt.toLocaleDateString()}
                  </td>
                  <td className="px-6 py-3">
                    <StatusSelect
                      contactId={contact.id}
                      currentStatus={contact.status}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}