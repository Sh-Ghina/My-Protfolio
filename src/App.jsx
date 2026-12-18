import { Routes, Route } from 'react-router-dom'
import NavBar from './components/NavBar/NavBar'
import { ThemeProvider } from './components/NavBar/ThemeContext.jsx'
import Hero from './components/Hero/Hero'
import AboutMeSection from './components/AboutMeSection/AboutMeSection.jsx'
import ExperienceSection from './components/ExperienceSection/ExperienceSection'
import ContactSection from './components/ContactSection/ContactSection'
import Footer from './components/Footer/Footer'
import ProjectSection from './components/ProjectSection/ProjectSection.jsx'
import ProjectDetails from './pages/ProjectDetails.jsx'
import { projects } from './data/projects.js'
import { MdOutlineMail } from 'react-icons/md'
import { FaPhoneAlt, FaFacebookF, FaLinkedinIn, FaInstagram } from 'react-icons/fa'
import { FaXTwitter } from 'react-icons/fa6'
import { IoLocationOutline } from 'react-icons/io5'

const navItems = [
  { href: '#home', content: 'Home' }, { href: '#about', content: 'About me' },
  { href: '#education', content: 'Education' }, { href: '#projects', content: 'Projects' },
  { href: '#contact', content: 'Contact' },
]
const detailNavItems = navItems.map((item) => ({ ...item, href: `/${item.href}` }))
const skills = ['Java & C++', 'HTML / CSS', 'JavaScript', 'React.js / Vite', 'Flutter / Dart', 'RESTful APIs', 'Zustand / Redux', 'Provider', 'Git & GitHub'].map(title => ({ title }))
const contactBar = [
  { icon: <FaPhoneAlt />, contactType: 'Call me', contactInfo: '+963 969 139 520' },
  { icon: <MdOutlineMail />, contactType: 'Email me', contactInfo: 'shghina89@gmail.com' },
  { icon: <IoLocationOutline />, contactType: 'Location', contactInfo: 'Damascus, Syria' },
]
const experiences = [
  { h2: 'BSc Computer Engineering | Damascus University', p: 'Bachelor of Computer Engineering student, 2023–2028. Currently in the fourth year.' },
  { h2: 'Frontend Development Course | Vica Web Solution', p: 'Completed frontend development training, 2024–2025.' },
  { h2: 'Volunteer Staff | ICPC', p: 'Supported event organization and coordination for the Damascus and Syria Collegiate Programming Contest, 2025–2026.' },
  { h2: 'Volunteer Coach | Robotics Club', p: 'Contribute to robotics projects and guide students through robotics projects and competitions, 2025–present.' },
  { h2: 'Board Member & Video Editor | RBCs Team', p: 'Coordinate with students, organize activities, and represent second-year students, 2024–present.' },
  { h2: 'Volunteer | AWS UG Damascus', p: 'Help organize and coordinate AWS User Group events and activities in Syria, 2026–present.' },
]
const socialMedia = [
  { icon: <FaFacebookF />, link: 'https://www.facebook.com/share/15UJRr5gbJ/' },
  { icon: <FaXTwitter />, link: 'https://github.com/Sh-Ghina' },
  { icon: <FaLinkedinIn />, link: 'https://www.linkedin.com/in/ghina-sheha-baba01333' },
  { icon: <FaInstagram />, link: 'https://www.instagram.com/shghina89/' },
]

function HomePage() {
  return <>
    <NavBar logo="Ghina Sheha" navItems={navItems} />
    <main>
      <Hero image="/assets/images/Lines.svg" title="I'm Ghina," caption="Fourth-year Computer Engineering student and Front-End Developer with hands-on experience building responsive web apps, administrative dashboards, and mobile applications." btn="Download CV" />
      <AboutMeSection image="/assets/images/Group section.svg" SectionTitle="I'm Ghina Sheha" description="I'm a Computer Engineering student at Damascus University with practical experience in Front-End Development, mobile application development, and software engineering. I build responsive web applications, administrative dashboards, and mobile experiences. I speak Arabic and English." Skills={skills} />
      <ExperienceSection Experiences={experiences} />
      <ProjectSection projects={projects} />
      <ContactSection ContactBar={contactBar} />
    </main>
    <Footer SoialMedia={socialMedia} />
  </>
}

function App() {
  return <ThemeProvider>
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/projects/:slug" element={<><NavBar logo="Ghina Sheha" navItems={detailNavItems} isHome={false} /><ProjectDetails projects={projects} /></>} />
    </Routes>
  </ThemeProvider>
}

export default App
