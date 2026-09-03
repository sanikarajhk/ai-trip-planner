"use client";
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { Send } from 'lucide-react'
import React, { useState } from 'react'

type ChatMessage = {
  role: string
  parts: { text: string }[]
}

function ChatBox() {
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [input, setInput] = useState('')

  const onSend = async () => {
    if (!input.trim()) return

    const newMessages: ChatMessage[] = [...messages, { role: 'user', parts: [{ text: input }] }]
    setMessages(newMessages)
    setInput('')

    try {
      const res = await fetch('/api/arcjet/aimodel', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: newMessages }),
      })

      const rawText = await res.text()

      if (!res.ok) {
        console.error('API error:', res.status, rawText)
        setMessages([...newMessages, { role: 'model', parts: [{ text: 'The AI is temporarily busy — please try again in a moment.' }] }])
        return
      }

      let data
      try {
        data = JSON.parse(rawText)
      } catch {
        console.error('Response was not valid JSON:', rawText)
        return
      }

      let replyText = data.result || ''

      try {
        // Strip markdown code fences (```json ... ```) if present
        const cleaned = data.result.replace(/```json|```/g, '').trim()
        const parsed = JSON.parse(cleaned)
        if (parsed?.resp) {
          replyText = parsed.resp
        }
      } catch {
        // model returned plain text (not JSON yet), use as-is
        replyText = data.result
      }

      setMessages([...newMessages, { role: 'model', parts: [{ text: replyText }] }])
    } catch (err) {
      console.error('Request failed:', err)
    }
  }

  return (
    <div className='h-[85vh] flex flex-col'>
        <section className='flex-1 overflow-y-auto p-4'>
            {messages.map((msg, i) => (
              <div key={i} className={`flex mt-2 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-lg px-4 py-2 rounded-lg ${msg.role === 'user' ? 'bg-primary text-white' : 'bg-gray-100 text-black'}`}>
                    {msg.parts[0].text}
                </div>
              </div>
            ))}
        </section>
        <section>
             <div className='border rounded-2xl p-4 relative '>
            <Textarea placeholder='Create a trip from New York to Paris'
            className='w-full h-28 bg-transparent border-none focus-visible:ring-0'
            value={input}
            onChange={(e) => setInput(e.target.value)}/>
            <Button size={'icon'} className='absolute bottom-6 right-6' onClick={onSend}>
              <Send className='h-4 w-4' />
            </Button>
          </div>
        </section>
    </div>
  )
}

export default ChatBox