import { type Side } from "@/app/(with-bg)/home/page";

export default function DiagonalLine({ h, v, label, L = 56 }: Side & { label: string; L?: number}) {
    const x1 = h === 'left' ? L : 0
    const y1 = v === 'top' ? L : 0
    const x2 = L - x1
    const y2 = L - y1

    return (
        <div
            className="absolute"
            style={{
                width: L,
                height: L,
                [h === 'left' ? 'right' : 'left']: '100%', // sit just outside the box
                [v === 'top' ? 'bottom' : 'top']: '100%',
            }}
        >
            <svg width={L} height={L} className="overflow-visible">
                <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="white" strokeWidth={1} />
            </svg>
            <span
                className="absolute whitespace-nowrap p-1 text-sm text-white"
                style={{
                    left: x2,
                    top: y2,
                    // push the text away from the line so it doesn't overlap
                    transform: `translate(${h === 'left' ? '-100%' : '0'}, ${v === 'top' ? '-100%' : '0'})`,
                }}
            >
                {label}
            </span>
        </div>
    )
};
