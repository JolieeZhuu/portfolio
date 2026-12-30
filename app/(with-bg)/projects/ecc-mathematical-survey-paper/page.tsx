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
                            <td className="text-green-600">Complete</td>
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
            <h2 className="text-xl font-semibold mt-4">Digestible Summaries</h2>
            <table className="text-left mb-4">
                <tbody>
                    <tr>
                        <th className="border border-zinc-400 w-1/3 p-3">Topic 1: ECC Bounds</th>
                        <th className="border border-zinc-400 p-3 font-normal">
                            <ul className="list-disc pl-5">
                                <li>ECCs are defined by codewords (belonging to a code set), which are strings encoded by some encryption system. Their purpose is to be associated as the "correct" string for some corrupted message</li>
                                <li>ECCs can detect errors and sometimes (never always) correct them. The extent of correction is determined by some tolerance value described by the ECC and its minimum Hamming distance (difference in coordinates of 2 codewords of equal length). This means ECCs aren't always effective. But can we measure this?</li>
                                <li>The reliability and effectiveness of ECCs can be expressed by lower bounds (Gilbert-Varshamov) and upper bounds (Hamming, Singleton) in terms of how well the code set covers all sequences of our alphabet given some length n.</li>
                            </ul>
                        </th>
                    </tr>
                    <tr>
                        <th className="border border-zinc-400 w-1/3 p-3">Topic 2: Linear Codes, Cosets, Syndrome Decoding</th>
                        <th className="border border-zinc-400 p-3 font-normal">
                            <ul className="list-disc pl-5">
                                <li>Linear ECCs are vector spaces. Using these properties, we can construct all codewords through a generator matrix, whose rows span our space. Thus, we've defined our ECC with a code set.</li>
                                <li>To detect, with use a parity matrix and matrix multiply with our received message. A non-zero result guarantees an error occurred.</li>
                                <li>To correct, we must find the most likely error. We can define cosets (all possible errors of some vector when added with all codewords), match our received message to one of those errors, and map it back to some codeword. The correction is the codeword.</li>
                                <li>That's pretty expensive computationally though, so instead, we use a property where there is a value that remains the same throughout all strings in a coset: the syndrome. We find the syndrome of our received message, and find the coset leader instead (most likely error), then subtract it from our message to get the correction.</li>
                            </ul>
                        </th>
                    </tr>
                    <tr>
                        <th className="border border-zinc-400 w-1/3 p-3">Topic 3: Golay Codes</th>
                        <th className="border border-zinc-400 p-3 font-normal">
                            <ul className="list-disc pl-5">
                                <li>Dual codes contain the set of vectors orthogonal to all codewords. Self-dual is when both the code set and orthogonal set are the same. Why do we care? We get some pretty cool properties and constructions resulting from such algebraic properties.</li>
                                <li>Perfect codes turn our Hamming upper bound into an equality. Intuitively, you can correct any corrupted message so long as it remains under the tolerance we defined before. Not all codes can do this, but Hamming codes and binary Golay codes are examples.</li>
                                <li>Golay codes are pretty cool because you can construct them geometrically using stuff like isocahedrons. There are binary and ternary types, but our paper only discusses binary (i.e., alphabet is 0s and 1s). Extended binary has an extra parity bit, and is self-dual, whereas perfect binary is...perfect!</li>
                            </ul>
                        </th>
                    </tr>
                </tbody>
            </table>
            <div className="flex flex-col gap-3">
                <h2 className="text-xl font-semibold">Paper</h2>
                <PdfViewerClient fileUrl='/projects/An_Exploration_of_the_Basics_of_Error_Correcting_Codes_Aaron_Amy_Jolie.pdf'/>
            </div>
        </div>
    )
};
