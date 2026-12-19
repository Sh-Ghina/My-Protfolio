const ContactSection = ({ ContactBar }) => (
  <section className="scroll-mt-24 bg-gray-50 px-4 py-12 text-[var(--text)] dark:bg-[#1b2533] dark:text-white sm:px-6 sm:py-14 lg:px-8" id="contact">
    <div className="mx-auto max-w-7xl">
      <div>
        <span className="text-lg font-medium text-sky-500">Contact</span>
        <h2 className="mt-1 text-3xl font-bold leading-tight sm:text-4xl">Let&apos;s Discuss Your <span className="text-sky-500">Project</span></h2>
      </div>

      <div className="mt-10 grid gap-8 lg:mt-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
        <div className="flex flex-col gap-5 sm:gap-7">
          {ContactBar?.map((item) => (
            <div key={item.contactType} className="flex items-center gap-5 rounded-xl px-2 py-2 sm:gap-6">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-sky-500 text-2xl text-white sm:h-16 sm:w-16">{item.icon}</div>
              <div className="min-w-0">
                <span className="text-base text-slate-400 sm:text-lg">{item.contactType}</span>
                <p className="break-words text-lg font-medium sm:text-xl">{item.contactInfo}</p>
              </div>
            </div>
          ))}
        </div>

        <form className="flex flex-col gap-4" action="mailto:shghina89@gmail.com" method="post" encType="text/plain">
          <div className="grid gap-4 sm:grid-cols-2">
            <input className="min-h-[54px] w-full rounded-md border border-slate-300 bg-transparent px-4 text-base outline-none transition placeholder:text-slate-500 focus:border-sky-500" type="text" name="name" placeholder="Full name" required />
            <input className="min-h-[54px] w-full rounded-md border border-slate-300 bg-transparent px-4 text-base outline-none transition placeholder:text-slate-500 focus:border-sky-500" type="email" name="email" placeholder="Your email" required />
          </div>
          <input className="min-h-[54px] w-full rounded-md border border-slate-300 bg-transparent px-4 text-base outline-none transition placeholder:text-slate-500 focus:border-sky-500" type="tel" name="phone" placeholder="Phone number" />
          <textarea className="min-h-32 w-full resize-y rounded-md border border-slate-300 bg-transparent px-4 py-4 text-base outline-none transition placeholder:text-slate-500 focus:border-sky-500 sm:min-h-[136px]" name="message" placeholder="Message" required />
          <button type="submit" className="min-h-[54px] w-fit rounded-md bg-sky-500 px-8 font-semibold text-white transition hover:bg-sky-600">Send Message</button>
        </form>
      </div>
    </div>
  </section>
)

export default ContactSection
