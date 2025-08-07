import { Link } from "react-router"

const SectionHero = () => {
    return (
        <section className="bg-primay">
            <main className="mx-auto w-full lg:max-w-pc mt-5 max-md:px-1 py-5 text-white">
                <div className="flex justify-between">
                    <article className="w-1/2 pr-15">
                        <h1 className='text-[56px] text-second font-medium'>
                            Little Lemon
                        </h1>
                        <h2 className="text-lg py-4">Chicago</h2>
                        <p className="py-4">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
                        <Link to={"/reservations"} className="bg-second text-black font-bold text-lg mt-5  p-4 rounded-2xl cursor-pointer">
                            Reserve a Table
                        </Link>
                    </article>
                    <div className="w-1/2 relative px-5">
                        <div className="absolute top-10 right-0">
                            <img src="/restauranfood.jpg" className="object-center rounded-4xl w-80 h-90" alt="" />
                        </div>
                    </div>
                </div>
            </main>
        </section>
    )
}

export default SectionHero