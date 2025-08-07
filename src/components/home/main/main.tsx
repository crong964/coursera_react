import ProductCard from "@/components/product-card/product-card"
const product = [{
    name: "Greek salad",
    price: "$12.99",
    des: "The famous greek salad of crispy lettuce, peppers, olives and our Chicago style feta cheese, garnished with crunchy garlic and rosemary croutons. ",
    img: "/greeksalad.jpg"
}, {
    name: "Bruchetta",
    price: "$ 5.99",
    des: "Our Bruschetta is made from grilled bread that has been smeared with garlic and seasoned with salt and olive oil. ",
    img: "/bruchetta.svg"
}, {
    name: "Lemon Dessert",
    price: "$ 5.00",
    des: "This comes straight from grandma’s recipe book, every last ingredient has been sourced and is as authentic as can be imagined.",
    img: "/lemon dessert.jpg"

}]
const Main = () => {
    return (
        <main className="w-full lg:max-w-pc mx-auto mt-50">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-medium">
                    This weeks specials!
                </h1>
                <button className="bg-second text-black font-bold text-lg mt-5  p-4 rounded-2xl cursor-pointer">
                    Online memu
                </button>
            </div>
            <div className="mt-10 flex flex-wrap lg:justify-between">
                {product.map((v) => {
                    return <ProductCard key={v.name} {...v}></ProductCard>
                })}
        </div>
        </main >
    )
}

export default Main