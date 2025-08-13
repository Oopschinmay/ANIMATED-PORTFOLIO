import React from 'react'
import './contact.scss'
import { motion } from 'framer-motion'

const Contact = () => {
  return (
    <div className='contact' id='Contacts'>
      <div className="textContainer">
        <h1>
            Let's work together
        </h1>
        <div className='item'>
          <h2>Mail</h2>
          <span>chinmaymehta80@gmail.com</span>
        </div>
        <div className='item'>
          <h2>Address</h2>
          <span>Pahada, Udaipur</span>
        </div>
        <div className='item'>
          <h2>Phone</h2>
          <span>+91-7014209587</span>
        </div>
      </div>
      <div className="formContainer">
        <form action="">
          <input type="text" required placeholder='Name' />
          <input type="email" required placeholder='Email' />
          <textarea rows={8} placeholder='Message'/>
          <button>Submit</button>
        </form>
      </div>
    </div>
  )
}

export default Contact
