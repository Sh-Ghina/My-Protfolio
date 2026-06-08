import React from 'react'
import './ProjectSection.css'
import Card from '../Card/Card'
import { MdArrowOutward } from 'react-icons/md'

const ProjectSection = () => {
    return (
        <>
            <section className="Project-section" id="projects">
                <div className="titleBar">
                    <div className='title'>
                        <span>Protfolio</span>
                        <h1> My Creative Works
                            Latest <span> Projects </span></h1>
                    </div>
                    <div className="GitBtn">
                        <button className='Git-Btn'>
                            <a
                                href="https://github.com/Sh-Ghina"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="github-link"
                            >
                                View Github <MdArrowOutward />
                            </a>
                            </button>
                    </div>
                </div>
                <div className='CardBar'>
                    <Card
                        image="/assets/images/Image.png"
                        title="Educational Platform"
                        technologies="Html - Css3 - Vanilla Javascript"
                    />
                    <Card
                        image="/assets/images/Image.png"
                        title="Educational Platform"
                        technologies="Html - Css3 - Vanilla Javascript"
                    />
                    <Card
                        image="/assets/images/Image.png"
                        title="Educational Platform"
                        technologies="Html - Css3 - Vanilla Javascript"
                    />
                    <Card
                        image="/assets/images/Image.png"
                        title="Educational Platform"
                        technologies="Html - Css3 - Vanilla Javascript"
                    />
                    <Card
                        image="/assets/images/Image.png"
                        title="Educational Platform"
                        technologies="Html - Css3 - Vanilla Javascript"
                    />
                    <Card
                        image="/assets/images/Image.png"
                        title="Educational Platform"
                        technologies="Html - Css3 - Vanilla Javascript"
                    />
                </div>
            </section>
        </>
    )
}

export default ProjectSection
