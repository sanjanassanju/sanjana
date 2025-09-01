// src/pages/About.jsx
export default function About() {
  return (
    <section className="min-h-screen bg-gradient-to-r from-indigo-500 via-purple-500 to-indigo-600 text-white body-font flex items-center">
      <div className="container mx-auto flex px-5 py-24 flex-col items-center">
        
        {/* CONTENT */}
        <div className="lg:w-2/3 flex flex-col items-center text-center">
          <h1 className="title-font sm:text-4xl text-3xl mb-4 font-bold">
            About <span className="bg-clip-text text-transparent bg-gradient-to-r from-yellow-300 to-pink-300">Me</span>
          </h1>
          <p className="mb-6 leading-relaxed text-lg max-w-2xl">
            Hi, I’m <span className="font-semibold text-yellow-200">Sanjana</span> 👋  
            I’m a passionate web developer who loves building modern, responsive, 
            and creative web applications. My focus is on writing clean, efficient, 
            and maintainable code while delivering seamless user experiences.
          </p>
          <p className="leading-relaxed text-lg max-w-2xl">
            I enjoy working with technologies like 
            <span className="font-semibold text-pink-200"> React, Tailwind CSS, and Node.js</span>.  
            Always curious and eager to learn new things 🚀.
          </p>
        </div>
      </div>
    </section>
  );
}
