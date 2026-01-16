import React from 'react'
import './App.css';
import Header from './components/Header/Header'
import TopContainer from './components/TopContainer/TopContainer'
import SkillContainer from './components/skillContainer/skillContainer'
import ProjectContainer from './components/ProjectContainer/ProjectContainer'
import ExperienceBox from './components/ExperienceBox/ExperienceBox';
import ExperienceContainer from './components/ExperienceContainer/ExperienceContainer';
import Contact from './components/Contact/Contact';

const App = () => {
  return (
    <div>
      <Header />
      <TopContainer />
      <SkillContainer />
      <ProjectContainer />
      <ExperienceContainer />
      <Contact />
    </div>
  )
}

export default App