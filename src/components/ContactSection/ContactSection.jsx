import './ContactSection.css'
const ContactSection = ({ ContactBar, icon, contactType, contactInfo, inputType, placeholder }) => {
  return (
    <div className='ContactSection' id="contact">
      <div className="section1">
        <span>Contact</span>
        <h1> Let's Discuss Your <span> Project </span></h1>
        <div className='contact'>
          {ContactBar?.map((item, index) => {
            return (<div className='show'>
              <div className="icon">{item.icon}</div>
              <div className='ContactInfo'>
                <span>{item.contactType}</span>
                <p>{item.contactInfo}</p>
              </div></div>
            )
          })}
        </div>
      </div>

      <div className="section2">
        <form className="contact-form">
          <div className="input-group">
            <input type="text" placeholder="Full name" required />
            <input type="email" placeholder="Your email" required />
          </div>
          <input type="tel" placeholder="Phone number" required />
          <textarea placeholder="Message" rows="4" required></textarea>
          <button type="submit" className='message-button'>Send Message</button>
        </form>
      </div>
    </div>
  )
}

export default ContactSection
