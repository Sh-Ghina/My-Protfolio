const Footer = ({ SoialMedia }) => (
  <footer className="bg-gray-50 px-4 text-[var(--text)] dark:bg-[#1b2533] dark:text-white sm:px-6 lg:px-8">
    <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-5 border-t border-slate-400/70 py-5">
      <p className="text-base font-medium">© {new Date().getFullYear()}. All Rights Reserved</p>
      <p className="text-base font-medium">Development by Ghina</p>
      <div className="flex gap-3">
        {SoialMedia?.map((item, index) => (
          <a key={index} href={item.link} target="_blank" rel="noopener noreferrer" aria-label={`Social profile ${index + 1}`} className="flex h-9 w-9 items-center justify-center rounded-full bg-sky-500 text-white transition hover:bg-sky-600">
            {item.icon}
          </a>
        ))}
      </div>
    </div>
  </footer>
)

export default Footer
