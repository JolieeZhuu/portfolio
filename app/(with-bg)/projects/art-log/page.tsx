import Link from "next/link"
import { ChevronLeft } from "lucide-react"
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel"
import Image from "next/image"
import artlogChart from "@/public/projects/art-log/artlogChart.png"
import artlogERDiagram from "@/public/projects/art-log/artlogERDiagram.png"
import artlogForm from "@/public/projects/art-log/artlogForm.png"
import artlogLogin from "@/public/projects/art-log/artlogLogin.png"
import artlogNav from "@/public/projects/art-log/artlogNav.png"
import artlogPay from "@/public/projects/art-log/artlogPay.png"
import artlogStud from "@/public/projects/art-log/artlogStud.png"

const IMAGES = [artlogERDiagram, artlogLogin, artlogNav, artlogStud, artlogForm, artlogChart, artlogPay]


export default function ArtLog() {
    return (
        <div className="flex flex-col gap-5 flex-wrap justify-center p-10 md:mx-30 lg:mx-100 text-zinc-300">
            <Link href="/projects" className="flex flex-row gap-2 text-zinc-500 ml-[-5] hover:text-white">
                <ChevronLeft />
                <p>Return to Project Gallery</p>
            </Link>
            <h1 className="text-2xl pb-5 border-b border-zinc-600 font-bold">Art Log</h1>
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
                            <td className="text-yellow-600">Ongoing</td>
                            <td>Spring Boot, React + Vite, Supabase</td>
                            <td>Private (for small business)</td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <div className="">
                <h2 className="text-xl font-semibold mb-2">Project Overview</h2>
                <p>Art Log is a web application I am currently building for the front-desk workers at my local art studio. It is intended to automate tasks for the front-desk workers, such managing student attendances and payment processes. It features a RBAC authentication system, automatic announcement calls, search tables, and studio statistics and summaries. This was actually my very first full-stack application, and I've been working on it for around 2 years now! I'm hoping to complete it in 2027 :D</p>
            </div>
            <div>
                <h2 className="text-xl font-semibold mb-2">Features</h2>
                <ul className="grid md:grid-cols-2 list-disc pl-5">
                    <li>Strict login with email verification & OTP</li>
                    <li>Automated attendance tracking for students</li>
                    <li>Automated announcement calls (using TTS)</li>
                    <li>Searchable data tables by day of week or student</li>
                    <li>Archive folder for payment tables per student</li>
                    <li>Form validation for creating/deleting tables</li>
                    <li>Time slot schedules showing room capacity</li>
                </ul>
                <p className="mt-3">I have also done an Alpha test deploying my application via Amazon Web Services for backend and Render for frontend, then seamlessly connecting them through Cors and Security Configurations.</p>
            </div>
            <div>
                <h2 className="text-xl font-semibold mb-2">Incoming Features</h2>
                <ul className="grid md:grid-cols-2 list-disc pl-5">
                    <li>Tutorial specific attendance setup</li>
                    <li>Calendar widget marking holidays</li>
                    <li>Automating classes to accomodate holidays</li>
                    <li>Easy data transfer method through CSV imports</li>
                </ul>
                <p className="mt-3">Communication has been consistent with my client, and they've been wanting a lot of interesting features that will benefit their own customers to efficiently track student homework and attendances! I look forward to continue working on such tasks and help transfer their data over to a new app.</p>
            </div>
            <div>
                <h2 className="text-xl font-semibold mb-2">Dev Logs</h2>
                <p>From designing ER diagrams to creating SQL schemas and applying these models into a common layout, controller-service-repository, to construct Java REST APIs, there's a lot to talk about, so let's jump right in!</p>
                <div className="mt-5">
                    <h3 className="text-lg font-medium">Planning</h3>
                    <p>Before coding, I had to discuss with my client their needs for this project. Their current setup was a very complex, high-maintenance Google spreadsheet with complex scripts that anyone could touch. There was no security, division in permissions, and limited versioning. That's why Java was a great option because of its OOP paired with Spring Boot for lightweight development.</p>
                    <p className="mt-3">After further conversations, I began creating some rough drafts on Figma designs (low to mid-fidelity wireframes), as well as an ER diagram that acts as the basis of my database structure and backend:</p>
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
                    <p>I had to also decide what other components of my tech stack I would use. I originally started off with a local PostgreSQL server. It seemed harder to manage, however, and I wasn't sure how easily I could connect it altogether when deploying, so I ended up migrating to Supabase since it's on the cloud and has a wide community. It was also pretty obvious to choose React as my first frontend framework to learn. Funnily enough, I started off with vanilla Javascript, HTML, and CSS before realizing such frameworks and component libraries (like ShadCN) existed to make your life easier!</p>
                </div>
                <div className="mt-5">
                    <h3 className="text-lg font-medium">Developing</h3>
                    <p>Coming soon!</p>
                </div>
                <div className="mt-5">
                    <h3 className="text-lg font-medium">Alpha Testing</h3>
                    <p>Coming soon!</p>
                </div>
            </div>
        </div>
    )
};
