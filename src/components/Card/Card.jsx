
import { Link } from 'react-router-dom'
import { MdArrowOutward } from 'react-icons/md'

const Card = ({ image, title, subtitle, slug }) => (
  <Link
    to={`/projects/${slug}`}
    className="
      group relative flex h-full flex-col
      overflow-hidden rounded-3xl
      border border-slate-200/70
      bg-white p-3
      shadow-sm
      transition-all duration-500 ease-out
      hover:-translate-y-2
      hover:shadow-[0_24px_55px_rgba(15,23,42,0.12)]
      hover:border-sky-300
      focus-visible:outline-2
      focus-visible:outline-offset-4
      focus-visible:outline-sky-500
      dark:border-slate-700/70
      dark:bg-slate-900
      dark:hover:border-sky-500/50
    "
  >
    {/* Project Image */}
    <div className="
      relative aspect-[1.55] w-full overflow-hidden
      rounded-2xl bg-slate-100
      dark:bg-slate-800
    ">
      {image ? (
        <img
          src={image}
          alt={`${title} project preview`}
          loading="lazy"
          className="
            h-full w-full object-contain
            transition-transform duration-700 ease-out
            group-hover:scale-105
          "
        />
      ) : (
        <div className="
          flex h-full flex-col items-center justify-center
          bg-gradient-to-br from-sky-100 via-indigo-50 to-violet-100
          dark:from-slate-800 dark:via-slate-800 dark:to-indigo-950
        ">
          <span className="
            text-6xl font-bold
            text-sky-600/70 dark:text-sky-400
          ">
            {title?.charAt(0)}
          </span>
          <span className="
            mt-3 text-xs font-medium tracking-wide
            text-slate-500 dark:text-slate-400
          ">
            PROJECT PREVIEW
          </span>
        </div>
      )}

      {/* Image Overlay */}
      <div className="
        absolute inset-0
        bg-gradient-to-t from-slate-950/20 to-transparent
        opacity-0 transition-opacity duration-500
        group-hover:opacity-100
      " />
    </div>

    {/* Card Content */}
    <div className="flex flex-1 items-center justify-between gap-4 px-2 pb-2 pt-5">

      <div className="min-w-0">
        <h3 className="
          text-xl font-bold tracking-tight
          text-slate-900
          transition-colors duration-300
          group-hover:text-sky-600
          dark:text-white dark:group-hover:text-sky-400
        ">
          {title}
        </h3>

        <p className="
          mt-2 line-clamp-2
          text-sm leading-6
          text-slate-500
          dark:text-slate-400
        ">
          {subtitle}
        </p>
      </div>

      {/* Arrow */}
      <span className="
        flex h-11 w-11 shrink-0 items-center justify-center
        rounded-full border border-slate-200
        text-slate-700
        transition-all duration-300
        group-hover:border-sky-500
        group-hover:bg-sky-500
        group-hover:text-white
        group-hover:rotate-45
        dark:border-slate-700
        dark:text-slate-300
        dark:group-hover:border-sky-500
      ">
        <MdArrowOutward size={22} />
      </span>

    </div>
  </Link>
)

export default Card
