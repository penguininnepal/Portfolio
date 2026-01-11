import {motion} from 'framer-motion'; 
import TypeWriterText from './TypeWriterText';
import ProjectsCard from './ProjectsCard';

import ME from '../assets/ME.jpg';

const Connectwithme = ({social, link, hreflink}) => {
  return (
    <div>
       <span className='text-[#6ee7b7]'>const</span>
                  <span className='mx-0.5 sm:mx-1 text-[#38bdf8]'>{social}</span>
                  <span className='text-[#cbd5e1]'> = </span>
                  <a href={hreflink} className='no-underline group max-w-full min-w-0'>
                  <span className='text-[#facc15]'>
                    "
                    <span className='break-all underline underline-offset-2 group-hover:text-yellow-400 duration-200'>{link}</span> 
                    "
                  </span>
                  </a>
    </div>
  )
}


const PageOne = () => {
  

  
    return (
        <motion.div 
    
    className="relative w-full h-screen bg-black text-white overflow-hidden">
        <motion.section
        initial={{ opacity: 0, filter: 'blur(30px)' }}
        animate={{ opacity: 1, filter: 'blur(0px)' }}
        transition={{ duration: 6, ease: 'easeOut', type: 'spring', stiffness: 100, delay: 0.8 }}
        className="flex items-center justify-center w-full h-screen"
      >
        <motion.div
        initial={{opacity:0, cale:0}}
        animate={{opacity:1, scale:5}}
        transition={{duration: 1.5, delay: 1.5}}
        className='w-[500px] h-[500px] bg-gray-600 rounded-full absolute right-50 top-40 bg-gradient-to-b from-gray-300 to-gray-900  z-0 ' 
        >
        </motion.div>

        <motion.div
          animate={{ x: -620, scale: 0.3 }}
          transition={{ duration: 1.5, ease: 'easeInOut', delay: 2, type: 'tween', stiffness: 100, damping: 10 }}
        >
          <h1 className='uppercase font-bold lg:text-[200px] sm:text-6xl md:text-9xl font-jersey-10-regular text-shadow-2xl'>P</h1>
        </motion.div>

        <motion.div
          animate={{ x: 620, scale: 0.3 }}
          transition={{ duration: 1.5, ease: 'easeInOut', delay: 2, type: 'tween', stiffness: 100, damping: 10 }}
        >
          <h1 className='uppercase font-bold lg:text-[200px] sm:text-6xl md:text-9xl font-jersey-10-regular text-shadow-2xl'>R</h1>
        </motion.div>
        


      <div className='w-full min-h-screen absolute z-10 text-xl flex items-center p-32 '>
      <div className='flex flex-col space-y-6 w-3/5'>
        <div>
            <h1>Hi, I'm</h1>
            <div className='py-4 text-2xl xs:text-4xl sm:test-5xl md:text-7xl lg:text-8xl font-bold font-marcellus bg-yellow-600 bg-clip-text text-transparent frop-shadow-xm'>
                <h1>Prajjwal</h1>
                <h1>Rana Magar</h1>
            </div>
        </div>
        <div className=''>
            <TypeWriterText />
        </div>
        <div>
            <p className=''>
                Lorem ipsum dolor sit amet consectetur, adipisicing elit. Doloremque quas excepturi
                 beatae fugiat nemo vitae nisi ex officia inventore cumque repellendus minima, 
                 explicabo laudantium, laboriosam temporibus. Architecto quae ab quisquam.
            </p>
        </div>
        <div className='w-full pt-4 '>
            <div className='flex flex-col gap-2 items-start text-xs sm:text-[15px] bg-[#19202c]  rounded-lg p-3 sm:p-4 rounded-md w-full max-w-full break-all'>
                <span className='text-[#94a3b8]'> // Let's connect</span>
                <Connectwithme social='github' link='https://github.com/penguininnepal' hreflink='https://github.com/penguininnepal'  />
                <Connectwithme social='linkedin' link='https://www.linkedin.com/in/prajjwal-rana/' hreflink='https://www.linkedin.com/in/prajjwal-rana/' />
                <Connectwithme social='mail' link='prazu6@gmail.com'  />
                <Connectwithme social='insta' link='https://www.instagram.com/prajjwalmagar_/' hreflink='https://www.instagram.com/prajjwalmagar_/' />
            </div>
        </div>
      </div>
      <div className='w-2/5 flex justify-center'>
        <div className='h-140 w-90 rounded-full bg-white relative overflow-hidden flex items-end justify-center'>
           <img src={ME} alt='3D_ME' className="w-full h-full object-cover"/>
        </div>
      </div>
    </div>
      </motion.section> 

      
      
      
    </motion.div>
    );
};

export default PageOne;