import React from 'react'
import {Element} from 'react-scroll';
import ExperienceBox from '../ExperienceBox/ExperienceBox';
import './ExperienceContainer.css';

const ExperienceContainer = () => {
  return (
    <Element className="experiencecontainer" name='Experience'>
        <h1>Experience</h1>
        <div className="experiencecontainer__info">
            <ExperienceBox number="+10" title="Clients"/>
            <ExperienceBox number="60+" title="Projects" style={{backgroundColor:'rgb(255, 89, 0)'}}/>
            <ExperienceBox number="2+" title="Experiences"/>
            <ExperienceBox number="10000+" title="Students got trained"/>
        </div>
    </Element>
  )
}

export default ExperienceContainer