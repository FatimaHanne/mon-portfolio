import Title from "../components/Title";
import imgCSS from "../assets/techno/css.png";
import imgJS from "../assets/techno/js.png";
import imgREACT from "../assets/techno/react.png";
import imgHTML from "../assets/techno/html.png";
import imgNODE from "../assets/techno/node-js.png";
import imgTAILWIND from "../assets/techno/tailwind.png";
import imgBoostrap5 from "../assets/techno/boostrap5.jpg";
import imgExpress from "../assets/techno/express-js.jpg";
import imgTypeScript from "../assets/techno/typescript.jpg";
// import imgDefarsci from "../assets/techno/defarsci.jpg";
// import imgUcad from "../assets/techno/ucad.png";

const skills = [
  { id: 1, name: "HTML", image: imgHTML },
  { id: 2, name: "CSS", image: imgCSS },
  { id: 3, name: "JavaScript", image: imgJS },
  { id: 4, name: "React", image: imgREACT },
  { id: 5, name: "Boostrap5", image: imgBoostrap5 },
  { id: 6, name: "Node.js", image: imgNODE },
  { id: 7, name: "Express.js", image: imgExpress },
  { id: 8, name: "Tailwind CSS", image: imgTAILWIND },
  { id: 9, name: "TypeScript", image: imgTypeScript },

];

const experiences = [
  {
    id: 1,
    role: "Coach en Développement Web",
    company: "DefarSci (Dakar)",
    period: "Dec 2025 - Présent",
    description: [
      "Encadrement et accompagnement des stagiaires en développement web.",
      "Aide à la compréhension des concepts fondamentaux et à la réalisation de projets pratiques.",
    ],
    // icon: "💼",
  },
  {
    id: 2,
    role: "Stagiaire Développeuse Web",
    company: "DefarSci",
    period: "Juilliet 2025 - Décembre 2025",
    description: [
      "Participation à des projets web et consolidation des compétences acquises durant la formation",
      // "Développement d'interfaces web responsives",
      // "Collaboration avec l'équipe de formation"
    ],
    // icon: "🚀",
  },
  {
    id: 3,
    role: "Apprenante en Développement Web",
    company: "DefarSci",
    period: "Janvier 2024 - Avril 2025",
    description: [
      "Formation intensive et pratique en développement web, axée sur la réalisation de projets concrets.",
      // ""
    ],
    // icon: "📚",
  },
];

export default function Experiences() {
  return (
    <div className="py-16 px-4 max-w-7xl mx-auto" id="experiences" >
      <Title title="Expériences" />
      
      <div className="flex flex-col lg:flex-row gap-12 items-start">
        
        {/* Section Compétences */}
        <div className="lg:w-2/5 w-full">
          <div className="bg-[#E3ECE6] to-[#d4e4d9] p-8 rounded-2xl shadow-xl sticky top-8">
            <h3 className="text-2xl font-bold text-[#9c4141] mb-6 text-center">
              Compétences Techniques
            </h3>
            <div className="grid grid-cols-3 gap-6">
              {skills.map((skill) => (
                <div 
                  key={skill.id} 
                  className="group flex flex-col items-center transition-all duration-300 hover:scale-110"
                >
                  <div className="relative">
                    <div className="absolute inset-0 bg-[#a1baaa] rounded-full blur-md opacity-0 group-hover:opacity-40 transition-opacity duration-300"></div>
                    <div className="relative bg-white rounded-full h-20 w-20 p-3 border-3 border-[#a1baaa] shadow-md group-hover:shadow-xl group-hover:border-[#9c4141] transition-all duration-300">
                      <img 
                        src={skill.image} 
                        alt={skill.name}
                        className="object-contain h-full w-full"
                      />
                    </div>
                  </div>
                  <span className="mt-3 text-xs font-medium text-center text-gray-700 group-hover:text-[#9c4141] transition-colors">
                    {skill.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Section Expériences */}
        <div className="lg:w-3/5 w-full space-y-6">
          <div className="relative">
            {/* Ligne verticale de timeline */}
            <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-[#a1baaa] via-[#9c4141] to-[#a1baaa] hidden md:block"></div>
            
            {experiences.map((experience, index) => (
              <div 
                key={experience.id}
                className="relative mb-8 group"
              >
                {/* Point sur la timeline */}
                <div className="absolute left-6 top-8 w-4 h-4 bg-[#9c4141] rounded-full border-4 border-white shadow-lg transform -translate-x-1/2 hidden md:block group-hover:scale-125 transition-transform duration-300"></div>
                
                {/* Carte d'expérience */}
                <div className="md:ml-16 bg-rom-[#E3ECE6] to-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group-hover:scale-[1.02]">
                  {/* Header coloré */}
                  <div className="bg-[#a1baaa] to-[#9c4141] p-1">
                    <div className="bg-white rounded-t-xl p-6">
                      <div className="flex items-start gap-4">
                        <div className="text-4xl shrink-0 group-hover:scale-110 transition-transform duration-300">
                          {experience.icon}
                        </div>
                        <div className="flex-1">
                          <h4 className="text-xl font-bold text-[#9c4141] mb-1 group-hover:text-[#7d3333] transition-colors">
                            {experience.role}
                          </h4>
                          <p className="text-[#a1baaa] font-semibold text-sm mb-1">
                            {experience.company}
                          </p>
                          <div className="flex items-center gap-2 text-gray-600 text-sm">
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd"/>
                            </svg>
                            <span>{experience.period}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Contenu */}
                  <div className="p-6 pt-4">
                    <ul className="space-y-3">
                      {experience.description.map((desc, idx) => (
                        <li 
                          key={idx} 
                          className="flex items-start gap-3 text-gray-700 text-sm leading-relaxed"
                        >
                          <span className="text-[#9c4141] font-bold mt-1 shrink-0">▸</span>
                          <span>{desc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}