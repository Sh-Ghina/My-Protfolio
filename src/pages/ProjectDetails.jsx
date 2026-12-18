import { Link, useParams } from 'react-router-dom'
import { MdArrowBack, MdArrowOutward } from 'react-icons/md'

const ProjectDetails = ({ projects }) => {
  const { slug } = useParams()
  const project = projects.find((item) => item.slug === slug)

  if (!project) {
    return <main className="mx-auto min-h-screen max-w-4xl px-4 py-28 text-center"><h1 className="text-2xl font-bold">Project not found</h1><Link className="mt-6 inline-flex items-center gap-2 text-brand" to="/"> <MdArrowBack /> Back to portfolio</Link></main>
  }

  return (
    <main className="min-h-screen px-4 pb-14 pt-24 sm:px-6 lg:px-8">
      <article className="mx-auto max-w-7xl">
        <Link to="/#projects" className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-brand dark:text-gray-300"><MdArrowBack /> Back to projects</Link>
        <header className="mt-8 max-w-3xl">
          <p className="font-medium text-brand">Project details</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">{project.title}</h1>
          <p className="mt-3 text-xl text-gray-500 dark:text-gray-300">{project.subtitle}</p>
        </header>

        <div className="mt-8 aspect-[16/8] overflow-hidden rounded-2xl bg-gradient-to-br from-violet-100 via-sky-50 to-blue-100 dark:from-slate-800 dark:via-slate-700 dark:to-indigo-950">
          {/* TODO: Add a high-resolution project hero screenshot in public/assets/images/projects and set `image` in src/data/projects.js. */}
          {project.image ? <img src={project.image} alt={`${project.title} screenshot`} className="h-full w-full object-cover" /> : <div className="flex h-full flex-col items-center justify-center p-8 text-center"><span className="text-7xl font-bold text-brand">{project.title.slice(0, 1)}</span><p className="mt-3 text-gray-500 dark:text-gray-300">Add a project screenshot to replace this placeholder.</p></div>}
        </div>

        <div className="mt-10 grid gap-10 md:grid-cols-[1fr_280px]">
          <div className="space-y-8">
            <section><h2 className="text-2xl font-bold">Overview</h2><p className="mt-3 leading-8 text-gray-600 dark:text-gray-300">{project.description}</p></section>
            <section><h2 className="text-2xl font-bold">My contribution</h2><p className="mt-2 font-medium text-brand">{project.role}</p><ul className="mt-4 list-inside list-disc space-y-2 leading-7 text-gray-600 marker:text-brand dark:text-gray-300">{project.contributions.map((item) => <li key={item}>{item}</li>)}</ul></section>
            {project.achievement && <section className="rounded-xl border-l-4 border-brand bg-sky-50 p-5 dark:bg-sky-950/40"><h2 className="font-bold">Achievement</h2><p className="mt-1 text-gray-700 dark:text-gray-200">{project.achievement}</p></section>}
          </div>
          <aside className="h-fit rounded-xl bg-gray-50 p-6 dark:bg-gray-800">
            <h2 className="text-lg font-bold">Project info</h2>
            <h3 className="mt-5 text-sm font-semibold text-gray-500 dark:text-gray-300">TECHNOLOGIES</h3>
            <div className="mt-3 flex flex-wrap gap-2">{project.technologies.map((technology) => <span key={technology} className="rounded-full bg-white px-3 py-1.5 text-xs font-medium text-gray-700 dark:bg-gray-700 dark:text-gray-100">{technology}</span>)}</div>
            <div className="mt-6 space-y-3 text-sm">
              {project.demoUrl && <a className="flex items-center gap-2 font-semibold text-brand hover:underline" href={project.demoUrl} target="_blank" rel="noreferrer">Live demo <MdArrowOutward /></a>}
              {project.sourceUrl && <a className="flex items-center gap-2 font-semibold text-brand hover:underline" href={project.sourceUrl} target="_blank" rel="noreferrer">Source code <MdArrowOutward /></a>}
              {project.sourceNote && <p className="leading-6 text-gray-500 dark:text-gray-300">{project.sourceNote}</p>}
              {!project.demoUrl && <p className="text-gray-500 dark:text-gray-300">Demo not available yet.</p>}
            </div>
          </aside>
        </div>
      </article>
    </main>
  )
}

export default ProjectDetails
