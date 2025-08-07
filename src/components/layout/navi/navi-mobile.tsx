import { navLinks } from "@/defind/url"
import { Fragment, useState } from "react"
import { Link } from "react-router"

export default function NaviMobile() {
    const [show, setShow] = useState(false)
    return (
        <Fragment>
            <button onClick={()=>setShow(!show)} className="block lg:hidden ">
                <img className="size-10" src="/🦆 icon _hamburger menu_.svg" alt="" />
            </button>
            {
                show ?
                    <nav className="fixed top-0 w-screen left-0 z-999 bg-white">
                        <button onClick={()=>setShow(!show)} className="text-4xl text-right w-full">X</button>
                        <ul>
                            {
                                navLinks.map((v) => {
                                    return (
                                        <li key={v.name} className="text-lg text-center p-4 w-full ">
                                            <Link to={v.url}>
                                                {v.name}
                                            </Link>
                                        </li>
                                    )
                                })
                            }
                        </ul>
                    </nav> :
                    <></>
            }
        </Fragment>
    )
}