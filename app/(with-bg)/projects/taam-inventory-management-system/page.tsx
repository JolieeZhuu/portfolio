import Link from "next/link"
import { ChevronLeft, ExternalLink } from "lucide-react"
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel"
import Image from "next/image"
import taamData from "@/public/projects/taam/taamData.png"
import taamDesign from "@/public/projects/taam/taamDesign1.png"
import taamFlowchart1 from "@/public/projects/taam/taamFlowchart1.png"
import taamFlowchart2 from "@/public/projects/taam/taamFlowchart2.png"

const IMAGES = [taamData, taamDesign, taamFlowchart1, taamFlowchart2]

export default function Portfolio() {
    return (
        <div className="flex flex-col gap-5 flex-wrap justify-center p-10 md:mx-30 lg:mx-100 text-zinc-300">
            <Link href="/projects" className="flex flex-row gap-2 text-zinc-500 ml-[-5] hover:text-white">
                <ChevronLeft />
                <p>Return to Project Gallery</p>
            </Link>
            <h1 className="text-2xl pb-5 border-b border-zinc-600 font-bold">TAAM Inventory Management System</h1>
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
                                    Android Studio, Firebase, Java
                                </div>
                            </td>
                            <td className="flex flex-col gap-1 justify-center items-center">
                                <a 
                                href="https://github.com/JolieeZhuu/taam-app" 
                                target="_blank" 
                                rel="noopener noreferrer" 
                                className="flex gap-2 hover:border-b hover:border-zinc-400">
                                    Repository <ExternalLink className="size-4"/>
                                </a>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <div className="">
                <h2 className="text-xl font-semibold">Project Overview</h2>
                <p>The TAAM Inventory Management System is an Android application that we developed in order to help the staff of the Toronto Asian Art Museum (TAAM) with storing their inventory of artifacts, adding/editing/deleting artifacts, and displaying it online for any authenticated users to interact with via comment sections, saved collections, and likes.</p>
            </div>
            <div className="">
                <h2 className="text-xl font-semibold">Features</h2>
                <ul className="list-disc pl-5 grid md:grid-cols-2">
                    <li>Robust user login/signup through email</li>
                    <li>Admin and general user interfaces</li>
                    <li>Artifact gallery view with pagination</li>
                    <li>Artifact filtering and keyboard search</li>
                    <li>Expanded artifact view with like/save buttons</li>
                    <li>Comment section per artifact</li>
                    <li>Ability to save artifacts to a collection</li>
                    <li>Admins can edit artifacts and manage comments</li>
                </ul>
            </div>
            <div className="">
                <h2 className="text-xl font-semibold">Dev Logs</h2>
                <p>To complete this project in 1 month, we (6 members), sought to have 2 sprints with biweekly standup meetings. Our goal in the first sprint was to complete all the necessary functions that we defined through user stories and planning. We would then add any additional features that we thought were beneficial to users, and finish our final testing and documentation for the second sprint.</p>
                <div className="mt-5">
                    <h3 className="text-lg font-medium">Planning & Architecture</h3>
                    <p>Before even delving into how our app would look like, we needed to define our application features (aka user stories). They are highlighted under the Features section, but follow a more rigid structure that describes the audience, the goal, and the reason for implementation. For instance, we would define keyboard searching like so:</p>
                    <p className="italic my-5">As a general user, I want to be able to look up an artifact of choice, so that I can find artifacts a lot more efficiently without scrolling through the gallery.</p>
                    <p>With this set of user stories, we would now have a better visualization of our Android app. Our next steps were to design several flowcharts outlining the structure of data and the flow of user interactions. A few samples are provided below:</p>
                    <Carousel className="my-3">
                        <CarouselContent>
                            {
                                IMAGES.map((item, idx) => (
                                    <CarouselItem key={idx} className="md:basis-1/3">   
                                        <div className="relative w-full h-[375px] md:h-[230px] overflow-hidden border bg-black">
                                            <Image
                                                src={item}
                                                alt={`Wireframe ${idx}`}
                                                className="object-contain"
                                            />
                                        </div>
                                    </CarouselItem>
                                ))
                            }
                            
                        </CarouselContent>
                        <CarouselPrevious className="border border-zinc-300 text-zinc-300 bg-transparent hover:bg-zinc-500"/>
                        <CarouselNext className="border border-zinc-300 text-zinc-300 bg-transparent hover:bg-zinc-500"/>
                    </Carousel>
                    <p>I chose to design our database. It was slightly different from what I was used to since Firebase is a non-relational database, which required me to draw non-relational diagrams instead of relational (like in <a href="/projects/art-log" className="underline">Art Log</a>). It ended up being similar to a key-value structure, which made it pretty simple! Some things I learned from structuring databases were the importance of ID and confirming designs before developing. While there may be unique identifiers that are not ID (randomly-generated integers), I personally believe it is still useful to keep them. It would have made developing a lot easier if I had thought of this beforehand, because changing up the database structure also messed up the test objects we had at that time.</p>
                </div>
                <div className="mt-5">
                    <h3 className="text-lg font-medium">Developing & Testing</h3>
                    <p>Each member prototyped their respective pages on their own branches while I implemented asynchronous functions so we could quickly connect them together by the end of sprint 1. Since I had the data structure in mind, every entity was a class, and every key under that entity was one of its fields. Repositories were used to connect those classes with database functions. The only thing I was hesistant on was having classes of the same important depending on each other. But of course, SOLID principles are only a suggestion, not something that needs to be followed. The largest hurdle we had to face was merging all our branches together. There were quite a lot of merge conflicts because we rarely made PRs until the end, and I believe that was a big lesson to learn: merge to main more. This would have prevented significant deviations from each branch. </p>
                    <p className="mt-5">Besides that, I had a lot of fun testing our functions through integration, unit, and mock tests. It turns out that Android's asynchronous are almost analagous to Javascript's in terms of behaviour! I mainly worked with integration testing to ensure that the database functions were working properly. Going forward, however, I should utilize Mock objects more for functionality testing, and keep integration testing as the method that ensures the database and UI are responsive.</p>
                </div>
            </div>
        </div>
    )
};
