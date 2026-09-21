"use client"
import React, { useState } from 'react'
import Link from 'next/link'
import { Textarea } from "@/components/ui/textarea" 
import { Button } from "@/components/ui/button"
import { Send, Globe2, ArrowDown, Plane } from "lucide-react"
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

  const { user, isLoaded } = useUser();
  const router = useRouter();
  const [input, setInput] = useState('');

  const onSend = () => {
    const trimmed = input.trim();
    if (!trimmed) return;
    try {
      sessionStorage.setItem('pending_trip_prompt', trimmed);
    } catch (e) {
      console.error('Failed to save pending trip prompt to sessionStorage:', e);
    }
    setInput('');
    router.push('/create-new-trip');
  };

  return (
    <div className='mt-24 flex items-center justify-center'>
      <div className='max-w-3xl w-full text-center space-y-6'>
        <h1 className='text-xl md:text-5xl font-bold'>
          Hey, I'm your personal <span className='text-primary'>Trip Planner</span>
        </h1>
        <p className='text-larger'>Tell me what you want and I'll handle the rest: Flights, Hotels, trip Planning - all in seconds</p>
        <div>
          <div className='border rounded-2xl p-4 relative '>
            <Textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder='Create a trip from New York to Paris'
              className='w-full h-28 bg-transparent border-none focus-visible:ring-0'
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  onSend();
                }
              }}
            />
            <Button size={'icon'} className='absolute bottom-6 right-6' onClick={() => onSend()}>
              <Send className='h-4 w-4' />
            </Button>
          </div>
        </div>
        <div className='flex gap-3 flex-wrap justify-center items-center'>
          <Link href="/flights">
            <Button variant="outline" className="flex items-center gap-2 rounded-full px-5 py-2 hover:border-primary hover:text-primary transition-all">
              <Plane className="h-4 w-4 text-primary" />
              Flights
            </Button>
          </Link>
          {suggestions.map((item, index) => (
            <div
              key={index}
              onClick={() => router.push('/create-new-trip')}
              className='flex items-center gap-2 border rounded-full p-2 px-3 cursor-pointer hover:bg-primary hover:text-white transition-all'
            >
              {item.icon}
              <h2 className='text-xs font-medium'>{item.title}</h2>
            </div>
          ))}
        </div>
        <h2 className='my-7 mt-14 flex gap-1 text-center flex items-center flex-col'>Not Sure where to start?<strong>See how it works</strong> <ArrowDown/></h2>
        <HeroVideoDialog
          className="w-full"
          animationStyle="from-center"
          videoSrc="https://www.youtube.com/embed/gfqPstRDjLo"
          thumbnailSrc="https://mma.prnewswire.com/media/2401528/1_MindtripProduct.jpg?p=facebook"
          thumbnailAlt="AI Trip Planner Demo"
        />


      </div>
    
    
    
    </div>
  )
}

export default Hero