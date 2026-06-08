import './Hero.css'
const Hero = ({ image, title, caption, btn }) => {
    const downloadCV = () => {
        const cvLink = "https://drive.google.com/uc?export=download&id=1Qol7CW_s3vWJKKW10_d8jjKde4i4Fnrq";
        const link = document.createElement("a");
        link.href = cvLink;
        link.download = "Ghina CV.pdf";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }

    return (
        <>
            <div className="heroSection" id="home">
                <img src={image} alt="" />
                <div className='hero'>
                    <div className="heroBar">
                        <h1>{title}</h1>
                        <p>{caption}</p>
                        {btn && <button onClick={downloadCV}> {btn}</button>}
                    </div>
                    <div className='personalImageBar'>
                        {/* <img src="./personal-image-png.png" alt="personal image" className="personal-image" /> */}
                    </div>
                </div>

            </div>
        </>
    )
}

export default Hero


