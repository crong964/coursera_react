const ProductCard = (p: {
    name: string,
    price: string
    des: string
    img: string

}) => {
    return (
        <div className="w-1/2 lg:w-67 max-lg:p-2 cursor-pointer flex flex-col justify-between">
            <main className="bg-pro flex-1">
                <img src={p.img} alt={p.name} className="w-full rounded-t-2xl h-45" />
                <div className=" flex px-6.25 py-5">
                    <section>
                        <div className="flex items-center justify-between">
                            <p className="font-bold">{p.name}</p>
                            <p className="text-base font-bold text-[#EE9972]">{p.price}</p>
                        </div>
                        <div className="mt-5.5">
                            <p className="text-base">{p.des}</p>
                        </div>
                    </section>
                </div>
            </main>
            <footer className="bg-pro  px-6.25 py-5">
                <button className="flex items-center space-x-4 cursor-pointer">
                    <p className="text-lg font-medium">Order a delivery</p>
                    <img src="/Dish icon.svg" alt="order" className="size-4" />
                </button>
            </footer>
        </div>
    )
}

export default ProductCard