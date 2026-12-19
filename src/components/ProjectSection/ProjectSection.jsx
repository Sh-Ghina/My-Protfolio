import Card from '../Card/Card'
import { MdArrowOutward } from 'react-icons/md'

const ProjectSection = ({ projects = [] }) => {
    return (
            <section className="scroll-mt-24 px-4 py-12 sm:px-6 sm:py-14 lg:px-8" id="projects">
                <div className="mx-auto max-w-7xl">
                <div className="flex flex-wrap items-center justify-between gap-6">
                    <div>
                        <span className="text-lg font-medium text-sky-500">Portfolio</span>
                        <h2 className="mt-1 text-3xl font-bold leading-tight sm:text-4xl">My Creative Works Latest <span className="text-sky-500">Projects</span></h2>
                    </div>
                    <a className="inline-flex min-h-14 items-center gap-2 rounded-lg bg-sky-500 px-7 font-semibold text-white transition hover:bg-sky-600" href="https://github.com/Sh-Ghina" target="_blank" rel="noreferrer">View Github <MdArrowOutward /></a>
                </div>
                <div className="mt-9 grid items-stretch gap-x-8 gap-y-8 sm:grid-cols-2 xl:grid-cols-3">{projects.map(project => <Card key={project.slug} {...project} />)}</div>
                </div>
            </section>
    )
}

export default ProjectSection
