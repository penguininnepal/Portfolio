import React from 'react'
import ProjectsCard from './ProjectsCard'

import LugaNepal from '../assets/LugaNepal.png'
import HealthSyno from '../assets/HealthSyno.png'
const ProjectsParent = () => {
    const Projects = [
        {
            Title : 'Luga-Nepal',
            Date : 'Dec 2025',
            GitLink : 'https://github.com/penguininnepal/Luga-Nepal',
            Demo: 'https://luganepal.vercel.app/',
            embedProjectLink: 'https://luganepal.vercel.app/',
            projectSS: LugaNepal,
            projectScreenShot: 'LugaNepal LandingPage' ,
            ProjectDescription : 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industrys standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, ',
            Tools : ['React', 'JavaScript', 'TailwindCss', 'TypeScript'],
        },
        {
            Title : 'HealthSyno',
            Date : 'Feb 2025',
            Demo : 'https://ums-demo.healthsyno.com',
            embedProjectLink: 'https://ums-demo.healthsyno.com',
            projectSS: HealthSyno,
            projectScreenShot: 'HealthSyno',
            ProjectDescription : 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industrys standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, ',
            Tools : 'tailwindcss',
        },
        {
            Title : 'JanaAwaz',
            Date : 'Feb 2025',
            GitLink : 'https://github.com/penguininnepal/JanaAwaz_E-Gov',
            embedProjectLink: '',
            projectSS: '',
            projectScreenShot: 'JanaAwaz Project',
            ProjectDescription : 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industrys standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, ',
            Tools : 'tailwindcss',
        }, 
        {
            Title : 'CickME',
            Date : 'Feb 2025',
            GitLink : 'https://github.com/penguininnepal/ClickME',
            Demo: 'https://click-me-lake.vercel.app/',
            embedProjectLink: 'https://click-me-lake.vercel.app/',
            projectSS: '',
            projectScreenShot: 'ClickME Project',
            ProjectDescription : 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industrys standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, ',
            Tools : 'tailwindcss',
        },
    ]
  return (
    <div className='w-full min-h-screen bg-gray-800 px-32 py-10'>
        <div className=' text-2xl font-semibold mb-4'>
            <h1>My Projects</h1>
        </div>
        <div className=' grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 '>
            {Projects.map((project) => 
            (<ProjectsCard 
                key={project.Title}
                Title={project.Title}
                Date={project.Date}
                GitLink={project.GitLink}
                Demo={project.Demo}
                embedProjectLink={project.embedProjectLink}
                projectSS={project.projectSS}
                projectScreenShot={project.projectScreenShot}
                ProjectDescription={project.ProjectDescription}
                Tools={project.Tools}
                />
            )
            )}
        </div>
    </div>
  )
}

export default ProjectsParent
