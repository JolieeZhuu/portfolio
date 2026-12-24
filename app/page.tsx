"use client"

import { TypeAnimation } from "react-type-animation";
import TypeIt from "typeit-react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Badge } from "@/components/ui/badge";

import { type ChangeEvent, useCallback, useState } from 'react';
import { Button } from "@/components/ui/button";

import dynamic from 'next/dynamic'
const Test = dynamic(() => import('./(with-bg)/home/page'), { ssr: false })


export default function Home() {

    const router = useRouter();

    function sendToHomePage() {
        console.log("clicked")
        router.push('/home')
    }

    return (
        <div className="flex flex-col items-center justify-center h-screen gap-10 text-zinc-400">
            <div className='pointer-events-none absolute bottom-0 left-0 right-0 top-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-size-[35px_34px] mask-[radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]'></div>
            <div className="">
                <h2 className="text-left">WELCOME TO</h2>
                <h1 className="text-5xl text-center">Jolie Zhu's</h1>
                <h2 className="text-right">ONE FLOWER GARDEN :)</h2>
            </div>

            <div className="max-w-sm text-center">
                <p>A repository of my accomplishments and things I’m currently growing.</p>
            </div>

            <Button className="bg-transparent border-zinc-500 p-7 hover:bg-zinc-700" variant="default" onClick={sendToHomePage}>click to enter garden</Button>
            {/* will need animation upon entering garden (like float up) */}
        </div>
    )
}