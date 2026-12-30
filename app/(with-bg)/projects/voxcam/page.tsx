import Link from "next/link"
import { ChevronLeft, ExternalLink } from "lucide-react"

export default function Voxcam() {
    return (
        <div className="flex flex-col gap-5 flex-wrap justify-center p-10 md:mx-30 lg:mx-100 text-zinc-300">
            <Link href="/projects" className="flex flex-row gap-2 text-zinc-500 ml-[-5] hover:text-white">
                <ChevronLeft />
                <p>Return to Project Gallery</p>
            </Link>
            <h1 className="text-2xl pb-5 border-b border-zinc-600 font-bold">Voxcam</h1>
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
                            <td>
                                <div className="border-b border-transparent">
                                    Python, Bash, Trimesh, MASt3R
                                </div>
                            </td>
                            <td className="flex gap-2 justify-center items-center">
                                <a 
                                href="https://github.com/JolieeZhuu/voxcam" 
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
                <h2 className="text-xl font-semibold mb-2">Project Overview</h2>
                <p>Voxcam is a 3D reconstruction pipeline for volume estimation extraced from videos, video frames, and images. Our main tool is MASt3R, a recently published open-source ML model that infers poses and point clouds (rather than computing directly like COLMAP), and then registers each to generate a global cloud. Our goal is to fix up the stage that generates watertight meshes, and </p>
            </div>
            <h2 className="text-xl font-semibold">Dev Logs</h2>
            <div>
                <h3 className="text-lg font-medium">Pending Issues/Tasks</h3>
                <ul className="list-disc pl-5">
                    <li>MASt3R may not be the best model to work with for this problem. I researched a bit more and saw that VGGT runs faster than MASt3R AND generates more accurate point clouds and reconstruction files. One of the issues with MASt3R is that its pairwise inference propagates inaccuracies in point clouds, which we actually require to be as accurate as possible to create tightwater mesh clouds. We need tightwater mesh clouds to be able to calculate volume properly.</li>
                    <li>We will need to add an actual scale to our clouds so we aren't dealing with abstract units.</li>
                </ul>
            </div>
            <div>
                <h3 className="text-lg font-medium">Logs</h3>
                <p>Unfortunately also in my Obsidian, but I'll make sure to update this in no time!</p>
            </div>
        </div>
    )
};
