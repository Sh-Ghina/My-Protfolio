const Section = ({ image, SectionTitle, description, Skills }) => {

  return (
    <>
      <section className='mx-auto grid max-w-7xl scroll-mt-24 items-center gap-7 px-4 py-12 sm:px-6 sm:py-14 lg:grid-cols-2 lg:px-8' id='about'>
        <div className='flex justify-center'>
          <img src={image} alt="Abstract illustration" className='max-h-[420px] w-full max-w-lg object-contain' />
        </div>
        <div>
          <p className="font-semibold uppercase tracking-[0.2em] text-brand">A little about me</p>
          <h2 className="mt-2 text-2xl font-bold sm:text-3xl">{SectionTitle}</h2>
          <p className="mt-5 leading-8 text-gray-600 dark:text-gray-300">{description}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            {Skills?.map((item) => <span key={item.title} className="rounded-full bg-sky-50 px-4 py-2 text-sm font-medium text-sky-800 dark:bg-sky-950 dark:text-sky-200">{item.title.trim()}</span>)}
          </div>
        </div>
      </section>

    </>
  )
}

export default Section
