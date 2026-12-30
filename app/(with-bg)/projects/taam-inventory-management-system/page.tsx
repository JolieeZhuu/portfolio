import Link from "next/link"
import { ChevronLeft, ExternalLink } from "lucide-react"

export default function Portfolio() {
    return (
        <div className="flex flex-col gap-5 flex-wrap justify-center p-10 md:mx-30 lg:mx-100 text-zinc-300">
            <Link href="/projects" className="flex flex-row gap-2 text-zinc-500 ml-[-5] hover:text-white">
                <ChevronLeft />
                <p>Return to Project Gallery</p>
            </Link>
            <h1 className="text-2xl pb-5 border-b border-zinc-600 font-bold">TAAM Inventory Management System</h1>
            <div className="border-b border-zinc-600 pb-5">
                <table className="justify-left text-center w-full table-fixed">
                    <thead className="">
                        <tr>
                            <th>Status</th>
                            <th>Tech Stack</th>
                            <th>Links</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td className="text-green-600">Complete</td>
                            <td>
                                <div className="border-b border-transparent">
                                    Android Studio, Firebase, Java
                                </div>
                            </td>
                            <td className="flex flex-col gap-1 justify-center items-center">
                                <a 
                                href="https://github.com/JolieeZhuu/taam-app" 
                                target="_blank" 
                                rel="noopener noreferrer" 
                                className="flex gap-2 hover:border-b hover:border-zinc-400">
                                    Repository <ExternalLink className="size-4"/>
                                </a>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <div className="">
                <h2 className="text-xl font-semibold">Project Overview</h2>
                <p>The TAAM Inventory Management System is an Android application that we developed in order to help the admins of the Toronto Asian Art Museum (TAAM) with storing their inventory of artifacts, adding/editing/deleting artifacts, and displaying it online for any authenticated users to interact with via comment sections, saved collections, and likes.</p>
            </div>
            <h2 className="text-xl font-semibold">Dev Logs</h2>
        </div>
    )
};
