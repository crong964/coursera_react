const SectionHero2 = () => {
    return (
        <section className=" mt-20">
            <main className="mx-auto w-full lg:max-w-pc mt-5 py-5 text-black">
                <div className="flex justify-between">
                    <article className="w-1/2 pr-15">
                        <h1 className='text-[56px] text-second font-medium'>
                            Little Lemon
                        </h1>
                        <h2 className="text-lg py-4">Chicago</h2>
                        <p className="py-4 font-medium">Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit. Exercitation veniam consequat sunt nostrud amet.
                            Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit. </p>

                    </article>
                    <div className="w-1/2 relative px-5">
                        <div className="absolute top-0 right-0 z-10">
                            <img src="/Mario and Adrian A.jpg" className="object-cover object-right object-center rounded-4xl w-60 h-80" alt="" />
                        </div>
                        <div className="absolute top-20 left-0">
                            <img src="/restaurant chef B.jpg" className="object-cover  rounded-4xl w-60 h-80" alt="" />
                        </div>
                    </div>
                </div>
            </main>
        </section>
    )
}

export default SectionHero2