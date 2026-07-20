type TimelineEntry = {
  title: string;
  organization: string;
  dates: string;
  description: string;
};

const timelineData: TimelineEntry[] = [
  {
    title: "MERN Stack Intern",
    organization: "Dafi Labs x EmpRadar.ai · Remote",
    dates: "Jul 2026 – Aug 2026 (4 weeks, current)",
    description:
      "Building a full-stack portfolio app with Next.js, Supabase, Prisma, and admin authentication as part of a practical internship program.",
  },
  {
    title: "Software Engineer Intern",
    organization: "Virtual Force · Lahore, Pakistan",
    dates: "Jul 2025 – Sep 2025 (3 months)",
    description:
      "Built and deployed a Student Marks Predictor using Scikit-learn regression served via a Flask REST API, covering the full pipeline from data cleaning to a live prediction endpoint. Developed a Heart Disease Classifier using Pandas-driven EDA and binary classification with feature scaling and model evaluation. Automated data cleaning pipelines handling missing values, duplicates, and feature normalization across 2 real-world datasets. Managed all code via Git with structured branching.",
  },
  {
    title: "BS Computer Science",
    organization: "University of Home Economics · Lahore, Pakistan",
    dates: "2023 – 2027 (Expected)",
    description: "Specializing in AI/ML.",
  },
];

export default function Timeline() {
  return (
    <section id="timeline" className="relative py-20 px-4 md:px-8 bg-[#F8FAFC]">
      <h2 className="text-3xl md:text-4xl font-bold text-center text-[#0F172A] mb-16">
        Experience &amp; Education
      </h2>

      <div className="relative max-w-4xl mx-auto">
        {/* center vertical line */}
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-[#CBD5E1] md:-translate-x-1/2" />

        <div className="space-y-12">
          {timelineData.map((entry, index) => {
            const isRight = index % 2 === 1;
            return (
              <div
                key={entry.title + entry.dates}
                className={`relative flex flex-col md:flex-row items-start md:items-center ${
                  isRight ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* glowing node */}
                <div className="absolute left-4 md:left-1/2 top-2 w-4 h-4 rounded-full bg-[#2563EB] shadow-[0_0_12px_4px_rgba(37,99,235,0.4)] -translate-x-1/2 z-10" />

                {/* spacer for desktop symmetry */}
                <div className="hidden md:block md:w-1/2" />

                {/* card */}
                <div
                  className={`ml-10 md:ml-0 md:w-1/2 ${
                    isRight ? "md:pr-10" : "md:pl-10"
                  }`}
                >
                  <div className="bg-white rounded-2xl shadow-md p-6 border border-[#E2E8F0] hover:shadow-lg transition-shadow">
                    <h3 className="text-lg md:text-xl font-semibold text-[#0F172A]">
                      {entry.title}
                    </h3>
                    <p className="text-sm font-medium text-[#2563EB] mt-1">
                      {entry.organization}
                    </p>
                    <p className="text-xs text-[#64748B] mt-1">{entry.dates}</p>
                    <p className="text-sm text-[#334155] mt-3 leading-relaxed">
                      {entry.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}