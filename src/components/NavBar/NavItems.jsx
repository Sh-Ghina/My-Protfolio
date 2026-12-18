const NavItems = ({ href, content }) => {
    const handleClick = (event) => {
        const section = document.getElementById(href.replace("#", ""));
        if (section) {
            event.preventDefault();
            section.scrollIntoView({ behavior: "smooth" }); 
        }
    };

    return (
        <a href={href} onClick={handleClick} className="rounded-lg px-3 py-2 text-sm font-medium hover:text-brand focus-visible:outline-2 focus-visible:outline-brand">
            {content}
        </a>
    );
};

export default NavItems;

