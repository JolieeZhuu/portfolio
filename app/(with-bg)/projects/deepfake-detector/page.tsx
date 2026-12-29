import Link from "next/link"
import { ChevronLeft, ExternalLink } from "lucide-react"
import PdfViewerClient from "@/components/projects/PdfViewerClient"

export default function Deepfake() {
    return (
        <div className="flex flex-col gap-5 flex-wrap justify-center p-10 md:mx-30 lg:mx-100 text-zinc-300">
            <Link href="/projects" className="flex flex-row gap-2 text-zinc-500 ml-[-5] hover:text-white">
                <ChevronLeft />
                <p>Return to Project Gallery</p>
            </Link>
            <h1 className="text-2xl pb-5 border-b border-zinc-600 font-bold">Deepfake Detector</h1>
            <div className="border-b border-zinc-600 pb-5">
                <table className="justify-left text-center w-full table-fixed">
                    <thead className="">
                        <tr>
                            <th>Status</th>
                            <th>Tech Stack</th>
                            <th>Links</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>Complete</td>
                            <td>
                                <div className="border-b border-transparent">
                                    Numpy, Pandas, Pytorch
                                </div>
                            </td>
                            <td className="flex flex-col gap-1 justify-center items-center">
                                <a 
                                href="https://github.com/JolieeZhuu/deepfake-detector" 
                                target="_blank" 
                                rel="noopener noreferrer" 
                                className="flex gap-2 hover:border-b hover:border-zinc-400">
                                    Repository <ExternalLink className="size-4"/>
                                </a>
                                <a 
                                href="https://github.com/JolieeZhuu/deepfake-detector/blob/main/Research_Paper.pdf" 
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
            <div className="flex flex-col gap-3">
                <h2 className="text-xl font-semibold">Project Overview</h2>
                <p>Deepfake Detector is a project that benchmarks five classic and deep learning models in order to solve an ongoing classification problem: determining whether audiovisual media is deepfake (i.e., AI-generated). Identity theft is a prominent method for cybersecurity and social engineering attacks, thus we narrowed our scope to images of human faces to simplify the problem. We used the MDST project W24 rvf10k dataset that features 10K images, split into 7:3 train-test ratio. Our models are: KNN classifier, random forest, logistic regression classifier, radial-basis function and polynomial kernel-based SVMs, and a convolution neural network. Our findings are described in the paper and Jupyter Notebooks located in our repository.</p>
            </div>
            <div className="flex flex-col gap-3">
                <h2 className="text-xl font-semibold">Dev Logs</h2>
                <p>A work in progress!</p>
            </div>
            <div className="flex flex-col gap-3">
                <h2 className="text-xl font-semibold">Paper</h2>
                <PdfViewerClient fileUrl='/projects/Comparative_Analysis_on_Machine_Learning_Models_for_Image-Based_Deepfake_Detection.pdf'/>
            </div>
        </div>
    )
};
