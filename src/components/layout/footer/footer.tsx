import { navLinks } from "@/defind/url"
import { Link } from "react-router"

const Footer = () => {
    return (
        <footer className="max-w-pc mt-40 mx-auto min-h-100">
            <div className="grid grid-cols-5">
                <div className="col-span-3 px-5">
                    <img src="/Logo.svg" alt="" />
                    <div className="mt-5">
                        <p>This exercise will cover the steps from wireframes to high-fidelity mock-ups and apply design fundamentals using the brand style guide, which specifies every aspect of the look and feel of the brand. This includes typefaces, colors, and how pictures and images should be used. It also includes a UI kit, a set of files containing critical UI components like font sizes, icons and documentation. A Figma file of the wireframe folder is provided below.</p>
                    </div>
                </div>
                <div className="col-span-1 px-5">
                    <h2>
                        QUICK LINKS
                    </h2>
                    <ol className="mt-5">
                        {
                            navLinks.map((v) => {
                                return <li><Link to={v.url}>{v.name}</Link></li>
                            })
                        }
                    </ol>
                </div>
                <div className="col-span-1 px-5">
                    <h2>
                        Contact us
                    </h2>
                    <ol className="mt-5">
                        <li><Link to='#'>Facebook</Link></li>
                    </ol>
                </div>
            </div>
        </footer>
    )
}


export default Footer