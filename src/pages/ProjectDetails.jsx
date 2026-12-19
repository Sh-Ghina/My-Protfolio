
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  MdArrowBack,
  MdArrowOutward,
  MdCode,
  MdLaunch,
  MdEmojiEvents,
  MdCalendarToday,
  MdLayers,
  MdChevronLeft,
  MdChevronRight
} from 'react-icons/md'

const ProjectDetails = ({ projects }) => {
  const { slug } = useParams()
  const project = projects.find((item) => item.slug === slug)
  const [activeImage, setActiveImage] = useState(0)
  const projectImages = project?.images?.length ? project.images : project?.image ? [project.image] : []

  useEffect(() => setActiveImage(0), [slug])

  if (!project) {
    return (
      <main className="flex min-h-screen items-center justify-center px-4">
        <div className="text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-500">
            404 — Not Found
          </span>
          <h1 className="mt-4 text-3xl font-bold text-slate-900 dark:text-white">
            Project not found
          </h1>
          <p className="mt-3 text-slate-500 dark:text-slate-400">
            The project you're looking for doesn't exist.
          </p>
          <Link
            to="/"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-sky-600 dark:bg-white dark:text-slate-900 dark:hover:bg-sky-400"
          >
            <MdArrowBack size={18} />
            Back to portfolio
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen px-4 pb-20 pt-28 sm:px-6 lg:px-10">
      <article className="mx-auto max-w-7xl">

        {/* Back Navigation */}
       <Link
  to="/#projects"
  className="
    group inline-flex items-center gap-3
    text-sm font-medium
    text-slate-400
    transition-colors duration-300
    hover:text-sky-600
    dark:text-slate-500
    dark:hover:text-sky-400
  "
>
  <span className="
    flex h-9 w-9 items-center justify-center
    rounded-full border border-slate-200
    transition-all duration-300
    group-hover:border-sky-500
    group-hover:bg-sky-500
    group-hover:text-white
    dark:border-slate-700
  ">
    <MdArrowBack size={17} />
  </span>

  <span className="tracking-wide">
    All Projects
  </span>
</Link>

        {/* Project Header */}
        <header className="mt-12 max-w-4xl">
          <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white">
            {project.title}
          </h1>

          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-500 sm:text-xl dark:text-slate-400">
            {project.subtitle}
          </p>
            {/* Overview */}
            <section>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                Overview
              </h2>
              <p className="mt-5 max-w-3xl text-base leading-8 text-slate-600 dark:text-slate-300">
                {project.description}
              </p>
            </section>
        </header>

        {/* Hero Image */}
        <div className="mt-12">
          <div className="relative overflow-hidden rounded-3xl border border-slate-200/70 bg-gradient-to-br from-sky-100 via-indigo-50 to-violet-100 shadow-[0_20px_60px_rgba(15,23,42,0.08)] dark:border-slate-700 dark:from-slate-800 dark:via-slate-800 dark:to-indigo-950">
            <div className="relative flex aspect-[16/9] items-center justify-center sm:aspect-[16/7]">
              {projectImages.length ? (
                <img
                  src={projectImages[activeImage]}
                  alt={`${project.title} screenshot ${activeImage + 1}`}
                  className="h-full w-full object-contain"
                />
              ) : (
              <div className="flex h-full flex-col items-center justify-center">
                <span className="text-8xl font-bold text-sky-600/60 dark:text-sky-400">
                  {project.title?.charAt(0)}
                </span>
                <p className="mt-4 text-sm font-medium text-slate-500 dark:text-slate-400">
                  Project preview coming soon
                </p>
              </div>
              )}
              {projectImages.length > 1 && (
                <>
                  <button type="button" aria-label="Previous image" onClick={() => setActiveImage((activeImage - 1 + projectImages.length) % projectImages.length)} className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-slate-950/65 text-white shadow-lg transition hover:bg-sky-600 sm:left-5 sm:h-12 sm:w-12">
                    <MdChevronLeft size={30} />
                  </button>
                  <button type="button" aria-label="Next image" onClick={() => setActiveImage((activeImage + 1) % projectImages.length)} className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-slate-950/65 text-white shadow-lg transition hover:bg-sky-600 sm:right-5 sm:h-12 sm:w-12">
                    <MdChevronRight size={30} />
                  </button>
                  <span className="absolute bottom-4 right-4 rounded-full bg-slate-950/70 px-3 py-1 text-sm font-medium text-white">{activeImage + 1} / {projectImages.length}</span>
                </>
              )}
            </div>
          </div>
          {projectImages.length > 1 && (
            <div className="mt-4 flex gap-3 overflow-x-auto pb-2" aria-label="Choose project image">
              {projectImages.map((image, index) => (
                <button key={image} type="button" aria-label={`Show image ${index + 1}`} aria-pressed={activeImage === index} onClick={() => setActiveImage(index)} className={`h-16 w-24 shrink-0 overflow-hidden rounded-xl border-2 transition sm:h-20 sm:w-32 ${activeImage === index ? 'border-sky-500' : 'border-transparent opacity-65 hover:opacity-100'}`}>
                  <img src={image} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Main Content */}
        <div className="mt-16 grid gap-14 lg:grid-cols-[1fr_320px] lg:gap-20">

          {/* Left Content */}
          <div className="space-y-14">

            {/* Contribution */}
            <section>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                My Contribution
              </h2>
              <p className="mt-4 text-base font-medium text-sky-700 dark:text-sky-400">
                {project.role}
              </p>

              <ul className="mt-7 space-y-4">
                {project.contributions.map((item, index) => (
                  <li key={index} className="flex items-start gap-4">
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-sky-500" />
                    <p className="text-base leading-7 text-slate-600 dark:text-slate-300">
                      {item}
                    </p>
                  </li>
                ))}
              </ul>
            </section>

            {/* Achievement */}
            {project.achievement && (
              <section className="rounded-3xl border border-amber-200/70 bg-amber-50/70 p-7 dark:border-amber-900/50 dark:bg-amber-950/20 sm:p-9">
                <div className="flex items-start gap-5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-amber-100 text-amber-600 dark:bg-amber-900/40 dark:text-amber-400">
                    <MdEmojiEvents size={26} />
                  </div>

                  <div>
                    <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                      Achievement
                    </h2>
                    <p className="mt-3 leading-7 text-slate-600 dark:text-slate-300">
                      {project.achievement}
                    </p>
                  </div>
                </div>
              </section>
            )}
          </div>

          {/* Right Sidebar */}
          <aside className="h-fit space-y-7 lg:sticky lg:top-28">

            {/* Project Info */}
            <div className="rounded-3xl border border-slate-200/70 bg-white p-7 shadow-sm dark:border-slate-700 dark:bg-slate-900">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-50 text-sky-600 dark:bg-sky-950/50 dark:text-sky-400">
                  <MdLayers size={22} />
                </div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                  Project Info
                </h2>
              </div>

              <div className="my-7 h-px bg-slate-100 dark:bg-slate-800" />

              <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400">
                Technologies
              </h3>

              <div className="mt-4 flex flex-wrap gap-2">
                {project.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                  >
                    {technology}
                  </span>
                ))}
              </div>

              {/* Links */}
              <div className="my-7 h-px bg-slate-100 dark:bg-slate-800" />

              <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400">
                Explore Project
              </h3>

              <div className="mt-4 space-y-3">
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex w-full items-center justify-between rounded-xl bg-sky-600 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-sky-700"
                  >
                    <span className="flex items-center gap-2">
                      <MdLaunch size={19} />
                      Live Demo
                    </span>
                    <MdArrowOutward className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" size={19} />
                  </a>
                )}

                {project.sourceUrl && (
                  <a
                    href={project.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex w-full items-center justify-between rounded-xl border border-slate-200 bg-white px-5 py-3.5 text-sm font-semibold text-slate-700 transition hover:border-sky-400 hover:text-sky-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-sky-500 dark:hover:text-sky-400"
                  >
                    <span className="flex items-center gap-2">
                      <MdCode size={19} />
                      Source Code
                    </span>
                    <MdArrowOutward className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" size={19} />
                  </a>
                )}

                {project.sourceNote && (
                  <p className="text-xs leading-6 text-slate-500 dark:text-slate-400">
                    {project.sourceNote}
                  </p>
                )}

                {!project.demoUrl && !project.sourceUrl && (
                  <p className="text-sm leading-6 text-slate-500 dark:text-slate-400">
                    Project links are not available yet.
                  </p>
                )}
              </div>
            </div>

            {/* Back Link */}
            <Link
              to="/#projects"
              className="group flex items-center justify-center gap-2 rounded-2xl border border-slate-200 px-5 py-4 text-sm font-semibold text-slate-600 transition hover:border-sky-400 hover:text-sky-600 dark:border-slate-700 dark:text-slate-300 dark:hover:text-sky-400"
            >
              <MdArrowBack className="transition-transform group-hover:-translate-x-1" />
              Explore More Projects
            </Link>

          </aside>
        </div>
      </article>
    </main>
  )
}

export default ProjectDetails
