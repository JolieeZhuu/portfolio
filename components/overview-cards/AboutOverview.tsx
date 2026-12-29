export default function AboutOverview() {
    return (
        <div className="text-zinc-300 flex flex-col gap-2">
            <div>
                <h1 className="text-xl">About Me</h1>
            </div>
            <div className="flex items-start gap-5">
                <div className="flex gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-600"></span>
                    <p className="text-zinc-600 text-sm">Anther</p>
                </div>
                <div className="flex gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-600"></span>
                    <p className="text-zinc-600 text-sm">Stamen</p>
                </div>
            </div>
            <div className="flex flex-col gap-5 mt-3">
                <div>
                    Hey there! I'm Jolie, a computer science specialist at the University of Toronto pursuing a minor in statistics. One of my favourite passtimes is to learn and try new things. Recently I've been interested in computer vision, perception engineering, and multi-view reconstruction, and was offered a research developer role with UTMIST's research team to design a novel pipeline and improve urban planning digitally! 
                </div>
                <div>
                    In general, I have knowledge in software development, design, cryptography, and programming through hackathons, personal/academic projects, club activities, and previous work experience. I aim to discover work/research in the intersections of software engineering, machine learning, and cybersecurity, to protect user privacy and build concrete systems that mitigate threats and attacks. So I hope you enjoy venturing through my portfolio and learn about my journey. Thanks for visiting my website :)
                </div>
                <div>
                    <h1 className="text-lg mb-2">Recent Updates</h1>
                    <ul className="list-disc pl-5 space-y-1">
                        <li>Incoming Systems Developer @ HOOPP</li>
                        <li>Error-Correcting Codes Mathematical Survey Paper</li>
                        <li>Benchmark Analysis of 5 Classic and Deep Learning Models for Deepfake Detection</li>
                    </ul>
                </div>
            </div>
        </div>
    )
};
