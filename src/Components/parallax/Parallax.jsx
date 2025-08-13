import React, { useRef } from 'react'
import './parallax.scss'
import {motion, useScroll, useTransform} from 'framer-motion'

const Parallax = ({type}) => {

    const ref = useRef()

    const {scrollYProgress} = useScroll({
        target: ref,
        offset: ["start start", "end start"]
    });

    const yText= useTransform(scrollYProgress, [0, 1], ["0%", "60%"])
    const yBg= useTransform(scrollYProgress, [0, 1], ["0%", "100%"])
    const yStars= useTransform(scrollYProgress, [0, 1], ["0%", "50%"])


  return (
    <div className='parallax' 
    style={{background:type==="services" 
        ? "linear-gradient(180deg, #111132, #0c0c1d)" : "linear-gradient(180deg, #111132, #505064)",
    }} >
      <motion.h1 style={{y: yText}}>{type==="services" ? "What I Do?" : "What I Did?"}</motion.h1>
      <motion.div className="mountains"></motion.div>
      <motion.div className="planets"  style={{y: yBg,
        backgroundImage: type==="services" ? "url(/planets.png)" : "url(/sun.png)",
      }} ></motion.div>
      <motion.div className="stars" style={{x: yStars}} ></motion.div>
    </div>
  )
}

export default Parallax
