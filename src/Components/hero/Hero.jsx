import React from 'react'
import './hero.scss'; 
import { animate, stagger } from 'framer-motion';
import { motion } from 'framer-motion';



const Hero = () => {

  const textVariants = {
    initial: {
      x: -500,
      opacity: 0,
    },
    animate: {
      x: 0,
      opacity: 1,
      transition: {
        duration: 1,
        staggerChildren: 0.1,
        },
    },
    scrollButton: {
      opacity: 0,
      y: 10,
      transition: {
        duration: 2,
        repeat: Infinity,
        repeatType: 'reverse'},
    }
  }

  const textSlider = {
    initial: {
      x: 0,
    },
    animate: {
      x: "-220%",
      transition: {
        repeat: Infinity,
        repeatType: 'mirror',
        duration: 20,
        ease: "linear",
        },
    }
  }

  return (
  <div className='hero' id='Homepage'>
    <div className="wrapper">
      <motion.div className="textContainer" variants={textVariants} initial="initial" animate="animate">
        <motion.h2 variants={textVariants}>CHINMAY MEHTA</motion.h2>
        <motion.h1 variants={textVariants}>Frontend, Blockchain & ASP.NET Developer</motion.h1>
        <motion.div className="buttons" variants={textVariants}>
          <motion.button variants={textVariants}>See the latest work</motion.button>
          <motion.button variants={textVariants}>Contact Me</motion.button>
        </motion.div>
        <motion.img variants={textVariants} animate="scrollButton" src="/scroll.png" alt="" />
      </motion.div>
    </div>
    <div className='slidingWrapper'>
      <motion.div className='slidingTextContainer' variants={textSlider} initial="initial" animate="animate">
        Developer, Trader, PPM tools i.e., OnePlan and Monday.com.
      </motion.div>
    </div>
        <div className="imageContainer">
            <img src="/hero.png" alt="" className='selfimg' />
        </div>
  </div>
  )
}

export default Hero
