import Title from "../components/Title"
import me from '../assets/me.jpeg'
import { CalendarSync, LetterText, Paintbrush } from "lucide-react";

const aboutSections = [
  {
    id: 1,
    title: "Développeuse Frontend",
    description: "Je suis un développeuse frontend avec une bonne expérience.",
    icon: <LetterText className="text-accent scale-150" />,
  },
  {
    id: 2,
    title: "Développeuse Backend",
    description: "Je maîtrise les bases du développement backend pour créer des APIs robustes.",
    icon: <CalendarSync className="text-accent scale-150" />,
  },
  {
    id: 3,
    title: "Passionnée par l'UI/UX",
    description: "Créer des interfaces utilisateur attrayantes et fonctionnelles est ma priorité.",
    icon: <Paintbrush className="text-accent scale-150" />,
  },
];

const About = () => {
  return (
    <div className=" bg-[#E3ECE6] p-10 mt-8 md:mt-0 " id="about" >
      <Title title="À propos" />
      <div className="flex justify-center p-10 items-start">
        <div
          className="hidden md:block"
        >
          <img
            src={me}
            alt="Profile"
            className="w-84 h-99  object-cover rounded-xl"
          />
        </div>
        <div className="md:ml-4 space-y-4 text-[#9c4141]">
          {aboutSections.map((section) => (
            <div key={section.id} className="flex flex-col md:flex-row items-center bg-[#EFF4F0] p-5 rounded-xl md:w-96 shadow-xl ">
              <div className="mb-2 md:mb-0">
                {section.icon}
              </div>
              <div className="md:ml-4 text-center md:text-left"> 
                <h2 className="text-xl font-bold mb-1">
                   {section.title}
                </h2>
                <p className="text-sm">
                    {section.description}
                   </p>
              </div> 
            </div>
          ))
          }
        </div>
      </div>
    </div>
  )
}

export default About
