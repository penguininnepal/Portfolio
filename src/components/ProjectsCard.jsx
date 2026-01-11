import {FontAwesomeIcon} from '@fortawesome/react-fontawesome'
import {faGithub} from '@fortawesome/free-brands-svg-icons'
import React from 'react'
import { useState } from 'react'

const ProjectsCard = ({Title, Date, GitLink, ProjectDescription, Tools, Demo, embedProjectLink, projectSS, projectScreenShot}) => {
  const [showPage, setShowPage] = useState(false)
  return (
    <div className=''>
      <div className='w-full min-h-[500px] bg-gray-500 rounded-md'>
        <div className='w-full h-[200px] bg-white' onClick={() => embedProjectLink && projectSS ? setShowPage(!showPage) : null}>
          {showPage && embedProjectLink ? (
            <iframe src={embedProjectLink} className="w-full h-full" />
          ) : projectSS ? (
            <img src={projectSS} alt={projectScreenShot} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gray-200 text-gray-500">
              No preview available
            </div>
          )}
        </div>

        <div className='px-3 py-3 space-y-5'>
            <div className='flex justify-between items-center'>
                <div className='items-left'>
                    <h1 className='font-semibold text-xl'>{Title}</h1>
                    <p className='text-sm'>{Date}</p>
                </div>
                <div className='flex gap-2'>
                  {GitLink && ( 
                  <a href={GitLink} target="_blank" rel="noopener noreferrer">
                  <div className="cursor-pointer">
                    <FontAwesomeIcon
                      icon={faGithub}
                      size="xl"
                      style={{ color: "#000000" }}
                    />
                  </div>
                </a>
                )}
                {Demo && (
                  <a href={Demo} target="_blank" rel="noopener noreferrer">
                  <button className="px-2 py-1 rounded-md bg-blue-500 text-white text-2sm hover:bg-blue-600 cursor-pointer">
                    Demo
                  </button>
                  </a>
                )}
                </div>
            </div>

            <div>
              <p className='line-clamp-5'>{ProjectDescription}</p>
            </div>
        </div>
        <div className=' w-full flex gap-4 items-center justify-start flex-wrap px-3 pb-3'>
          {Array.isArray(Tools) ? 
          Tools.map((tool, index) =>
          (<span key={index} className='px-3 py-1 rounded-full bg-blue-300 text-sm text-black text-semibold hover:text-blue-600 hover:text-underline'>{tool}</span>)
          ) : (<span className='px-3 py-1 rounded-full bg-blue-300 text-sm text-black text-semibold hover:text-blue-600 hover:text-underline'>
                {Tools}
                </span>
            )}
        </div>
      </div>
    </div>
  )
}

export default ProjectsCard



