"use client"
import React from "react"
import {Label} from "@/components/ui/label"
import {Input} from "@/components/ui/input"
import {cn} from "@/lib/utils"
import { IconBrandGithub } from "@tabler/icons-react"
import { LabelInputContainer } from "@/components/ui/labelInputContainer"

export function SignUpForm(){
  const handleSubmit=(e:React.FormEvent<HTMLFormElement>)=>{
    e.preventDefault()
    console.log("Form Submitted")
  }
  return(
    <div className="shadow-input mx-auto w-full border-white/80 border max-w-md rounded-none p-4 md:rounded-md md:p-8 bg-black">
      <h2 className="text-xl font-bold text-neutral-200">Welcome to PexelUi</h2>
      <p className="mt-2 max-w-sm text-sm text-neutral-300 ">
        Login to aceternity if you can because we don&apos;t have a login flow yet 
      </p>
      <form onSubmit={handleSubmit} className="my-8">
        <div className="mb-4 flex flex-col space-y-2 md:flex-row md:space-y-0 md:space-x-2">
         
        </div>
      </form>
    </div>
  )
}
