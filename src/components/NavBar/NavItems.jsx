const NavItems = ({ href, content }) => {
    const handleClick = (event) => {
        event.preventDefault(); 
        const section = document.getElementById(href.replace("#", ""));
        if (section) {
            section.scrollIntoView({ behavior: "smooth" }); 
        }
    };

    return (
        <a href={href} onClick={handleClick} className="nav-item">
            {content}
        </a>
    );
};

export default NavItems;

