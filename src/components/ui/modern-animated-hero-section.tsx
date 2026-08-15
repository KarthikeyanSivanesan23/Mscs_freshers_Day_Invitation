"use client"

import type React from "react"
import { useState, useEffect, useCallback, useRef } from "react"

interface Character {
  char: string
  x: number
  y: number
  speed: number
}

class TextScramble {
  el: HTMLElement
  chars: string
  queue: Array<{
    from: string
    to: string
    start: number
    end: number
    char?: string
  }>
  frame: number
  frameRequest: number
  resolve: (value: void | PromiseLike<void>) => void

  constructor(el: HTMLElement) {
    this.el = el
    this.chars = '!<>-_\\/[]{}—=+*^?#'
    this.queue = []
    this.frame = 0
    this.frameRequest = 0
    this.resolve = () => {}
    this.update = this.update.bind(this)
  }

  setText(newText: string) {
    const oldText = this.el.innerText
    const length = Math.max(oldText.length, newText.length)
    const promise = new Promise<void>((resolve) => this.resolve = resolve)
    this.queue = []

    for (let i = 0; i < length; i++) {
      const from = oldText[i] || ''
      const to = newText[i] || ''
      const start = Math.floor(Math.random() * 40)
      const end = start + Math.floor(Math.random() * 40)
      this.queue.push({ from, to, start, end })
    }

    cancelAnimationFrame(this.frameRequest)
    this.frame = 0
    this.update()
    return promise
  }

  update() {
    let output = ''
    let complete = 0

    for (let i = 0, n = this.queue.length; i < n; i++) {
      let { from, to, start, end, char } = this.queue[i]
      if (this.frame >= end) {
        complete++
        output += to
      } else if (this.frame >= start) {
        if (!char || Math.random() < 0.28) {
          char = this.chars[Math.floor(Math.random() * this.chars.length)]
          this.queue[i].char = char
        }
        output += `<span class="dud">${char}</span>`
      } else {
        output += from
      }
    }

    this.el.innerHTML = output
    if (complete === this.queue.length) {
      this.resolve()
    } else {
      this.frameRequest = requestAnimationFrame(this.update)
      this.frame++
    }
  }
}

const WELCOME_PHRASES = [
  '𝐃𝐄𝐀𝐑 𝐒𝐓𝐔𝐃𝐄𝐍𝐓𝐒, 𝐄𝐒𝐓𝐄𝐄𝐌𝐄𝐃 𝐒𝐓𝐀𝐅𝐅 & 𝐅𝐀𝐂𝐔𝐋𝐓𝐘 𝐌𝐄𝐌𝐁𝐄𝐑𝐒,',
  '𝐃𝐄𝐏𝐀𝐑𝐓𝐌𝐄𝐍𝐓 𝐎𝐅 𝐁𝐂𝐀 & 𝐁.𝐒𝐂. 𝐂𝐎𝐌𝐏𝐔𝐓𝐄𝐑 𝐒𝐂𝐈𝐄𝐍𝐂𝐄',
  '𝐖𝐀𝐑𝐌𝐋𝐘 𝐖𝐄𝐋𝐂𝐎𝐌𝐄𝐒 𝐘𝐎𝐔 𝐀𝐋𝐋 𝐓𝐎 𝐉𝐎𝐈𝐍 𝐔𝐒 𝐈𝐍 𝐂𝐄𝐋𝐄𝐁𝐑𝐀𝐓𝐈𝐍𝐆',
  '𝐓𝐇𝐄 𝐕𝐈𝐁𝐑𝐀𝐍𝐓 𝐁𝐄𝐆𝐈𝐍𝐍𝐈𝐍𝐆 𝐎𝐅 𝐀 𝐍𝐄𝐖 𝐉𝐎𝐔𝐑𝐍𝐄𝐘.',
  '𝑭𝑹𝑬𝑺𝑯𝑬𝑹𝑺’ 𝑫𝑨𝒀',
  '𝐋𝐄𝐓 𝐔𝐒 𝐂𝐎𝐌𝐄 𝐓𝐎𝐆𝐄𝐓𝐇𝐄𝐑 𝐓𝐎 𝐖𝐄𝐋𝐂𝐎𝐌𝐄 𝐎𝐔𝐑 𝐅𝐑𝐄𝐒𝐇𝐄𝐑𝐒',
  '𝐖𝐈𝐓𝐇 𝐉𝐎𝐘, 𝐄𝐗𝐂𝐈𝐓𝐄𝐌𝐄𝐍𝐓, 𝐋𝐀𝐔𝐆𝐇𝐓𝐄𝐑, 𝐀𝐍𝐃 𝐔𝐍𝐅𝐎𝐑𝐆𝐄𝐓𝐓𝐀𝐁𝐋𝐄 𝐌𝐄𝐌𝐎𝐑𝐈𝐄𝐒.',
  '𝐘𝐎𝐔𝐑 𝐏𝐑𝐄𝐒𝐄𝐍𝐂𝐄 𝐖𝐈𝐋𝐋 𝐌𝐀𝐊𝐄 𝐓𝐇𝐈𝐒 𝐂𝐄𝐋𝐄𝐁𝐑𝐀𝐓𝐈𝐎𝐍 𝐓𝐑𝐔𝐋𝐘 𝐒𝐏𝐄𝐂𝐈𝐀𝐋.',
  '𝐖𝐄𝐋𝐂𝐎𝐌𝐄 𝐓𝐎 𝐀𝐋𝐋 𝐎𝐔𝐑 𝐖𝐎𝐍𝐃𝐄𝐑𝐅𝐔𝐋 𝐅𝐑𝐄𝐒𝐇𝐄𝐑𝐒!',
]

