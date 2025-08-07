import { navLinks } from "@/defind/url"
import { Link } from "react-router"
import NaviMobile from "../navi/navi-mobile"

const Header = () => {
    return (
        <header className="mx-auto max-w-pc py-4  h-30">
            <section className="flex items-center justify-around space-x-7 h-20">
                <Link to={"/"}>
                    <img src={'/Logo.svg'} className="w-50 h-auto" alt="logo" srcSet="" />
                </Link>
                <nav className="hidden lg:block">
                    <ul className="hidden lg:flex space-x-7">
                        {
                            navLinks.map((v) => {
                                return (
                                    <li key={v.name} className="text-lg font-medium">
                                        <Link to={v.url}>
                                            {v.name}
                                        </Link>
                                    </li>
                                )
                            })
                        }
                    </ul>
                </nav>
                <NaviMobile />
            </section>
        </header>
    )
}


export default Header