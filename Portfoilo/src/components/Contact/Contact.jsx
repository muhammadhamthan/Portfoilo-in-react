import React from 'react'
import {Element} from 'react-scroll';
import IconButton from '@mui/material/IconButton';
import './Contact.css';

import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import LinkedInIcon from '@mui/icons-material/LinkedIn';

const Contact = () => {
  return (
    <Element className="contact" name="Contact">
        <h1>Contact</h1>
        <div className="contact__container">
            <p>
                Email: <span>muhammadhamthan660@gmail.com</span>
            </p>
             <p>
                Github URL: <span>github.com/muhammadhamthan</span>
            </p>
            <div className="contact__icons">
                <a href="www.google.com">
                    <IconButton>
                        <LinkedInIcon /> 
                    </IconButton>
                </a>
                <a href="www.google.com">
                    <IconButton>
                        <FacebookIcon /> 
                    </IconButton>
                </a>
                <a href="www.google.com">
                    <IconButton>
                        <InstagramIcon /> 
                    </IconButton>
                </a>
            </div>
        </div>
    </Element>
  )
}

export default Contact