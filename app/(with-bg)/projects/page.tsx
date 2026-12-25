import Link from "next/link"
import { ChevronLeft } from "lucide-react"

export default function ProjectPage() {
    return (
        <div className="h-dvh w-full p-15">
            <div className="h-full w-full border border-zinc-400 p-7 flex flex-col gap-2">
                <Link href="/home" className="flex flex-row gap-2 text-zinc-500 ml-[-5] hover:text-white">
                    <ChevronLeft />
                    <p>Go Back</p>
                </Link>
                <h1 className="text-xl text-zinc-300">Project Gallery</h1>
            </div>
        </div>
    )
};
