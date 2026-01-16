import React from 'react'
import {Element} from 'react-scroll';
import image1 from '../../assets/image1.jpg'
import './SkillContainer.css'
import LinearProgress from '@mui/material/LinearProgress';
const SkillContainer = () => {
  return (
    <Element className="skillcontainer" id="Skills">
        <div className="skillcontainer__image">
            <img src={image1} alt="image" />
        </div>    
        <div className="skillcontainer__text">
            <h2>SKILLSETS</h2>
            <div className="skillcontainer__skillset">
                <h5>Python</h5>
                <div className="skillcontainer__slider skillcontainer__slider1">
                    <LinearProgress variant="determinate" value={90}/>
                </div>
            </div>
            <div className="skillcontainer__skillset">
                <h5>React</h5>
                <div className="skillcontainer__slider skillcontainer__slider2">
                    <LinearProgress variant="determinate" value={80}/>
                </div>
            </div>
            <div className="skillcontainer__skillset">
                <h5>Node.js</h5>
                <div className="skillcontainer__slider skillcontainer__slider3">
                    <LinearProgress variant="determinate" value={72}/>
                </div>
            </div>
            <div className="skillcontainer__skillset">
                <h5>Java</h5>
                <div className="skillcontainer__slider skillcontainer__slider4">
                    <LinearProgress variant="determinate" value={60}/>
                </div>
            </div>
            <div className="skillcontainer__skillset">
                <h5>Postgresql</h5>
                <div className="skillcontainer__slider skillcontainer__slider4">
                    <LinearProgress variant="determinate" value={40}/>
                </div>
            </div>
            <div className="skillcontainer__skillset">
                <h5>Docker</h5>
                <div className="skillcontainer__slider skillcontainer__slider4">
                    <LinearProgress variant="determinate" value={30}/>
                </div>
            </div>
            </div>
    </Element>
  )
}

export default SkillContainer