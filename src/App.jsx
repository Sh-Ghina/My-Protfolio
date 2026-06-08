import { createContext, useState } from 'react'
import './App.css'
import { } from 'react-icons'
import NavBar from './components/NavBar/NavBar'
import { ThemeProvider } from "./components/NavBar/ThemeContext.jsx";
import { Routes, Route } from 'react-router-dom'

import Hero from './components/Hero/Hero'
import AboutMeSection from './components/AboutMeSection/AboutMeSection.jsx'
import img from '/assets/images/Lines.svg'
import ExperienceSection from './components/ExperienceSection/ExperienceSection';
import TryMeSection from './components/ExperienceSection/TryMeSection.jsx';
import ContactSection from './components/ContactSection/ContactSection';
import Footer from './components/Footer/Footer';

// icons mood
import { MdOutlineMail } from "react-icons/md";
import { FaPhoneAlt } from 'react-icons/fa';
import { IoLocationOutline } from 'react-icons/io5';
import { FaFacebookF } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FaLinkedinIn } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import ProjectSection from './components/ProjectSection/ProjectSection.jsx';


function App() {

  const navItems = [
    { href: "#home", content: "Home" },
    { href: "#about", content: "About me" },
    { href: "#education", content: "Education" },
    { href: "#projects", content: "Projects" },
    { href: "#contact", content: "Contact" }
  ];
  const skills = [{
    title: " HTML5 ",
    img: '/assets/images/rate.svg'

  },
  {
    title: " CSS 3",
    img: '/assets/images/rate.svg'

  },
  {
    title: " JavaScript ",
    img: '/assets/images/rate.svg'

  },
  {
    title: " React ",
    img: '/assets/images/rate.svg'

  },
  ]
  const ContactBar = [
    {
      icon: <FaPhoneAlt />,
      contactType: "Call Me",
      contactInfo: "+963 969 139 520 "
    },
    {
      icon: <MdOutlineMail />,
      contactType: "Email Me",
      contactInfo: " shghina89@gmail.com "
    },
    {
      icon: <IoLocationOutline />,
      contactType: "Address",
      contactInfo: " Damascuse-Syria "
    }
  ]
  const Experiences = [{
    h2: "Arduino experience ",
    p: "I did many projects with Arduino like Target practice game : a project that aims to develop shooting skills through a game "
  },
  {
    h2: "Frontend Developer",
    p: "after i learned react.js , i did this protfolio as final project to graduate from training in vica web solution  "
  }
  ]
  const SoialMedia = [{
    icon: <FaFacebookF />,
    link: "https://www.facebook.com/share/15UJRr5gbJ/"
  },
  {
    icon: <FaXTwitter />,
    link: "#" // لا املك حساب X حاليا 
  },
  {
    icon: <FaLinkedinIn />,
    link: "https://www.linkedin.com/in/ghina-sheha-baba01333?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
  },
  {
    icon: <FaInstagram />,
    link: "https://www.instagram.com/shghina89/profilecard/?igsh=NnBubWprdGJsazVo"
  }
  ]
  return (
    <>
      <div className='generalDiv'>
        <ThemeProvider>
          <NavBar logo="Ghina Sheha" navItems={navItems} />
          <Hero image={img} title="HEY! I’m Ghina, Frontend Developer" caption="I'm frontend developer specializing in creating web applications,
          I work as a freelancer with strong passion for Front-End
          Development, skilled in React.js, HTML, CSS,
          and JavaScript " btn="Download CV" />
          <AboutMeSection image="/assets/images/Group section.svg"
            SectionTitle="About Me" description="I'm ghina , student at Damascuse University , Faculty of Information Technology Engineering where i am learning many technologies and programming skills like learing  js , react.js to become a frontend developer and i have done many training projects that simulate real projects  
            in addition , I have learned about Arduino and Raspberry pi and done many projects " Skills={skills} />
          <ExperienceSection Experiences={Experiences} />
          <TryMeSection />
          <ProjectSection />
          <ContactSection ContactBar={ContactBar} />
          <Footer SoialMedia={SoialMedia} />
        </ThemeProvider>
      </div>
    </>
  )
}

export default App



