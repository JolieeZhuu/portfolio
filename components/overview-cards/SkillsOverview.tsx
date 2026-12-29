import SummaryCard from "./SummaryCard"
import { Badge } from "../ui/badge"

function BetterBadge({ label }: { label: string }) {
    return (
        <>
            <Badge className="bg-transparent hover:bg-zinc-700 border border-zinc-400 text-sm p-3">{label}</Badge>
        </>
    )
}

export default function SkillsOverview() {
    return (
        <div className="flex flex-col text-zinc-300 gap-2">
            <div>
                <h1 className="text-xl">Education & Skills
                </h1>
            </div>
            <div className="flex items-start gap-2">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-600"></span>
                <p className="text-zinc-600 text-sm">Stem</p>
            </div>
            <div className="mt-3">
                <h1 className="text-lg mb-2">Education</h1>
                <div className="flex flex-col gap-5">
                    <SummaryCard
                        title="Computer Science @ Univerity of Toronto"
                        description="Pursuing Bachelor of Science, specializing in Computer Science and minoring in Statistics. Yay! Awarded with $10K entrance scholarship from UofT Scholars Program."
                        link={null}
                    />
                    <SummaryCard
                        title="IBDP @ Victoria Park Collegiate Institute"
                        description="Graduated highschool with 42/45, studying HLs: Math AA, English Lit & Lang, Computer Science, and SLs: French, Economics, Physics, Chemistry."
                        link={null}
                    />
                </div>
            </div>
            <div>
                <h1 className="text-lg mt-5 mb-2">Skills</h1>
                <div className="flex flex-col gap-5">
                    <div>
                        <h2 className="text-md mb-2">Languages</h2>
                        <div className="flex flex-row gap-2 flex-wrap">
                            <BetterBadge label="Java"/>
                            <BetterBadge label="Python"/>
                            <BetterBadge label="Typescript"/>
                            <BetterBadge label="C"/>
                            <BetterBadge label="C++"/>
                            <BetterBadge label="SQL"/>
                            <BetterBadge label="HTML"/>
                            <BetterBadge label="R"/>
                            <BetterBadge label="Tailwind"/>
                            <BetterBadge label="LaTeX"/>
                        </div>
                    </div>
                    <div>
                        <h2 className="text-md mb-2">Frameworks & CMS</h2>
                        <div className="flex flex-row gap-2 flex-wrap">
                            <BetterBadge label="Spring Boot"/>
                            <BetterBadge label="Flask"/>
                            <BetterBadge label="React"/>
                            <BetterBadge label="NextJS"/>
                            <BetterBadge label="Android"/>
                            <BetterBadge label="Drupal"/>
                            <BetterBadge label="Payload"/>
                        </div>
                    </div>
                    <div>
                        <h2 className="text-md mb-2">Developer Tools & Libraries</h2>
                        <div className="flex flex-row gap-2 flex-wrap">
                            <BetterBadge label="Git"/>
                            <BetterBadge label="Supabase"/>
                            <BetterBadge label="Postman"/>
                            <BetterBadge label="Numpy"/>
                            <BetterBadge label="Pandas"/>
                            <BetterBadge label="PyTorch"/>
                            <BetterBadge label="AWS"/>
                            <BetterBadge label="Figma"/>
                            <BetterBadge label="Docker"/>
                            <BetterBadge label="OpenCV"/>
                            <BetterBadge label="Foxglove"/>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
};