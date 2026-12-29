import SummaryCard from "./SummaryCard"
import Link from "next/link"

export default function ProjectsOverview() {
    return (
        <div className="flex flex-col text-zinc-300 gap-2">
            <div>
                <h1 className="text-xl">Projects
                </h1>
            </div>
            <div className="flex items-start gap-2">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-600"></span>
                <p className="text-zinc-600 text-sm">Flower petal</p>
            </div>
            <p className="my-5">Below is a list of projects that I’d like 
                to highlight. Click to read more, or check out my project gallery!
            </p>
            <div className="flex flex-col gap-5">
                <SummaryCard
                    title="Project 1: Art Log"
                    description="An ongoing full-stack web application that I've been developing on my own to support a small local business focused on managing and storing statistics regarding student attendances. Currently, it supports automated attendance tracking (include student absences), payment deadline notifications per student, robust user authentication, and 15-minute interval time slots showing room capacity."
                    link="/projects/art-log"
                />
                <SummaryCard
                    title="Project 2: Voxcam"
                    description="An ongoing image-to-3D-reconstruction pipeline with the goal of estimating object volumes from image sequences or video frames. This pipeline is built around the MASt3R model used to infer point relationships to construct and register local point clouds. The remaining feature to develop is implementing a scale to replace our temporary abstract unit metrics."
                    link="/projects/voxcam"
                />
                <SummaryCard
                    title="Project 3: ECC Mathematical Survey Paper"
                    description="A 15-page math research paper focused on the principals of error-correcting codes (ECC) and code theory: upper and lower bounds to describe efficiency and robustness, their relationship with vector spaces, utilizing linearity to construct ECCs, detect, and correct corrupted messages, and then analyzing 2 common ECCs: Hamming codes and binary Golay codes. Enjoy reading it :)"
                    link="/projects/ecc-mathematical-survey-paper"
                />
                {/* <SummaryCard
                    title="Project 4: Deepfake Detector"
                    description="testy test"
                    link="/projects/deepfake-detector"
                /> */}
            </div>
            <div className="flex justify-center items-center mt-5">
                <Link className="flex w-full justify-center items-center" href="/projects">
                    <button 
                        className="flex w-[50%] p-4 border border-zinc-400 hover:bg-zinc-700 justify-center items-center"
                        onClick={() => {}}
                    >
                        see all projects
                    </button>
                </Link>
            </div>
        </div>
    )
};
