'use client'
import React, { useRef, useState } from 'react'

export default function Home() {
    const inputRef = useRef<HTMLInputElement>(null)
    const [subtitle, setSubtitle] = useState('')

    const speak = () => {
        const text = inputRef.current?.value
        if (!text || !window.speechSynthesis) return alert('Not supported')
        const utterance = new SpeechSynthesisUtterance(text)

        utterance.onstart = () => setSubtitle(text)
        utterance.onend = () => setSubtitle('')

        speechSynthesis.cancel() // stop existing
        speechSynthesis.speak(utterance)
    }

    return (
        <div style={{ padding: 40 }}>
            <input ref={inputRef} placeholder="Enter text" />
            <button onClick={speak}>Speak</button>
            <p>{subtitle}</p>
        </div>
    )
}
