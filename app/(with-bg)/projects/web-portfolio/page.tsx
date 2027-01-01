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
import welcomeShot from "@/public/projects/portfolio/welcomeShot.png"
import projectsShot from "@/public/projects/portfolio/projectsShot.png"
import projectsZoom from "@/public/projects/portfolio/projectsZoom.png"
import skillsShot from "@/public/projects/portfolio/skillsShot.png"
import skillsZoom from "@/public/projects/portfolio/skillsZoom.png"
import galleryShot from "@/public/projects/portfolio/galleryShot.png"
import educationShot from "@/public/projects/portfolio/educationShot.png"
import educationZoom from "@/public/projects/portfolio/educationZoom.png"

const WIREFRAMES = [welcomeShot, projectsShot, projectsZoom, galleryShot, skillsShot, skillsZoom, educationShot, educationZoom]

export default function Portfolio() {
    return (
        <div className="flex flex-col gap-5 flex-wrap justify-center p-10 md:mx-30 lg:mx-100 text-zinc-300">
            <Link href="/projects" className="flex flex-row gap-2 text-zinc-500 ml-[-5] hover:text-white">
                <ChevronLeft />
                <p>Return to Project Gallery</p>
            </Link>
            <h1 className="text-2xl pb-5 border-b border-zinc-600 font-bold">Web Portfolio</h1>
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
                                    NextJS, ThreeJS, Tailwind
                                </div>
                            </td>
                            <td className="flex flex-col gap-1 justify-center items-center">
                                <a 
                                href="https://github.com/JolieeZhuu/portfolio" 
                                target="_blank" 
                                rel="noopener noreferrer" 
                                className="flex gap-2 hover:border-b hover:border-zinc-400">
                                    Repository <ExternalLink className="size-4"/>
                                </a>
                                <a 
                                href="https://www.joliezhu.me/" 
                                target="_blank" 
                                rel="noopener noreferrer" 
                                className="flex gap-2 hover:border-b hover:border-zinc-400">
                                    Website <ExternalLink className="size-4"/>
                                </a>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <div className="flex flex-col gap-3">
                <h2 className="text-xl font-semibold">Project Overview</h2>
                <p>Welcome to my website! I hope you liked the animations from the home page and everywhere else. This project is probably one of the most enjoyable ones I've created, simply because I've had a soft spot for design. It features an interactive 3D model attributed to <span> </span>
                    <a 
                    className="underline" 
                    href="https://skfb.ly/6V9YF" 
                    target="_blank" 
                    rel="noopener noreferrer">
                        sligocreatures' "Lilies" (CC BY 4.0)
                    </a>
                . Specific components of the flower redirects the user to different aspects of my portfolio, namely Projects, Experience, Education & Skills, and About Me. I highlight my favourite or relevant works within each overview. Thanks for visiting!
                </p>
            </div>
            <div className="flex flex-col gap-3">
                <h2 className="text-xl font-semibold">Features</h2>
                <ul className="grid md:grid-cols-2 list-disc pl-5">
                    <li>Interactive 3D flower model</li>
                    <li>X-ray window activated by hovering; follows cursor</li>
                    <li>Overview panels activated by clicking</li>
                    <li>Mobile friendly</li>
                    <li>Redirects to an animated project gallery</li>
                </ul>
            </div>
            <div className="flex flex-col gap-3">
                <h2 className="text-xl font-semibold">Dev Logs</h2>
                <div>
                    <h3 className="text-lg font-medium">Inspirations</h3>
                    <p className="mb-5">
                        For those who don't know, I actually had a different website a few months ago that was inspired by MonkeyType's UI (I am an avid typer). After delving into some <span> </span> <a className="underline" href="https://www.awwwards.com/websites/" target="_blank" rel="noopener noreferrer">insane award-winning websites</a> (<a className="underline" href="https://drone.riotters.com/" target="_blank" rel="noopener noreferrer">this one's my favourite!</a>), I wanted a portfolio that looked cleaner, featured more animations, and yet was still unique among all other websites I've come across. Recently, I read a novel called Villains are Destined to Die, and remembered a scene where the second male lead reveals to the female lead his subconsciousness, which grew a single flower representing unrequited, imperfect love. The idea of revealing one's consciousness like so stuck with me, and I attempted to portray something similar through this portfolio. The lily illustrates my growth in the tech industry; the flowers demonstrate the projects I want to show off proudly, which are supported by the experience I'm currently receiving (leaves and buds). Without any education or skills, however, this lily wouldn't even be blooming, hence they are represented by the stems.
                    </p>
                    <p>I also got the idea of setting up an x-ray flower with a glassy flower filter window to further amplify the setting, and this was taken from a few Pinterest posts I've found. And yes, x-ray scans of flowers exist!</p>
                </div>
                <div>
                    <h3 className="text-lg font-medium">Wireframes</h3>
                    <p className="mb-3">Most of the time I stray from my initial designs. I wouldn't say this project was any different, but I had a difficult time choosing how I should model the flower. It didn't sit right with me to AI generate a flower to fit my needs, especially as it was the centre of my portfolio, but I also didn't want to learn Blender due to time constraints (that might be a good side project, who knows!). I figured to check out SketchFab and got some really cool free models (thank you to the creators!!), and I guess you know how the rest goes. Anyways, here were some of my initial design drafts using Figma:</p>
                    <Carousel>
                        <CarouselContent>
                            {
                                WIREFRAMES.map((item, idx) => (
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
                </div>
            </div>
            <div>
                Written by: Jolie Zhu :)
            </div>
        </div>
    )
};
