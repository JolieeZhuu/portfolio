import Link from "next/link"
import { ChevronLeft } from "lucide-react"
import ProjectCard from "@/components/projects/ProjectCard"
import Reveal from "@/components/projects/Reveal"

const PROJECTS = [
    { label: "Art Log", tags: ["SWE", "Ongoing"], img: "/projects/gallery1.png" },
    { label: "Voxcam", tags: ["ML", "Ongoing"], img: "/projects/gallery2.png"  },
    { label: "ECC Mathematical Survey Paper", tags: ["MISC", "Complete"], img: "/projects/gallery3.png" },
    { label: "Deepfake Detector", tags: ["ML", "Complete"], img: "/projects/gallery4.png"  },
    { label: "Web Portfolio", tags: ["SWE", "Complete"], img: "/projects/gallery5.png" },
    { label: "TAAM Inventory Management System", tags: ["SWE", "Complete"], img: "/projects/gallery6.png"  },
    // { label: "PathoQuery", tags: ["SWE", "Complete"] },
    // { label: "The Tale of Two Sequences & Fingerprints", tags: ["SWE", "Complete"] },
    // { label: "Blogs", tags: ["MISC", "Ongoing"] }
]

export default function ProjectPage() {
    return (
        <div className="h-dvh w-full p-15">
            <div className="flex h-full w-full flex-col gap-2 overflow-y-auto border border-zinc-400 p-7 px-10">
                <Link href="/home" className="-ml-1 flex flex-row gap-2 text-zinc-500 hover:text-white pt-3">
                    <ChevronLeft />
                    <p>Return to Home Page</p>
                </Link>
                <h1 className="text-xl text-zinc-300">Project Gallery</h1>

                <div className="mt-5 grid grid-cols-1 gap-10 text-zinc-300 md:grid-cols-3">
                    {PROJECTS.map((p, i) => (
                        <Reveal key={p.label} index={i}>
                            <ProjectCard label={p.label} tags={p.tags} img={p.img} />
                        </Reveal>
                    ))}
                </div>
            </div>
        </div>
    )
}