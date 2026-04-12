import AvatarCanvas from "./Avatar";

export default function About() {
  return (
    <section id="about" className="py-20 px-6 bg-black">
      
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12">

        {/* LEFT - SMALL AVATAR */}
        <div className="w-[220px] h-[220px] md:w-[260px] md:h-[260px]">
          <AvatarCanvas small />
        </div>

        {/* RIGHT - TEXT CONTENT */}
        <div className="text-center md:text-left space-y-6">

          <h2 className="text-4xl font-bold text-white">
            About Me
          </h2>

          <p className="text-gray-400 text-lg leading-relaxed">
            I'm Selvam, a passionate MERN Stack Developer who loves building modern, 
            responsive, and user-friendly web applications. I enjoy turning ideas into 
            real-world projects using clean and efficient code.
          </p>

          <p className="text-gray-400 text-lg leading-relaxed">
            I specialize in React, Node.js, MongoDB, and Express, and I'm always 
            exploring new technologies to improve my skills and stay updated with 
            industry trends.
          </p>

          {/* SKILLS TAGS */}
          <div className="flex flex-wrap gap-3 justify-center md:justify-start">
            {["React", "Node.js", "MongoDB", "Express", "JavaScript", "Tailwind"].map((skill) => (
              <span 
                key={skill}
                className="px-4 py-2 bg-gray-800 text-sm rounded-xl text-blue-400"
              >
                {skill}
              </span>
            ))}
          </div>

          {/* BUTTON */}
          <div>
            <a 
              href="#contact"
              className="inline-block mt-4 px-6 py-3 bg-blue-500 hover:bg-blue-600 rounded-xl transition"
            >
              Contact Me
            </a>
          </div>

        </div>

      </div>

    </section>
  );
}