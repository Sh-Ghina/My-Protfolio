import { Link } from 'react-router-dom'
import { MdArrowOutward } from 'react-icons/md'

const Card = ({ image, technologies = [], title, subtitle, slug }) => (
  <Link to={`/projects/${slug}`} className="group block overflow-hidden rounded-xl bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand dark:bg-gray-800">
    <div className="relative aspect-[1.45] overflow-hidden rounded-lg bg-gradient-to-br from-violet-100 via-sky-50 to-blue-100 dark:from-slate-800 dark:via-slate-700 dark:to-indigo-950">
      {/* Add the project screenshot in public/assets/images/projects and set its path in src/data/projects.js. */}
      {image ? <img src={image} alt={`${title} project preview`} className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]" /> : <div className="flex h-full flex-col items-center justify-center p-6 text-center"><span className="text-5xl font-bold text-brand">{title.slice(0, 1)}</span><span className="mt-3 text-sm font-medium text-slate-500 dark:text-slate-300">Project screenshot coming soon</span></div>}
    </div>
    <div className="flex items-start justify-between gap-4 px-1 py-4">
      <div>
        <h3 className="text-lg font-bold transition group-hover:text-brand">{title}</h3>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-300">{subtitle}</p>
        <p className="mt-3 line-clamp-2 text-sm leading-6 text-gray-600 dark:text-gray-300">{technologies.slice(0, 4).join(' · ')}</p>
      </div>
      <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-brand text-xl text-brand transition group-hover:bg-brand group-hover:text-white"><MdArrowOutward /></span>
    </div>
  </Link>
)

export default Card
