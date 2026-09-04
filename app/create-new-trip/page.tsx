"use client";

import React, { useState } from 'react'
import ChatBox from './_components/ChatBox'
import GlobalMap from './_components/GlobalMap';
import Itinerary from './_components/Itinerary';

function CreateNewTrip() {
  const [activeIndex,setActiveIndex]=useState(0);
  return (
    <div className='grid grid-cols-2 gap-5 p-10'>
        <div>
            <ChatBox/>
        </div>
        <div className='col-span-3'>
          {activeIndex==0 ?<Itinerary/>:<GlobalMap/>}
            Map and trip Plan to display
        </div>
        </div>
  )
}

export default CreateNewTrip