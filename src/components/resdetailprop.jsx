import React from 'react'


const Resdetail = ({datefrom, dateto, organization, program, host, skill}) => {
  return (
    <div>
      
      <div className='text-gray-400 mb-4'>
        <h1>{datefrom}{dateto}</h1>
        <h1 className='font-semibold'>{organization}</h1>
        <h1 className='font-semibold'>{host}</h1>
        <h1>{program}</h1>
        <h1>{skill}</h1>
      </div>
    </div>
  )
}

export default Resdetail
