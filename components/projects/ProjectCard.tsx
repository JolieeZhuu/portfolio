import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import Image from "next/image"

const TAG_HOVER: Record<string, string> = {
  Complete: 'hover:bg-green-700',
  Ongoing: 'hover:bg-yellow-700',
}

export default function ProjectCard({ label, tags, img }: { label: string, tags: string[], img: string }) {
    const link = label.replaceAll(" ", "-").toLowerCase()

    return (
        <Link href={`/projects/${link}`}>
            <div>
                <div className="relative border border-zinc-400 h-75 w-full">
                    <Image
                        src={img}
                        alt={img}
                        fill
                        sizes="(max-width: 768px) 100vw, 256px"
                        className="object-cover"
                    />
                </div>
                <div className="flex mt-2 justify-between">
                    <div>{label}</div>
                    <div className="flex gap-2">
                        {
                            tags && tags.map((item, idx) => (
                                <Badge key={idx} className={cn(`bg-transparent border border-zinc-400 `,
                                    TAG_HOVER[item] ?? "hover:bg-zinc-600"
                                )}>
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
