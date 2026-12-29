import SummaryCard from "./SummaryCard"

export default function ExperienceOverview() {
    return (
        <div className="flex flex-col text-zinc-300 gap-2">
            <div>
                <h1 className="text-xl">Experience</h1>
            </div>
            <div className="flex items-start gap-5">
                <div className="flex gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-600"></span>
                    <p className="text-zinc-600 text-sm">Leaf</p>
                </div>
                <div className="flex gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-600"></span>
                    <p className="text-zinc-600 text-sm">Bud</p>
                </div>
            </div>
            <p className="my-5">Below is a list of experience I have, 
                or am currently working towards. This includes work and 
                extracurricular activities.
            </p>
            <div className="flex flex-col gap-5">
                <SummaryCard
                    title="Systems Developer @ HOOPP"
                    description="Incoming for Winter and Summer 2027"
                    link={null}
                />
                <SummaryCard
                    title="Web Assistant @ University of Toronto"
                    description="Summer 2026 work study student for University of Toronto's Communication Team. Assisted in redesigning and drafting web content pages on Drupal and Wordpress using Figma for sites including UofT's main website. Updated 25+ components on UofT's digital campus map. Aided web developers with QA testing and CSS bugs."
                    link={null}
                />
                <SummaryCard
                    title="Machine Learning Research Engineer @ UTMIST"
                    description="Current developer with one of 8 UTMIST's research projects: CurbGauge. Independently benchmarking the accuracy of received curb metrics againt LiDAR ground truth scans, passing panoramic views through various multi-view reconstruction models (i.e., VGGT)."
                    link={null}
                />
                <SummaryCard
                    title="Perception Engineer @ UTFR"
                    description="Current engineer under UTFR's perception subteam. Working on implementing and testing motion compensation at different stages of our pipeline."
                    link={null}
                />
            </div>
        </div>
    )
};
