import { Container } from "lucide-react";

const Footer = () => {
    return (
        <footer className="bg-[#E3ECE6] text-gray-300 p-10 mt-16">
            <div className="max-w-6xl mx-auto px-4 text-center">
                <a href="#" className="flex justify-center mb-4 items-center font-bold gap-1 text-3xl md:text-xl text-[#9c3e3e]">
                    <Container className="w-10 h-10" />
                    Fatima<span className="text-[#5C1A33]"> Gano</span>
                </a>
                <p className="text-sm mb-4 text-gray-600">
                    Développeuse Full Stack JavaScript
                </p>

                <p className="text-xs text-gray-500">
                    © {new Date().getFullYear()} - Tous droits réservés.
                </p>

            </div>
        </footer>
    );
};

export default Footer;
