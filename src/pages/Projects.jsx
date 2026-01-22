import React from 'react'
import Title from '../components/Title';

import ApplicationRecette from '../assets/imgproject/ApplicationRecette.jpeg';
import ApplicationPointage from '../assets/imgproject/ApplicationPointage.png';
import CasaExpérience from '../assets/imgproject/CasaExpérience.png';
import Éditeurtexte from '../assets/imgproject/Éditeurtexte.png';
import FahanneShop from '../assets/imgproject/FahanneShop.jpeg';
import PlatfromeAgricole from '../assets/imgproject/PlatfromeAgricole.png';
import StageFrontend from '../assets/imgproject/StageFrontend.jpeg';
import InstallatinBootstrap from '../assets/imgproject/InstallatinBootstrap.png';
import Figma from '../assets/imgproject/Figma.jpeg';
import { ExternalLink, Github } from 'lucide-react';

const projects = [
    {
        id: 1,
        title: 'CasaExpérience',
        description: 'Site web alliant tourisme, événementiel et solutions digitales, mettant en valeur l’authenticité locale de la Casamance à travers des expériences personnalisées.',
        technologies: ['HTML', 'CSS'],
        // demoLink: '#',
        repoLink: 'https://experience-casa.netlify.app/',
        image: CasaExpérience,
    },
    {
        id: 2,
        title: 'Platfrome Agricole',
        description: "Plateforme agricole IA avec capteurs IoT pour automatiser récolte et déplacements GPS.",
        technologies: ['HTML', 'CSS'],
        // demoLink: '#',
        repoLink: 'https://fatimahanne.github.io/Projet-Agricole/',
        image: PlatfromeAgricole,
    },


    {
        id: 3,
        title: 'Installation Boostrap',
        description: "Ce projet permet de maîtriser rapidement ce framework CSS pour concevoir des interfaces web responsive et modernes.",
        technologies: ['HTML', 'Boostrap'],
        // demoLink: '#',
        repoLink: 'https://fatimahanne.github.io/Projet-Bootstrap/',
        image: InstallatinBootstrap,
    },
    {
        id: 4,
        title: 'Booster Entreprise',
        description: 'Projet "Booster Entreprise" conçu pour maîtriser Bootstrap responsive.Site boostant les entreprises par design optimisé, SEO et outils digitaux (chatbots, paiements).',
        technologies: ['HTML', 'Boostrap'],
        // demoLink: '#',
        repoLink: 'https://fatimahanne.github.io/Fatima/',
        image: Figma,
    },
    {
        id: 5,
        title: 'Site Fahanne_Shop',
        description: 'Fahanne_Shop est un site e-commerce moderne développé pour vendre des vêtements et accessoires en Afrique et ailleurs.',
        technologies: ['REACT', 'Boostrap', 'MySql', 'Node.js', 'JavaScript'],
        // demoLink: '#',
        repoLink: 'https://fahannfront.netlify.app/',
        image: FahanneShop,
    },
    {
        id: 6,
        title: 'Platforme de Stage',
        description: 'La plateforme de Stage facilite la candidature des stagiaires aux offres disponibles via un formulaire simple et intuitif.',
        technologies: ['REACT', 'MySql', 'TailwindCSS', 'Node.js', 'JavaScript'],
        // demoLink: '#',
        repoLink: 'https://stagefront.netlify.app/',
        image: StageFrontend,
    },
    {
        id: 7,
        title: 'Application de Recette',
        description: 'Ce site de recettes de cuisine permet aux utilisateurs de découvrir une large variété de recettes classées par catégories telles que repas, desserts et fast-food.Chaque recette présente des informations détaillées afin d’aider l’utilisateur à préparer facilement le plat de son choix.',
        technologies: ['Html', 'CSS', 'JAVAScript'],
        // demoLink: '#',
        repoLink: 'https://fatimahanne.github.io/Application_de_recette/',
        image: ApplicationRecette,
    },
    {
        id: 8,
        title: 'Application de Pointage',
        description: "L'Application de Pointage est un projet web pour stagiaires et employés gérant entrées/sorties via un pointeur intuitif et sécurisé.",
        technologies: ['REACT', 'Boostrap', 'Firebase'],
        // demoLink: '#',
        repoLink: 'https://pointage-beige.vercel.app/',
        image: ApplicationPointage,
    },
    {
        id: 9,
        title: ' Éditeur de texte',
        description: "L'Éditeur de texte est un projet web interactif permettant de créer, modifier, formater et télécharger du texte en temps réel avec une interface intuitive.",
        technologies: ['HTML', 'CSS', 'JAVAScript'],
        // demoLink: '#',
        repoLink: 'https://fatimahanne.github.io/Editer-texte/',
        image: Éditeurtexte,
    },
];

export default function Projects() {
    return (
        <div className='mt-5' id='projects'>
            <Title title="Mes Projets" />
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch'>
                {projects.map((project) => (
                    <div key={project.id} className='bg-[#E3ECE6] shadow-lg flex flex-col overflow-hidden rounded-xl'>

                        {/* 1. TAILLE IMAGE IDENTIQUE : On fixe la hauteur et le ratio */}
                        <div className='w-full h-48 overflow-hidden p-2'>
                            <img
                                src={project.image}
                                alt={project.title}
                                className='w-full h-full object-cover object-top'
                            />
                        </div>

                        {/* 2. TAILLE TEXTE IDENTIQUE : flex-grow et hauteur minimale */}
                        <div className='p-3 text-[#9c4141] flex flex-col flex-grow'>
                            {/* On fixe une hauteur min/max pour le titre pour éviter les décalages si 1 ou 2 lignes */}
                            <h1 className='font-bold text-lg h-8 overflow-hidden'>
                                {project.title}
                            </h1>

                            {/* On fixe une hauteur pour la description avec un scroll si trop long ou on coupe */}
                            <p className='text-sm leading-relaxed flex-grow line-clamp-5  text-gray-700'>
                                {project.description}
                            </p>
                        </div>
                        <div className='flex flex-wrap gap-2 my-3'>
                            {project.technologies.map((tech, index) => (
                                <span
                                    key={index}
                                    className="inline-flex items-center rounded-full px-3 py-1 text-xs font-medium bg-[#E3ECE6] text-gray-800 mr-2"
                                >
                                    {tech}
                                </span>
                            ))}
                        </div>
                        <div className='flex gap-3 mt-auto'>
                            <a
                                href={project.repoLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className='flex-1 flex items-center justify-center gap-2 bg-[#c16363] text-white py-2.5 px-4 rounded-lg font-medium hover:bg-[#7d3434] transition-colors duration-200'
                            >
                                <Github className='w-4 h-4' />
                                <span className='text-sm'>Voir le projet</span>
                            </a>
                            <a
                                href={project.repoLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className='flex items-center justify-center bg-[#E3ECE6] text-[#9c4141] py-2.5 px-4 rounded-lg hover:bg-[#c2d6c9] transition-colors duration-200'
                            >
                                <ExternalLink className='w-4 h-4' />
                            </a>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}