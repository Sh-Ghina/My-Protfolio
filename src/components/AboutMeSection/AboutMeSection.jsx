import './AboutMeSection.css'

const Section = ({ image, SectionTitle, description, Skills, title, img }) => {

  return (
    <>
      <section className='Section' id='about'>
        <div className='aboutMeSection'>
          <img src={image} alt="" className='img' />
        </div>
        <div className="AboutMe">
          <h1 className="title">
            {SectionTitle}
          </h1>
          <p>{description}</p>
          {Skills?.map((item, index) => {
            return (
              <dev key={item.index}>
                <h3>{item.title}</h3> <img src={item.img} alt="" />
              </dev>
            )
          })}
        </div>
      </section>

    </>
  )
}

export default Section
