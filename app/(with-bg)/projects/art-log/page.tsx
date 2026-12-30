import Link from "next/link"
import { ChevronLeft } from "lucide-react"

export default function ArtLog() {
    return (
        <div className="flex flex-col gap-5 flex-wrap justify-center p-10 md:mx-30 lg:mx-100 text-zinc-300">
            <Link href="/projects" className="flex flex-row gap-2 text-zinc-500 ml-[-5] hover:text-white">
                <ChevronLeft />
                <p>Return to Project Gallery</p>
            </Link>
            <h1 className="text-2xl pb-5 border-b border-zinc-600 font-bold">Art Log</h1>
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
                            <td className="text-yellow-600">Ongoing</td>
                            <td>Spring Boot, React + Vite, Supabase</td>
                            <td>Private (for small business)</td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <div className="">
                <h2 className="text-xl font-semibold mb-2">Project Overview</h2>
                <p>Art Log is a web application I am currently building for the front-desk workers at my local art studio. It is intended to automate tasks for the front-desk workers, such managing student attendances and payment processes. It features a RBAC authentication system, automatic announcement calls, search tables, and studio statistics and summaries. This was actually my very first full-stack application, and I've been working on it for around 2 years now! I'm hoping to complete it in 2027 :D</p>
            </div>
            <div>
                <h2 className="text-xl font-semibold mb-2">Dev Logs</h2>
                <p>I'll update you guys soon! Everything's on Obsidian (my beloved) so it'll take a while to move it here.</p>
            </div>
        </div>
    )
};
