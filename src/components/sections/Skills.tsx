import {
  Code2,
  BrainCircuit,
  Sparkles,
  BarChart3,
  Server,
  Database,
  Wrench,
} from "lucide-react";

type SkillGroup = {
  category: string;
  icon: React.ElementType;
  skills: { name: string; learning?: boolean }[];
};

const skillGroups: SkillGroup[] = [
  {
    category: "Languages",
    icon: Code2,
    skills: [{ name: "Python" }, { name: "Java" }, { name: "C++" }],
  },
  {
    category: "AI / ML / GenAI",
    icon: BrainCircuit,
    skills: [
      { name: "TensorFlow" },
      { name: "Keras" },
      { name: "MobileNetV2" },
      { name: "CNN" },
      { name: "LSTM" },
      { name: "Transfer Learning" },
      { name: "OpenCV" },
      { name: "Scikit-learn" },
      { name: "LangChain", learning: true },
      { name: "Pinecone", learning: true },
      { name: "Weaviate", learning: true },
      { name: "FastAPI" },
    ],
  },
  {
    category: "LLM & GenAI APIs",
    icon: Sparkles,
    skills: [
      { name: "Claude API" },
      { name: "OpenAI API" },
      { name: "Prompt Engineering" },
      { name: "Iterative Prompting" },
      { name: "RAG Pipelines" },
      { name: "LangGraph", learning: true },
    ],
  },
  {
    category: "Data Analysis",
    icon: BarChart3,
    skills: [
      { name: "Pandas" },
      { name: "NumPy" },
      { name: "Matplotlib" },
      { name: "EDA" },
      { name: "Data Visualization" },
      { name: "Data Cleaning" },
    ],
  },
  {
    category: "Deployment & Backend",
    icon: Server,
    skills: [
      { name: "Flask" },
      { name: "Streamlit" },
      { name: "Gradio" },
      { name: "REST APIs" },
      { name: "FastAPI" },
    ],
  },
  {
    category: "Databases",
    icon: Database,
    skills: [{ name: "MySQL" }, { name: "SQL Server" }, { name: "SQLAlchemy" }],
  },
  {
    category: "Tools & DevOps",
    icon: Wrench,
    skills: [
      { name: "Git" },
      { name: "GitHub" },
      { name: "Jupyter Notebook" },
      { name: "VS Code" },
      { name: "Arduino" },
      { name: "MS Excel" },
      { name: "Docker", learning: true },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 px-4 md:px-8 bg-[#F8FAFC]">
      <h2 className="text-3xl md:text-4xl font-bold text-center text-[#0F172A] mb-4">
        My Skills
      </h2>
      <p className="text-center text-sm text-[#64748B] mb-16">
        <span className="inline-block w-2 h-2 rounded-full bg-[#8B5CF6] mr-1.5 align-middle" />
        marked skills are currently being learned / built up
      </p>

      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {skillGroups.map((group) => {
          const Icon = group.icon;
          return (
            <div
              key={group.category}
              className="bg-white rounded-2xl p-6 border border-[#E2E8F0] hover:-translate-y-1 hover:shadow-[0_0_20px_rgba(37,99,235,0.15)] hover:border-[#2563EB] transition-all duration-300"
            >
              <div className="flex items-center gap-2 mb-4">
                <Icon size={20} className="text-[#2563EB]" />
                <h3 className="text-base font-semibold text-[#0F172A]">
                  {group.category}
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill.name}
                    className={`text-xs px-2.5 py-1 rounded-full border flex items-center gap-1 ${
                      skill.learning
                        ? "bg-[#F5F3FF] text-[#7C3AED] border-[#DDD6FE]"
                        : "bg-[#EFF6FF] text-[#1D4ED8] border-[#BFDBFE]"
                    }`}
                  >
                    {skill.learning && (
                      <span className="w-1.5 h-1.5 rounded-full bg-[#8B5CF6]" />
                    )}
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}