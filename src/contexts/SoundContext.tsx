import React, { createContext, useContext, useState, useEffect } from 'react'
import { soundService } from '@/lib/sound'

interface SoundContextType {
  isMuted: boolean
  toggleSound: () => void
}

const SoundContext = createContext<SoundContextType>({
  isMuted: false,
  toggleSound: () => {},
})

export function SoundProvider({ children }: { children: React.ReactNode }) {
  const [isMuted, setIsMuted] = useState<boolean>(() => soundService.getMuted())

  useEffect(() => {
    soundService.setMuted(isMuted)
  }, [isMuted])

  const toggleSound = () => {
    setIsMuted((prev) => {
      const next = !prev
      soundService.setMuted(next)
      return next
    })
  }

  return <SoundContext.Provider value={{ isMuted, toggleSound }}>{children}</SoundContext.Provider>
}

export function useSoundContext() {
  return useContext(SoundContext)
}
