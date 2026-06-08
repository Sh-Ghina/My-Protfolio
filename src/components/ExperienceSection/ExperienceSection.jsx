import './ExperienceSection.css'
import { FaArrowUpLong } from "react-icons/fa6";
import { useState, useEffect } from 'react';

const ExperienceSection = ({ Experiences }) => {
      const [showScrollButton, setShowScrollButton] = useState(false);
    
    useEffect(() => {
        const handleScroll = () => {
            
            const heroSection = document.getElementById('home');
            if (heroSection) {
                const heroHeight = heroSection.offsetHeight;
                setShowScrollButton(window.scrollY > heroHeight);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        })
    }
    return (

        <div id="education">
            <div className='head' >
                <span>Education and Experience</span>
                <h1>Education & Experience</h1>
            </div>
            <div className='ExperienceBar'>
                <div className="photo">
                    <img src="/assets/images/Design.svg" alt="" />
                </div>
                <div className="Experiences">{Experiences?.map(
                    (item, index) => {
                        return (
                            <div key={item.index} >
                                <h2>{item.h2}</h2>
                                <p>{item.p}</p>
                            </div>
                        )
                    })
                }
                </div>

            </div>
           {showScrollButton && (
                <button className='arrow-btn' onClick={scrollToTop}>
                    <FaArrowUpLong />
                </button>
            )}
        </div>

    )
}

export default ExperienceSection
