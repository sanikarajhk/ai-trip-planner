import React from 'react'
import ChatBox from './_components/ChatBox'

function CreateNewTrip() {
  return (
    <div className='grid grid-cols-2 gap-5 p-10'>
        <div>
            <ChatBox/>
        </div>
        <div>
            Map and trip Plan to display
        </div>
        </div>
  )
}

export default CreateNewTrip