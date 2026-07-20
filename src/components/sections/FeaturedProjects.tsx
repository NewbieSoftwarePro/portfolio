import { FaGithub } from "react-icons/fa";
import { ExternalLink } from "lucide-react";

type Project = {
  title: string;
  description: string;
  tech: string[];
  github?: string;
  demo?: string;
};

const projects: Project[] = [
  {
    title: "Rice Leaf Disease Detection",
    description:
      "Deep learning system detecting rice leaf diseases using MobileNetV2 transfer learning, 92% accuracy. Presented at IEEE ICOSST 2025 (not published).",
    tech: ["TensorFlow", "Keras", "MobileNetV2", "OpenCV"],
    github: "https://github.com/NewbieSoftwarePro/rice-disease-detection",
  },
  {
    title: "Violence Detection in Videos",
    description:
      "Detects violent activity in video footage using MobileNetV2 + LSTM, 90% accuracy.",
    tech: ["TensorFlow", "Keras", "MobileNetV2", "LSTM", "OpenCV"],
    github: "https://github.com/NewbieSoftwarePro/Violence_detection_in_Videos",
  },
  {
    title: "AI Waste Classification with Robotic Arm",
    description:
      "Computer vision + robotics system: a camera captures a waste image via a Streamlit interface, MobileNetV2 classifies it (plastic/metal/organic), and an Arduino signals a robotic arm to sort it into the correct bin.",
    tech: ["Streamlit", "Python", "TensorFlow/Keras", "MobileNetV2", "Arduino", "Servo Motors"],
    github: "https://github.com/NewbieSoftwarePro/Waste_Classification_with_robotic_arm",
  },
  {
    title: "RAG Research Chatbot",
    description:
      "Retrieval-augmented generation chatbot that answers questions over her own IEEE research paper.",
    tech: ["LangChain", "ChromaDB", "FastAPI"],
    github: "https://github.com/NewbieSoftwarePro/Rag_chatbot",
    demo: "https://newbiesoftwarepro.github.io/Rag_chatbot/",
  },
  {
    title: "Heart Disease Prediction",
    description:
      "Predicts whether a patient has heart disease based on structured clinical data, using a Random Forest classifier, 90% accuracy.",
    tech: ["Python", "Scikit-learn", "Pandas"],
    github: "https://github.com/NewbieSoftwarePro/Heart_disease_prediction",
  },
  {
    title: "Courier Management System",
    description:
      "Role-based desktop application with a normalized MySQL backend supporting admin and courier dashboards. Java Swing GUI enabling non-technical users to manage end-to-end delivery tracking without direct database access.",
    tech: ["Java", "Java Swing", "MySQL"],
  },
];

export default function FeaturedProjects() {
  return (
    <section id="projects" className="py-20 px-4 md:px-8 bg-[#0F172A]">
      <h2 className="text-3xl md:text-4xl font-bold text-center text-[#F8FAFC] mb-16">
        Featured Projects
      </h2>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project) => (
          <div
            key={project.title}
            className="group bg-[#1E293B] rounded-2xl p-6 border border-[#334155] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_24px_rgba(37,99,235,0.35)] hover:border-[#2563EB]"
          >
            <h3 className="text-lg font-semibold text-[#F8FAFC] mb-2">
              {project.title}
            </h3>
            <p className="text-sm text-[#94A3B8] leading-relaxed mb-4">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-2 mb-5">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="text-xs px-2.5 py-1 rounded-full bg-[#0F172A] text-[#38BDF8] border border-[#334155]"
                >
                  {t}
                </span>
              ))}
            </div>

            {(project.github || project.demo) && (
              <div className="flex gap-4 pt-2 border-t border-[#334155]">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm text-[#CBD5E1] hover:text-[#2563EB] transition-colors"
                  >
                    <FaGithub size={16} />
                    GitHub
                  </a>
                )}
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm text-[#CBD5E1] hover:text-[#2563EB] transition-colors"
                  >
                    <ExternalLink size={16} />
                    Live Demo
                  </a>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}