import { Github, Mail, Phone } from 'lucide-react'
import React from 'react'
import Resdetail from './resdetailprop'
import ResParent from './resParent'

const Resume = () => {
  return (
    <div className='w-full min-h-screen bg-gray-700'>
        <div className='p-10  h-screen gap-10 flex'>
            <section className='w-1/3 space-y-10 bg-gray-500 px-6 py-6' >
                <div className=''><h1 className='text-4xl font-semibold uppercase '>Resume</h1></div>
                <div className='flex items-center justify-center h-2/3'>
                    <img src='' alt='My image' 
                    className='bg-gray-400 h-1/2 w-1/2'
                    />
                </div>
                <div className='space-y-10 pb-6'>
                    <div>
                        <h1 className='uppercase text-xl font-semibold'>Prajjwal Rana Magar</h1>
                    </div>
                    <div className='flex gap-10'>
                        <h1><Mail /> prazu6@gmail.com</h1>
                        <h1><Phone /> ph: 9819146078</h1>
                        <h1><Github />  Github</h1>
                    </div>
                </div>
            </section>

            <section className='w-2/3 h-full border border-green-400 flex'>
                <div className='w-3/5 h-full'>
                        
                    <div className='h-1/4 border border-blue-200  p-4 flex flex-col items-start'>
                        <div className='mb-3 bg-gray-600 rounded-full py-1 px-3'>
                            <h1 className='text-xl font-semibold '>Education</h1>
                        </div>
                        <div className='grid grid-cols-2'>
                            <div>
                            <ResParent
                            resdata= {
                            [{
                                datefrom: '2019 - ',
                                dateto: '2022',
                                organization: 'Kaski Modernized Academy',
                                program: 'NEB',
                                }
                                ]
                            }
                            
                        /></div>
                        <div>
                        <ResParent
                            resdata= {
                            [{
                                datefrom: '2022 - ',
                                dateto: '2026',
                                organization: 'Academia International College',
                                program: 'BSc. CSIT',

                                }
                                ]
                            }
                            
                        />
                        </div>
                        </div>
                    </div>
                    <div className='h-3/4 border border-blue-200 p-4 flex flex-col items-start'>
                        <div className='mb-3 bg-gray-600 rounded-full py-1 px-3'>
                            <h1 className='text-xl font-semibold'>Experience</h1>
                        </div>
                        <ResParent
                            resdata={[
                            {
                                datefrom: 'Jan 2023 - ',
                                dateto: 'Dec 2025',
                                organization: 'College Info Nepal Pvt. Ltd.',
                                host: 'Designer',
                                program: 'Graphic Designer/ Social Media Handler',
                            },
                            {
                                datefrom: 'Nov 2025 - ',
                                dateto: 'Present',
                                organization: 'Square Labs Pvt. Ltd.',
                                host: '(intern)',
                                program: 'Frontend Web Development',
                            }
                        ]} />
                        
                    </div>
                </div>
                
                <div className='w-2/5 h-full'>
                    <div className='flex h-2/5'>
                        <div className='h-full w-1/2 border border-blue-200  p-4 flex flex-col items-center'>
                            <div className='mb-3 bg-gray-600 rounded-full py-1 px-3'>
                                <h1 className='text-xl font-semibold '>Skills</h1>
                            </div>
                            <div className='text-center flex flex-col text-gray-400 '>
                                <h1>React</h1>
                                <h1>JavaScript</h1>
                                <h1>TailwindCSS</h1>
                                <h1>TypeScript</h1>
                                <h1>Motion React</h1>
                            </div>
                        </div>
                        <div className='h-full w-1/2  border border-blue-200  p-4 flex flex-col items-center'>
                            <div className='mb-3 bg-gray-600 rounded-full py-1 px-3'>
                                <h1 className='text-xl font-semibold'>Softwares</h1>
                            </div>
                            <div className='text-center flex flex-col text-gray-400 '>
                                <h1>Illustrator</h1>
                                <h1>Figma</h1>
                                <h1>After Effect</h1>
                                <h1>TypeScript</h1>
                                <h1>Framer Motion</h1>
                            </div>
                        </div>
                    </div>
                    <div className='w-full h-3/5  border border-blue-200  p-4 flex flex-col items-start'>
                            <div className='mb-3 bg-gray-600 rounded-full py-1 px-3'>
                                <h1 className='text-xl font-semibold'>Achievments</h1>
                            </div>
                            <ResParent
                            resdata={[
                            {
                                datefrom: 'Jan 2025 - ',
                                dateto: 'April 2025',
                                organization: 'Academia Internatinal College ',
                                host: 'Skill Shikshya',
                                program: 'MERN',
                            }
                        ]} />
                    </div>
                </div>
                
            </section>
        </div>

    </div>
  )
}

export default Resume
