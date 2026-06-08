import './Footer.css'

const Footer = ({ SoialMedia }) => {
    return (
        <div className="footer">
        <p>@ 2025. All Rights Reserved</p>
        <p>Development by Ghina</p>
        <div className="SoialMedia">
            {SoialMedia?.map((item, index) => (
                <a 
                    key={index} 
                    href={item.link} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="icons"
                >
                    {item.icon}
                </a>
            ))}
        </div>
    </div>

    )
}

export default Footer
