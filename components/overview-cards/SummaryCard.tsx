import Link from "next/link"

interface SummaryCardProps {
    title: string
    description: string
    link: string | null
}

export default function SummaryCard({ title, description, link = null }: SummaryCardProps) {
    return (
        link ? (
            <Link href={link}>
                <div className="flex flex-col border border-zinc-400 p-4 hover:bg-zinc-700">
                    <h1 className="mb-3 font-bold">{title}</h1>
                    <p className="text-sm">{description}</p>
                </div>
            </Link>
        ) : (
            <div className="flex flex-col border border-zinc-400 p-4 hover:bg-zinc-700">
                <h1 className="mb-3 font-bold">{title}</h1>
                <p className="text-sm">{description}</p>
            </div>
        )
    )
};
