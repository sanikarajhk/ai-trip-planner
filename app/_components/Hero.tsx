"use client"
import React from 'react'
import { Textarea } from "@/components/ui/textarea" 
import { Button } from "@/components/ui/button"
import { Send, Globe2 ,ArrowDown} from "lucide-react"
import { HeroVideoDialog } from "@/components/ui/hero-video-dialog"
import {useUser} from '@clerk/nextjs'
import {useRouter} from 'next/navigation'

const suggestions=[
  {
  title:'Create New Trip',
  icon:<Globe2 className='text-blue-400 h-5 w-5' />
  },
  {
    title:'Inspire me where to go',
    icon:<Globe2 className='text-green-400 h-5 w-5' />
  },
    {
    title:'Discover Hidden gems',
    icon:<Globe2 className='text-orange-400 h-5 w-5' />
  },
  {
    title:'Adventure Destination',
    icon:<Globe2 className='text-yellow-400 h-5 w-5' />
  }

]

function Hero() {

  const { user }=useUser();
  const router=useRouter();

  const onSend=()=>{
    if(!user)
    {
      router.push('/sign-in')
      return ;
    }
    router.push('/create-new-trip')
    
  }
  return (
    <div className='mt-24 flex items-center justify-center'>
      <div className='max-w-3xl w-full text-center space-y-6'>
        <h1 className='text-xl md:text-5xl font-bold'>
          Hey, I'm your personal <span className='text-primary'>Trip Planner</span>
        </h1>
        <p className='text-larger'>Tell me what you want and I'll handle the rest: Flights,Hotels,trip Planning- all in seconds</p>
        <div>
          <div className='border rounded-2xl p-4 relative '>
            <Textarea placeholder='Create a trip from New York to Paris'
            className='w-full h-28 bg-transparent border-none focus-visible:ring-0'/>
            <Button size={'icon'} className='absolute bottom-6 right-6' onClick={()=>onSend()}>
              <Send className='h-4 w-4' />
            </Button>

            
          </div>
        </div>
        <div className='flex gap-5'>
          {suggestions.map((suggestions,index)=>(
            <div key={index} className='flex items-center gap-2 border rounded-full p-2 cursor-pointer hover:bg-primary hover:text-white'>
              {suggestions.icon}
              <h2 className='text-xs'>{suggestions.title}</h2>
            </div>

          
          ))}
        </div>
        <h2 className='my-7 mt-14 flex gap-1 text-center flex items-center flex-col'>Not Sure where to start?<strong>See how it works</strong> <ArrowDown/></h2>
        <HeroVideoDialog
  className="block dark:hidden"
  animationStyle="from-center"
  videoSrc="https://www.example.com/dummy-video"
  thumbnailSrc="https://mma.prnewswire.com/media/2401528/1_MindtripProduct.jpg?p=facebook"
  thumbnailAlt="Dummy Video Thumbnail"
/>


      </div>
    
    
    
    </div>
  )
}

export default Hero