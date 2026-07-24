import { prisma } from "@/lib/prisma";

export default async function DashboardPage() {
  const [total, pending, resolved, recentContacts] = await Promise.all([
    prisma.contact.count(),
    prisma.contact.count({ where: { status: "Pending" } }),
    prisma.contact.count({
      where: { status: { in: ["Done", "Completed", "Resolved"] } },
    }),
    prisma.contact.findMany({
      orderBy: { createdAt: "desc" },
      take: 5,
    }),
  ]);

  const stats = [
    { label: "Total Contacts", value: total },
    { label: "Pending Queries", value: pending },
    { label: "Resolved Queries", value: resolved },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-[#0F172A] mb-8">Dashboard</h1>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="bg-white rounded-2xl p-6 border border-[#E2E8F0]"
          >
            <p className="text-sm text-[#64748B] mb-2">{stat.label}</p>
            <p className="text-3xl font-bold text-[#0F172A]">{stat.value}</p>
          </div>
        ))}
      </div>

      <h2 className="text-lg font-semibold text-[#0F172A] mb-4">
        Recent Contacts
      </h2>
      <div className="bg-white rounded-2xl border border-[#E2E8F0] overflow-hidden">
        {recentContacts.length === 0 ? (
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
                <th className="px-6 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {recentContacts.map((contact) => (
                <tr key={contact.id} className="border-t border-[#E2E8F0]">
                  <td className="px-6 py-3 text-[#0F172A]">{contact.name}</td>
                  <td className="px-6 py-3 text-[#64748B]">
                    {contact.email}
                  </td>
                  <td className="px-6 py-3 text-[#64748B]">
                    {contact.subject}
                  </td>
                  <td className="px-6 py-3">
                    <span className="px-2.5 py-1 rounded-full text-xs bg-[#EFF6FF] text-[#1D4ED8]">
                      {contact.status}
                    </span>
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