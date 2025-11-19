// components/SkillSet.tsx
const skills = [
    "HTML5", "CSS3", "JavaScript", "TypeScript", "React.js", "Next.js", 
    "Tailwind CSS", "Node.js", "MongoDB", "Git", "Figma", "REST APIs"
  ];
  
  export default function SkillSet() {
    return (
      <section id="skills" className="bg-gray-800 text-white py-10 px-5">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-4xl font-bold mb-6">My Skills</h2>
          <div className="flex flex-wrap justify-center gap-4">
            {skills.map((skill, index) => (
              <span key={index} className="bg-gray-700 px-4 py-2 rounded-lg text-lg font-medium">
                {skill}
              </span>
            ))}
          </div>
        </div>
      </section>
    );
  }
  