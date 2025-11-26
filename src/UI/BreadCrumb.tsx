import { Link } from "react-router-dom"
interface IBreadCrumbProps { paths: string[] }
const BreadCrumb = ({ paths }: IBreadCrumbProps) => {
    return (
        <div className="w-max">
            <nav aria-label="Breadcrumb">
                <ol className="flex overflow-hidden rounded border border-blue-secondary bg-white text-sm text-gray-700">
                    <li>
                        <Link
                            to="/"
                            className="block h-10 text-white font-bold px-4 leading-10 transition-colors bg-blue-secondary"
                        >
                            Home
                        </Link>
                    </li>
                    {
                        paths.map((path, index) => {
                            if(index === 0 ) return null 
                            return (
                                <li key={index} className="relative flex items-center">
                                    <span
                                        className="absolute inset-y-0 -start-px h-10 w-3 md:w-4 bg-blue-secondary [clip-path:_polygon(0_0,_0%_100%,_100%_50%)] rtl:rotate-180"
                                    >
                                    </span>

                                    <p  className="block h-10 pr-2 md:pr-4 pl-4 md:pl-6 leading-10 transition-colors hover:text-gray-900 cursor-pointer">
                                        {path}
                                    </p>
                                </li>
                            )
                        })
                    }
                </ol>
            </nav>
        </div>
    )
}

export default BreadCrumb