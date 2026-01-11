import React from 'react'
import PageOne from './PageOne'
import Examples from './examples'
import Resume from './Resume'
import ProjectsParent from './ProjectsParent'

const LandingPage = () => {
  return (
    <div className='w-full min-h-screen bg-gray-100'>
      <PageOne />
      <Resume />
      <ProjectsParent />
      <Examples />

    </div>
  )
}

export default LandingPage
