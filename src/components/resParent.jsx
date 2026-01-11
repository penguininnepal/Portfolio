import React from 'react'
import Resdetail from './resdetailprop'

const ResParent = ({resdata}) => {

  return (
    <div>
      {resdata.map((resume) =>
        (<Resdetail
            key={resume.index}
            datefrom={resume.datefrom}
            dateto={resume.dateto}
            organization={resume.organization}
            host={resume.host}
            program={resume.program}
            skill={resume.skill}
            />
        )
    )}
    </div>
  )
}

export default ResParent
