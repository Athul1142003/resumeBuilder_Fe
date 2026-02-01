import React from 'react'
import { IoMdMail } from "react-icons/io";
import { IoPhonePortrait } from "react-icons/io5";
import { FaWhatsapp } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
const Footer = () => {
  return (
    <>

    <div className='bg-primary mt-3' style={{display:'flex', flexDirection:'column',gap:'2rem',padding:'1rem'}}>
        <h3 className='text-light text-center'>Contact Us</h3>
        <div className='d-flex justify-content-center text-light'>
            <IoMdMail className='me-2' style={{fontSize:'30px'}} />
            <h4>rbuilder@gmail.com</h4>
        </div>
        <div className='d-flex justify-content-center text-light'>
            <IoPhonePortrait className='me-2' style={{fontSize:'30px'}} />
            <h4>989898989898</h4>
        </div>
        <h3 className='text-center text-light '>Connect with Us</h3>
        <div className='d-flex justify-content-center text-light gap-3'>
            <FaWhatsapp  style={{fontSize:'30px'}} />
            <FaInstagram style={{fontSize:'30px'}} />
            <FaLinkedin  style={{fontSize:'30px'}} />
        </div>

        <h2 className='text-center text-light mt-4 pb-5'>Designed and build with ❤️ using react</h2>

    </div>
    
    
    </>
  )
}

export default Footer