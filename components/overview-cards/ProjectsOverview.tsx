import SummaryCard from "./SummaryCard"
import Link from "next/link"

export default function ProjectsOverview() {
    return (
        <div className="flex flex-col text-zinc-300 gap-2">
            <p className="my-5">Below is a list of projects that I’d like 
                to highlight. Click to read more, or check out my project gallery!
            </p>
            <div className="flex flex-col gap-5">
                <SummaryCard
                    title="Project 1: Art Log"
                    description="testy test"
                    link={null}
                />
                <SummaryCard
                    title="Project 2: Voxcam"
                    description="testy test"
                    link={null}
                />
                <SummaryCard
                    title="Project 3: Deepfake Detector"
                    description="testy test"
                    link={null}
                />
                <SummaryCard
                    title="Project 4: ECC Mathematical Survey Paper"
                    description="testy test"
                    link={null}
                />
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
