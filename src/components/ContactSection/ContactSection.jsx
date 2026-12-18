const ContactSection = ({ ContactBar }) => {
  return (
    <section className='grid scroll-mt-24 gap-6 px-4 py-12 sm:px-6 sm:py-14 lg:grid-cols-[0.8fr_1.2fr] lg:px-8' id="contact">
      <div className="w-full">
        <span className="font-semibold uppercase tracking-[0.2em] text-brand">Contact</span>
        <h2 className="mt-2 text-2xl font-bold sm:text-3xl">Let’s discuss your project</h2>
        <div className='mt-7 flex flex-col'>
          {ContactBar?.map((item) => {
            return (<div key={item.contactType} className='flex items-center gap-4 rounded-xl p-4'>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand text-xl text-white">{item.icon}</div>
              <div>
                <span className="text-sm text-gray-500">{item.contactType}</span>
                <p className="font-medium">{item.contactInfo}</p>
              </div></div>
            )
          })}
        </div>
      </div>

      <div className="w-full">
        <form className="flex flex-col gap-4 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-800 sm:p-6" action="mailto:shghina89@gmail.com" method="post" encType="text/plain">
          <div className="flex flex-col gap-4 sm:flex-row">
            <input className="w-full rounded-lg border border-gray-300 bg-transparent p-3 outline-none focus:border-brand" type="text" name="name" placeholder="Full name" required />
            <input className="w-full rounded-lg border border-gray-300 bg-transparent p-3 outline-none focus:border-brand" type="email" name="email" placeholder="Your email" required />
          </div>
          <input className="w-full rounded-lg border border-gray-300 bg-transparent p-3 outline-none focus:border-brand" type="tel" name="phone" placeholder="Phone number (optional)" />
          <textarea className="w-full resize-y rounded-lg border border-gray-300 bg-transparent p-3 outline-none focus:border-brand" name="message" placeholder="Tell me about your project" rows="4" required></textarea>
          <button type="submit" className='w-fit rounded-xl bg-brand px-6 py-3 font-semibold text-white transition hover:bg-sky-700'>Send Message</button>
        </form>
      </div>
    </section>
  )
}

export default ContactSection
