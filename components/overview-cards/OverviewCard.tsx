import ProjectsOverview from "./ProjectsOverview"
import SkillsOverview from "./SkillsOverview"
import ExperienceOverview from "./ExperienceOverview"
import AboutOverview from "./AboutOverview"
import { IoClose } from "react-icons/io5"

type OverviewCardProps = {
    active: SectionKey
    onChange: (key: SectionKey) => void
    onClose: () => void
}

const SECTIONS = {
  projects:   { title: 'Projects',           Content: ProjectsOverview },
  experience: { title: 'Experience',         Content: ExperienceOverview },
  skills:     { title: 'Education & Skills', Content: SkillsOverview },
  about:      { title: 'About Me',           Content: AboutOverview}
} as const

export type SectionKey = keyof typeof SECTIONS

export default function OverviewCard({ active, onChange, onClose }: OverviewCardProps) {
    const { title, Content } = SECTIONS[active]
    return (
        <div className="h-dvh w-full py-10 pr-10">
            <div className="flex flex-col h-full p-7 border border-zinc-500">
                <div className="flex flex-row justify-between">
                    <h1 className="text-zinc-300 text-xl pt-0">{title}</h1>
                    <button onClick={onClose}>
                        <IoClose className="size-7 text-zinc-400"/>
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto">
                    <Content />
                </div>

                <nav className="mt-4 flex gap-7 py-3 justify-center items-center">
                    {(Object.keys(SECTIONS) as SectionKey[]).map((key) => (
                        <button
                            key={key}
                            onClick={() => onChange(key)}
                            className={key === active ? 'text-white underline underline-offset-4 lowercase' : 'text-zinc-500 hover:text-zinc-300 lowercase'}
                        >
                            {SECTIONS[key].title}
                        </button>
                    ))}
                </nav>
            </div>
        </div>
    )
};
