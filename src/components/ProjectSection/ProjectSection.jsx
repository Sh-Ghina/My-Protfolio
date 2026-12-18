import Card from '../Card/Card'
import { MdArrowOutward } from 'react-icons/md'

const ProjectSection = ({ projects = [] }) => {
    return (
            <section className="scroll-mt-24 px-4 py-12 sm:px-6 sm:py-14 lg:px-8" id="projects">
                <div className="mx-auto max-w-7xl">
                <div className="flex flex-wrap items-end justify-between gap-6">
                    <div>
                        <span className="text-sm font-medium text-brand">Portfolio</span>
                        <h2 className="mt-1 text-2xl font-bold sm:text-3xl">My Creative Works<br />Latest <span className="text-brand">Projects</span></h2>
                    </div>
                    <a className="inline-flex items-center gap-2 rounded-xl border border-gray-300 px-5 py-3 font-semibold transition hover:border-brand hover:text-brand dark:border-gray-600" href="https://github.com/Sh-Ghina" target="_blank" rel="noreferrer">GitHub profile <MdArrowOutward /></a>
                </div>
                <div className="mt-8 grid gap-x-7 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">{projects.map(project => <Card key={project.slug} {...project} />)}</div>
                </div>
            </section>
    )
}

export default ProjectSection
