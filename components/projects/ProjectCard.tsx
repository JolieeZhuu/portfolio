import Link from "next/link"
import { Badge } from "@/components/ui/badge"

export default function ProjectCard({ label, tags }: { label: string, tags: string[] }) {
    const link = label.replaceAll(" ", "-").toLowerCase()

    return (
        <Link href={`/projects/${link}`}>
            <div className="p-5">
                <div className="border border-zinc-400 h-75">

                </div>
                <div className="flex mt-2 justify-between">
                    <div>{label}</div>
                    <div className="flex gap-2">
                        {
                            tags && tags.map((item, idx) => (
                                <Badge key={idx} className="bg-transparent border border-zinc-400 hover:bg-zinc-600">
                                    {item}
                                </Badge>
                            ))
                        }
                    </div>
                </div>
            </div>
        </Link>
    )
};
