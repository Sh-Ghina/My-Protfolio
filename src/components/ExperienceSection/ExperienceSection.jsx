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

        <section id="education" className="scroll-mt-24 bg-gray-50 px-4 py-12 dark:bg-gray-900/50 sm:px-6 sm:py-14 lg:px-8">
            <div className='mx-auto mb-8 max-w-7xl text-center' >
                <span className="font-semibold uppercase tracking-[0.2em] text-brand">Education and experience</span>
                <h2 className="mt-2 text-2xl font-bold sm:text-3xl">Education & Experience</h2>
            </div>
            <div className='mx-auto grid max-w-7xl gap-x-10 gap-y-6 md:grid-cols-2'>
                {Experiences?.map(
                    (item) => {
                        return (
                            <article key={item.h2} className="relative border-l-2 border-dashed border-slate-400 py-1 pl-6" >
                                <span className="absolute -left-[7px] top-2 h-3 w-3 rounded-full border-2 border-white bg-brand ring-1 ring-brand dark:border-gray-900" />
                                <h3 className="text-lg font-bold">{item.h2}</h3>
                                <p className="mt-2 text-sm leading-6 text-gray-500 dark:text-gray-300">{item.p}</p>
                            </article>
                        )
                    })
                }
            </div>
           {showScrollButton && (
                <button aria-label="Scroll to top" className='fixed bottom-5 right-5 z-40 flex h-12 w-12 items-center justify-center rounded-xl bg-brand text-xl text-white shadow-lg transition hover:bg-sky-700' onClick={scrollToTop}>
                    <FaArrowUpLong />
                </button>
            )}
        </section>

    )
}

export default ExperienceSection
