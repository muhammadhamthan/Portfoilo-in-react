import React from 'react';
import project from '../../assets/project1.png';
import {Element} from 'react-scroll';
import Projects from '../Projects/Projects';
import './ProjectContainer.css'

const ProjectContainer = () => {

    const projects =[
        {
            img:project,
            title:"Personalized Chatbot",
            desc:"Samtal Chatbot is a smart AI chatbot built using NLP and modern AI frameworks to handle user queries, retrieve relevant information, and deliver accurate, real-time responses.",
            link:"https://chatbotfrontend-chi.vercel.app/",
        },
        {
            img:project,
            title:"Personalized Chatbot",
            desc:"Samtal Chatbot is a smart AI chatbot built using NLP and modern AI frameworks to handle user queries, retrieve relevant information, and deliver accurate, real-time responses.",
            link:"https://chatbotfrontend-chi.vercel.app/",
        },
        {
            img:project,
            title:"Personalized Chatbot",
            desc:"Samtal Chatbot is a smart AI chatbot built using NLP and modern AI frameworks to handle user queries, retrieve relevant information, and deliver accurate, real-time responses.",
            link:"https://chatbotfrontend-chi.vercel.app/",
        },
        {
            img:project,
            title:"Personalized Chatbot",
            desc:"Samtal Chatbot is a smart AI chatbot built using NLP and modern AI frameworks to handle user queries, retrieve relevant information, and deliver accurate, real-time responses.",
            link:"https://chatbotfrontend-chi.vercel.app/",
        }
    ]


  return (
    <Element className="projectcontainer" name="Projects">
        <h1>Projects</h1>
        <p>Here are some Projects which I done in a production level</p>
        <div className="projectcontainer_projects">
            {projects.map((project,index) => {
                return (
                    <Projects 
                        key={index}
                        img={project.img}
                        title={project.title}
                        desc = {project.desc}
                        link={project.link}
                    />
                )
            })}
        </div>
    </Element>
  )
}

export default ProjectContainer