import Link from "next/link"
import { ChevronLeft, ExternalLink } from "lucide-react"
import PdfViewerClient from "@/components/projects/PdfViewerClient"

export default function ECC() {

    return (
        <div className="flex flex-col gap-5 flex-wrap justify-center p-10 md:mx-30 lg:mx-100 text-zinc-300">
            <Link href="/projects" className="flex flex-row gap-2 text-zinc-500 ml-[-5] hover:text-white">
                <ChevronLeft />
                <p>Return to Project Gallery</p>
            </Link>
            <h1 className="text-2xl pb-5 border-b border-zinc-600 font-bold">ECC Mathematical Survey Paper</h1>
            <div className="border-b border-zinc-600 pb-5">
                <table className="justify-left text-center w-full table-fixed">
                    <thead className="">
                        <tr>
                            <th>Status</th>
                            <th>Tools</th>
                            <th>Links</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>Complete</td>
                            <td>
                                <div className="border-b border-transparent">
                                    LaTeX
                                </div>
                            </td>
                            <td className="flex flex-col gap-1 justify-center items-center">
                                <a 
                                href="https://github.com/Aaron-Wang4932/ecc-paper" 
                                target="_blank" 
                                rel="noopener noreferrer" 
                                className="flex gap-2 hover:border-b hover:border-zinc-400">
                                    Repository <ExternalLink className="size-4"/>
                                </a>
                                <a 
                                href="https://github.com/Aaron-Wang4932/ecc-paper/blob/main/An_Exploration_of_the_Basics_of_Error_Correcting_Codes_Aaron_Amy_Jolie.pdf" 
                                target="_blank" 
                                rel="noopener noreferrer" 
                                className="flex gap-2 hover:border-b hover:border-zinc-400">
                                    Paper <ExternalLink className="size-4"/>
                                </a>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <div>
                Authors: Aaron Wang, Amy Zhang, Jolie Zhu
            </div>
            <div className="flex flex-col gap-3">
                <h2 className="text-xl font-semibold">Abstract</h2>
                <p>Reliable transmission of data through noisy channels and subsequent corruption motivates the study of error-correcting codes. The challenge lies in balancing efficiency of data representation with tolerance and robustness against error. In this paper, we establish the foundational mathematics underpinning coding theory through the concepts of Hamming distance & weights, and characterize error detection and correction capabilities of general codes. We then explore and prove the Sphere-Packing, Singleton, and Gilbert-Varshamov bounds on code size. Thereafter, we investigate linear codes, exploit their algebraic structure to encode and decode through generator and parity-check matrices, cosets, and vector syndromes. We further examine perfect codes, duality and self-duality, and consolidate these ideas through the study of perfect codes such as Hamming and Golay codes.</p>
            </div>
            <div className="flex flex-col gap-3">
                <h2 className="text-xl font-semibold">Dev Logs & Paper Summary</h2>
                <p>A work in progress!</p>
            </div>
            <div className="flex flex-col gap-3">
                <h2 className="text-xl font-semibold">Paper</h2>
                <PdfViewerClient fileUrl='/projects/An_Exploration_of_the_Basics_of_Error_Correcting_Codes_Aaron_Amy_Jolie.pdf'/>
            </div>
        </div>
    )
};
