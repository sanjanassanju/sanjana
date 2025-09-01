// src/pages/Skills.jsx
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs } from "react-icons/fa";
import { SiTailwindcss } from "react-icons/si";

export default function Skills() {
  const skills = [
    { name: "HTML", icon: <FaHtml5 className="text-orange-500 text-6xl" /> },
    { name: "CSS", icon: <FaCss3Alt className="text-blue-500 text-6xl" /> },
    { name: "JavaScript", icon: <FaJs className="text-yellow-400 text-6xl" /> },
    { name: "React.js", icon: <FaReact className="text-cyan-400 text-6xl" /> },
    { name: "Tailwind CSS", icon: <SiTailwindcss className="text-sky-400 text-6xl" /> },
    { name: "Node.js", icon: <FaNodeJs className="text-green-500 text-6xl" /> },
  ];

  return (
    <section className="min-h-screen bg-gradient-to-r from-indigo-500 via-purple-500 to-indigo-600 text-white body-font flex items-center">
      <div className="container px-5 py-24 mx-auto">
        {/* Heading */}
        <div className="flex flex-col text-center w-full mb-12">
          <h1 className="sm:text-4xl text-3xl font-bold title-font mb-4">
            My <span className="bg-clip-text text-transparent bg-gradient-to-r from-yellow-300 to-pink-300">Skills</span>
          </h1>
          <p className="lg:w-2/3 mx-auto leading-relaxed text-base text-gray-200">
            Here are some of the technologies I work with.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-8 justify-items-center">
          {skills.map((skill, index) => (
            <div key={index} className="flex flex-col items-center">
              <div className="w-24 h-24 flex items-center justify-center rounded-full bg-white/20 shadow-md hover:shadow-xl transition duration-300">
                {skill.icon}
              </div>
              <p className="mt-3 text-sm font-medium text-white">{skill.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
