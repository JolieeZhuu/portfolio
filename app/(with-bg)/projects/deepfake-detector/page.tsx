import Link from "next/link"
import { ChevronLeft, ExternalLink } from "lucide-react"
import PdfViewerClient from "@/components/projects/PdfViewerClient"
import Image from "next/image"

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
                            <td className="text-green-600">Complete</td>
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
                <p>Our pipeline for this project is shown below:</p>
                <div className="flex justify-center items-center">
                    <Image
                        src="/projects/deepfake-detector/deepfakePipeline.png"
                        alt="Deepfake Detector Pipeline"
                        width={700}
                        height={500}
                        className="p-3 border border-zinc-500"
                    />
                </div>
                <p>Briefly, our pre-processing involved standardizing image sizes to 224 x 224, and utilizing data augmentation to improve generalized learning (and prevent overfitting) through image rotations and flips. We then applied feature extraction using a frozen backbone CNN, and then every model required standard/min-max scaling (excluding RF as scaling has no impact). My work was primarily in feature extraction and optimizing logistic regression and SVM models, but I also supported my team members through code reviews. I will discuss my responsibilities in further detail.</p>
                <div>
                    <h3 className="text-lg font-medium">Feature Extraction</h3>
                    <div className="flex flex-col gap-4">
                        <p>It is difficult for a model to perform well on raw pixel data, especially in order to solve a problem requiring lots of detailed information. To avoid this, we opted for Resnet-18, a frozen backbone CNN, for feature extraction. Instead of taking only the last output layer, I decided that pooling all 4 residual layers would be more beneficial. This gave us 960-dimensional embeddings to work with.</p>
                        <p>Reflecting on our results, however, I believe our choice of feature extracting may have had a major impact on the performance for CNNs. We expected it to perform the best (hovering around high 80s to low 90s) given other papers analyzing and comparing similar models on similar problems, yet its accuracy was below the best SVM model. The reason we chose Resnet-18 was because it would be difficult to train KNNs and RFs with higher-dimensional datasets, but seeing how CNN also performs its own feature extraction, I want to see if applying various layers would necessarily hinder CNN performance. When I get the chance to, I'll come back to this project and attempt to use different extractors, such as Resnet-50, CLIP, and DINOv2. </p>
                    </div>
                </div>
                <div>
                    <h3 className="text-lg font-medium">Logistic Regression (LR) Models</h3>
                    <div>
                        <p>LR models are probabilities models with linear decision boundaries used to solve classification problems. The following models were trained (or attempted to be trained with): LR with no feature mapping, LR with RBF feature mapping, LR with polynomial feature mapping trained on both a standard and min-max scaled dataset. Min-max performed ever so slightly better. Now, I say I attempted to train some of the models because tuning polynomial degrees of more than 2 proved to be incredibly difficult. This is because of our high dimensional data. Additionally, LR feature mapping is pretty mathematically and computationally expensive. Hence, no feature mapping produced the best results:</p>
                        <table className="justify-left text-center w-full table-fixed my-4">
                            <thead>
                                <tr className="border border-zinc-500">
                                    <th>Model</th>
                                    <th>Accuracy</th>
                                    <th>Precision</th>
                                    <th>Recall</th>
                                    <th>F1 Score</th>
                                    <th>FN Rate</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr className="border border-zinc-500">
                                    <td>Logistic Regression (no feature mapping)</td>
                                    <td>78.73%</td>
                                    <td>79%</td>
                                    <td>78%</td>
                                    <td>78%</td>
                                    <td>21.93%</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
                <div>
                    <h3 className="text-lg font-medium">Support Vector Machines (SVM)</h3>
                    <div>
                        <p>SVMs are geometric-based models that also use linear (or hyperplane) decision boundaries to solve classification problems. It is different from LR because it is not probability-based, and because feature mapping is embedded in the model through something called the kernel trick! Similar to LR, we tested on linear, RBF, and polynomial kernels under standard scaling conditions. This makes sense as polynomial-kernel SVMs perform better on higher-dimensional data. In fact, this model produced the highest accuracy of all models trained. Here are our results:</p>
                        
                        <table className="justify-left text-center w-full table-fixed my-4">
                            <thead>
                                <tr className="border border-zinc-500">
                                    <th>Model</th>
                                    <th>Accuracy</th>
                                    <th>Precision</th>
                                    <th>Recall</th>
                                    <th>F1 Score</th>
                                    <th>FN Rate</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr className="border border-zinc-500">
                                    <td>SVM (polynomial kernel)</td>
                                    <td>81.80%</td>
                                    <td>82%</td>
                                    <td>82%</td>
                                    <td>82%</td>
                                    <td>18.27%</td>
                                </tr>
                            </tbody>
                        </table>
                        <p>The only big issue with SVM training was the amount of time it took to iterate through all its hyperparameters. If I had a better idea of the range, I could have reduced the size of the interval and the hyperparameter count. I believe this is where I could have resorted to heuristical data and previous studies on the analysis of models solving deepfake classification problems. Despite this, I still found this project to be a very helpful push in my ML journey! With all that being said, feel free to read through our paper below.</p>
                    </div>
                </div>
            </div>
            <div className="flex flex-col gap-3">
                <h2 className="text-xl font-semibold">Paper</h2>
                <PdfViewerClient fileUrl='/projects/deepfake-detector/Comparative_Analysis_on_Machine_Learning_Models_for_Image-Based_Deepfake_Detection.pdf'/>
            </div>
            <div>
                Written by: Jolie Zhu :)
            </div>
        </div>
    )
};
