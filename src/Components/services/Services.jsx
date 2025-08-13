import React, { useRef } from 'react'
import './services.scss'
import {animate, motion, stagger, useInView} from 'framer-motion'

const variants = {
    initial: {
        x: -500,
        y: 100,
        opacity: 0,
},
animate: {
    x: 0,
    y: 0,
    opacity: 1,
    transition: {
        duration: 1,
        ease: "easeInOut",
        staggerChildren: 0.1,   },
},

}

const Services = () => {


    const ref = useRef()

    const isInView = useInView(ref, {margin: "-100px"})

  return ( <motion.div className='services' variants={variants}
    initial="initial"
//    whileInView="animate"
    ref={ref}
    animate={isInView && "animate"}
   
   >
    <motion.div className='textContainer' variants={variants}>
    <p>I focus on helping your brand grow 
       <br /> and move forward</p>
       <div className='line'></div>
    </motion.div>
    <motion.div className='titleContainer'variants={variants}>
        <div className="title">
            <img src="/people.webp" alt="" />
            <h1><motion.strong whileHover={{color:"orange"}}>Unique</motion.strong> Ideas </h1>
        </div>
        <div className="title">
            <h1><motion.strong whileHover={{color:"orange"}}>For Your</motion.strong> Business </h1>
            <button>WHAT I DO?</button>
        </div>
    </motion.div>
    <motion.div className="listContainer"variants={variants}>
        <motion.div className="box"whileHover={{background:"lightgray", color:"black"}}>
            <h2>Branding</h2>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Iusto corrupti ex accusamus! Laboriosam et tempora nisi quas exercitationem asperiores voluptatum totam, quos, vitae assumenda obcaecati quaerat ex cupiditate autem nesciunt!</p>
            <button>Go</button>
        </motion.div>
        <motion.div className="box"whileHover={{background:"lightgray", color:"black"}}>
            <h2>Branding</h2>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Iusto corrupti ex accusamus! Laboriosam et tempora nisi quas exercitationem asperiores voluptatum totam, quos, vitae assumenda obcaecati quaerat ex cupiditate autem nesciunt!</p>
            <button>Go</button>
        </motion.div>
        <motion.div className="box"whileHover={{background:"lightgray", color:"black"}}>
            <h2>Branding</h2>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Iusto corrupti ex accusamus! Laboriosam et tempora nisi quas exercitationem asperiores voluptatum totam, quos, vitae assumenda obcaecati quaerat ex cupiditate autem nesciunt!</p>
            <button>Go</button>
        </motion.div>
        <motion.div className="box"whileHover={{background:"lightgray", color:"black"}}> 
            <h2>Branding</h2>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Iusto corrupti ex accusamus! Laboriosam et tempora nisi quas exercitationem asperiores voluptatum totam, quos, vitae assumenda obcaecati quaerat ex cupiditate autem nesciunt!</p>
            <button>Go</button>
        </motion.div>
    </motion.div>
    </motion.div>
  );
};

export default Services
