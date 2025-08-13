import React from 'react'
import './portfolio.scss'
import {useRef} from 'react'
import {motion, useScroll, useSpring, useTransform} from 'framer-motion'   

const items = [
  {
    id: 1,
    title: "Textlyze",
    img: "https://images.pexels.com/photos/5125366/pexels-photo-5125366.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    desc: "lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, voluptatibus.",
  },
  {
    id: 2,
    title: "Blockchain Lottery System",
    img: "https://images.pexels.com/photos/730564/pexels-photo-730564.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    desc: "lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, voluptatibus.",
  },
  {
    id: 3,
    title: "News App",
    img: "https://images.pexels.com/photos/4057663/pexels-photo-4057663.jpeg",
    desc: "lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, voluptatibus.",
  },
  {
    id: 3,
    title: "Minor Projects",
    img: "https://images.pexels.com/photos/270408/pexels-photo-270408.jpeg",
    desc: "lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, voluptatibus.",
  },
]

const Single = ({item}) => {
  const ref = useRef();
  const {scrollYProgress} = useScroll({
    target: ref,
  });

  const y = useTransform(scrollYProgress, [0, 1], [-200, 200]);

  return (
    <section >
      <div className="container">
        <div className="wrapper">
        <div className="imgContainer" ref={ref}>
            <img src={item.img} alt="" />
        </div>
        <motion.div className="textContainer" style={{y}} >
          <h2>{item.title}</h2>
          <p>{item.desc}</p>
          <button>See Demo</button>
        </motion.div>
        </div>
      </div>
    </section> );
};

const Portfolio = () => {

  const ref = useRef();

  const {scrollYProgress} = useScroll({
    target: ref,
    offset: ["end end", "start start"]
  });

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
  });

  return (<>
    <div className='portfolio' ref={ref} >
      <div className="progress">
        <h1>Featured Works</h1>
        <motion.div style={{scaleX}} className="progressbar"></motion.div>
      </div>
      {items.map((item => (
        <Single item={item} key={item.id} />
      )))}
    </div>
    </>
  )
}

export default Portfolio
