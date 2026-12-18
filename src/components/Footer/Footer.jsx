
const Footer = ({ SoialMedia }) => {
    return (
        <footer className="mx-4 flex flex-wrap items-center justify-between gap-4 border-t border-gray-200 py-5 sm:mx-6 lg:mx-8">
        <p className="text-sm text-gray-600 dark:text-gray-300">© {new Date().getFullYear()} Ghina Sheha. All rights reserved.</p>
        <p className="text-sm text-gray-600 dark:text-gray-300">Designed & built by Ghina</p>
        <div className="flex gap-3">
            {SoialMedia?.map((item, index) => (
                <a 
                    key={index} 
                    href={item.link} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-brand text-white transition hover:bg-sky-700"
                >
                    {item.icon}
                </a>
            ))}
        </div>
    </footer>

    )
}

export default Footer
