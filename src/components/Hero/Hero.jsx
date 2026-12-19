const Hero = ({ image, title, caption, btn }) => {
  const cvLink = 'https://drive.google.com/uc?export=download&id=19bMN9HINsSVe6qeGYg5KC0bIqFNoZdT1'
  return (
    <section className="relative isolate flex min-h-[74vh] items-center overflow-hidden px-4 pb-14 pt-24 sm:px-6 lg:px-8" id="home">
      {image && <img src={image} alt="" aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover opacity-30" />}
      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="relative isolate max-w-2xl py-8">
          <div aria-hidden="true" className="pointer-events-none absolute -inset-x-10 -inset-y-8 -z-10 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(56,189,248,0.2),rgba(99,102,241,0.1)_38%,transparent_72%)] blur-2xl sm:-inset-x-16 sm:-inset-y-12" />
          <h1 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">HEY! <span className="font-normal">{title}</span><br />Frontend Developer</h1>
          <p className="mt-5 max-w-lg text-base leading-7 text-gray-600 dark:text-gray-300">{caption}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            {btn && <a href={cvLink} download="Ghina-Sheha-CV.pdf" className="rounded-lg bg-brand text-white px-5 py-3 font-semibold shadow-sm transition hover:bg-white/80 hover:text-brand">{btn}</a>}
            <a href="#projects" className="rounded-lg border border-gray-300 px-5 py-3 font-semibold transition hover:border-brand hover:text-brand dark:border-gray-600">View my work</a>
          </div>
        </div>
        <div className="relative mx-auto flex aspect-square w-full max-w-md items-center justify-center">
          <div className="absolute inset-[8%] rounded-full bg-indigo-100 dark:bg-indigo-950" />
          <div className="absolute inset-[2%] rounded-full border border-gray-300/70 dark:border-gray-600" />
          <span className="absolute right-[5%] top-[25%] h-5 w-5 rotate-12 rounded-md bg-brand" />
          <span className="absolute left-[8%] top-[30%] h-3 w-3 rounded-full bg-violet-500" />
          <span className="absolute bottom-[18%] right-[9%] h-4 w-4 rounded-full bg-violet-500" />
          <img src="/assets/images/ghina.png" alt="Ghina Sheha" className="relative h-48 w-48 rounded-full object-cover shadow-lg ring-4 ring-white/80 dark:ring-slate-700 sm:h-64 sm:w-64" />
        </div>
      </div>
    </section>
  )
}
export default Hero
