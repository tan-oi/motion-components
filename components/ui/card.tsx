"use client"
import { X } from "lucide-react";
import Image from "next/image";

export  function Card() {
    return (
        <>
        <div className="w-72 min-h-[26rem] h-[26rem] rounded-xl shadow-xl p-6 flex flex-col text-neutral-950">
           
           <h2 className="font-bold text-md">
            UI components
           </h2>
           <p className="text-neutral-400 text-[8px] mt-2">
            A collection of beautiful UI components, let's get on with it.
           </p>
           <div className="flex items-center justify-center">
                <button className="flex items-center gap-1 text-[10px] mt-4 shadow-xl rounded-md px-2 py-1">
                    <Image width={50} height={50} 
                    className="h-4 w-4"
                    src="/vercel.svg" alt="Logo"/>
                    Aceternity
                <X className="h-3 w-3 cursor-pointer text-neutral-400"/>
                </button>
           </div>
           <div className="mt-3 flex-1 bg-gray-100 rounded-lg border border-dashed border-neutral-200 relative">
            <div className="absolute inset-0 h-full w-full bg-white rounded-lg divide-y divide-neutral-500">
               <div className="p-4 text-md flex items-start">
                
               </div>
            </div>
           </div>
        </div>
        </>
    )
}