import {motion, useScroll} from 'framer-motion'

const gridContainer = {
                hidden : {opacity : 0},
                show : {opacity: 1, 
                    transition: {
                            staggerChildren: 0.25,
                    },
                },
            
}

const gridValues ={hidden: {opacity: 0}, show:{opacity: 1}}

const Examples = () => {
const {scrollYProgress: CompletionProgress} = useScroll();
 
    return (
        <div className='w-full min-h-screen bg-gray-800 overflow-hidden gap-10'>
            <h1 className='px-10 text-white text-xl'>Framers Motion Example</h1>
            <motion.section 
            variants={gridContainer}
            initial = 'hidden'
            animate = 'show'

            className='grid grid-cols-3 gap-10 p-10'>
                <motion.div variants={gridValues} className='aspect-square rounded-lg flex items-center justify-center bg-gray-600 gap-10' >
                    <motion.div 
                    initial={{opacity:0, y:100}}
                    animate={{opacity:1, y:0}}
                    transition={{duration: 1, delay: 0.2, ease:'easeOut', repeat: Infinity}}
                    className='w-20 h-20 rounded-md bg-white'
                    ></motion.div>
                    <motion.div
                    initial={{opacity:0, y:-100}}
                    animate={{opacity:1, y:0}}
                    transition={{duration: 1, delay: 0.4, ease:'easeOut', repeat: Infinity}}
                    className='w-20 h-20 rounded-full bg-white'
                    ></motion.div>
                </motion.div>
                <motion.div variants={gridValues} className='aspect-square rounded-lg flex items-center justify-center bg-gray-600 gap-10' >
                    <motion.div
                    animate={{
                        scale: [1,1.2,1.2,1],
                        rotate: [0, 90, 90, 0],
                        borderRadius: ["10%", "10%", "50%", "10%"],
                    }}
                    transition={{duration: 5, ease:'easeInOut', repeat: Infinity, repeatDelay: 1}}
                    className='w-1/3 h-1/3 bg-white shadow-xl'
                    ></motion.div>
                </motion.div>
                <motion.div variants={gridValues} className='aspect-square rounded-lg flex items-center justify-center bg-gray-600 gap-10' >
                    <motion.button
                    whileTap={{scale: 1}}
                    whileHover={{scale: 1.2,
                        backgroundColor: "orange",
                        color: "white", 
                    }}
                    transition={{bounceDamping: 10, bounceStiffness: 100}}
                    className='p-2 rounded-md bg-green-300'
                    >
                        Bouncer 
                    </motion.button>
                </motion.div>
                <motion.div variants={gridValues} className='aspect-square rounded-lg flex items-center justify-center bg-gray-600 gap-10' >
                    <motion.div 
                    drag
                    dragConstraints={{
                        top: -125,
                        left: -125,
                        right: 125,
                        bottom: 125,
                    }}  
                    dragTransition={{
                        bounceStiffness: 100,
                        bounceDamping: 10,
                    }}
                    className='w-20 h-20 bg-orange-300 cursor-grab rounded-md text-center'                  
                    >Drag</motion.div>
                </motion.div>
                <motion.div variants={gridValues} className='aspect-square rounded-lg flex items-center justify-center bg-gray-600 gap-10' >
                    <motion.div
                    className='w-40 aspect-square bg-white rounded-md'
                    >
                        <motion.div 
                        style={{scaleY: CompletionProgress}}
                        className='w-full bg-red-300 h-full origin-bottom rounded-md'></motion.div>
                    </motion.div> 
                </motion.div>
                <motion.div variants={gridValues} className='aspect-square rounded-lg bg-gray-600 gap-10 flex items-center justify-center ' >
                    
                </motion.div>
            </motion.section>
        </div>
    )
}
export default Examples;