export const ScrambledTitle: React.FC<{ className?: string }> = ({ className }) => {
  const elementRef = useRef<HTMLHeadingElement>(null)
  const scramblerRef = useRef<TextScramble | null>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    if (elementRef.current && !scramblerRef.current) {
      scramblerRef.current = new TextScramble(elementRef.current)
      setMounted(true)
    }
  }, [])

  useEffect(() => {
    if (!mounted || !scramblerRef.current) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      scramblerRef.current.setText(WELCOME_PHRASES[0])
      return
    }

    let counter = 0
    let cancelled = false
    let timeoutId: number

    const next = () => {
      if (cancelled || !scramblerRef.current) return
      scramblerRef.current.setText(WELCOME_PHRASES[counter]).then(() => {
        timeoutId = window.setTimeout(next, 2000)
      })
      counter = (counter + 1) % WELCOME_PHRASES.length
    }

    next()
    return () => {
      cancelled = true
      window.clearTimeout(timeoutId)
      if (scramblerRef.current) {
        cancelAnimationFrame(scramblerRef.current.frameRequest)
      }
    }
  }, [mounted])

  return (
    <h1
      ref={elementRef}
      className={`max-w-4xl font-bold tracking-wider text-white ${className ?? ''}`}
      style={{ fontFamily: 'monospace' }}
    >
      𝐃𝐄𝐀𝐑 𝐒𝐓𝐔𝐃𝐄𝐍𝐓𝐒, 𝐄𝐒𝐓𝐄𝐄𝐌𝐄𝐃 𝐒𝐓𝐀𝐅𝐅 & 𝐅𝐀𝐂𝐔𝐋𝐓𝐘 𝐌𝐄𝐌𝐁𝐄𝐑𝐒,
    </h1>
  )
}

const RainingLetters: React.FC = () => {
  const [characters, setCharacters] = useState<Character[]>([])
  const [activeIndices, setActiveIndices] = useState<Set<number>>(new Set())
  const [reduceMotion, setReduceMotion] = useState(false)

  const createCharacters = useCallback(() => {
    const allChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+-=[]{}|;:,.<>?"
    const charCount = 300
    const newCharacters: Character[] = []

    for (let i = 0; i < charCount; i++) {
      newCharacters.push({
        char: allChars[Math.floor(Math.random() * allChars.length)],
        x: Math.random() * 100,
        y: Math.random() * 100,
        speed: 0.1 + Math.random() * 0.3,
      })
    }

    return newCharacters
  }, [])

  useEffect(() => {
    setCharacters(createCharacters())
    setReduceMotion(window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  }, [createCharacters])

  useEffect(() => {
    const updateActiveIndices = () => {
      const newActiveIndices = new Set<number>()
      const numActive = Math.floor(Math.random() * 3) + 3
      for (let i = 0; i < numActive; i++) {
        newActiveIndices.add(Math.floor(Math.random() * characters.length))
      }
      setActiveIndices(newActiveIndices)
    }

    if (reduceMotion) return
    const flickerInterval = setInterval(updateActiveIndices, 50)
    return () => clearInterval(flickerInterval)
  }, [characters.length, reduceMotion])

  useEffect(() => {
    let animationFrameId: number
    if (reduceMotion) return

    const updatePositions = () => {
      setCharacters(prevChars =>
        prevChars.map(char => ({
          ...char,
          y: char.y + char.speed,
          ...(char.y >= 100 && {
            y: -5,
            x: Math.random() * 100,
            char: "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+-=[]{}|;:,.<>?"[
              Math.floor(Math.random() * "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+-=[]{}|;:,.<>?".length)
            ],
          }),
        }))
      )
      animationFrameId = requestAnimationFrame(updatePositions)
    }

    animationFrameId = requestAnimationFrame(updatePositions)
    return () => cancelAnimationFrame(animationFrameId)
  }, [reduceMotion])

  return (
    <div className="relative w-full h-screen bg-black overflow-hidden">
      {/* Title */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20 w-full">
        <ScrambledTitle />
      </div>

      {/* Raining Characters */}
      {characters.map((char, index) => (
        <span
          key={index}
          className={`absolute text-xs transition-colors duration-100 ${
            activeIndices.has(index)
              ? "text-[#00ff00] text-base scale-125 z-10 font-bold animate-pulse"
              : "text-slate-600 font-light"
          }`}
          style={{
            left: `${char.x}%`,
            top: `${char.y}%`,
            transform: `translate(-50%, -50%) ${activeIndices.has(index) ? 'scale(1.25)' : 'scale(1)'}`,
            textShadow: activeIndices.has(index)
              ? '0 0 8px rgba(255,255,255,0.8), 0 0 12px rgba(255,255,255,0.4)'
              : 'none',
            opacity: activeIndices.has(index) ? 1 : 0.4,
            transition: 'color 0.1s, transform 0.1s, text-shadow 0.1s',
            willChange: 'transform, top',
            fontSize: '1.8rem'
          }}
        >
          {char.char}
        </span>
      ))}
    </div>
  )
}

export default RainingLetters