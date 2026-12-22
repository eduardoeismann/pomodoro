import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import { Volume2, VolumeX, Info } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { HowItWorksModal } from '@/components/HowItWorksModal'
import { useSoundContext } from '@/contexts/SoundContext'
import { PROJECT_NAME, NORRINGTON_URL, HYPERION_URL, externalLinkProps } from '@/lib/branding'

export default function Layout() {
  const [modalOpen, setModalOpen] = useState(false)
  const { isMuted, toggleSound } = useSoundContext()

  return (
    <div className="min-h-dvh flex flex-col bg-[#101216] text-[#F2F4F8] selection:bg-[#E6533C]/30 selection:text-[#F2F4F8]">
      {/* Skip link for accessibility */}
      <a
        href="#main-timer"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#E6533C] focus:text-white focus:px-4 focus:py-2 focus:ring-2 focus:ring-[#FFB84D] font-medium"
      >
        Pular para o cronômetro
      </a>

      {/* Header */}
      <header className="w-full border-b border-[#2A2F3A]/60 bg-[#101216]/80 backdrop-blur-md sticky top-0 z-30">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          {/* Logo / Brand */}
          <div className="flex items-center gap-2.5 select-none">
            <span
              className="flex items-center justify-center w-8 h-8 rounded-full bg-[#E6533C]/20 border border-[#E6533C]/40 text-lg shadow-sm"
              role="img"
              aria-label="Tomate Pomodoro"
            >
              🍅
            </span>
            <div className="flex flex-col">
              <span className="font-bold tracking-tight text-lg text-[#F2F4F8]">
                Pomodoro J.{' '}
                <a
                  href={NORRINGTON_URL}
                  {...externalLinkProps}
                  className="text-[#F2F4F8] hover:text-[#FFB84D] hover:underline underline-offset-2 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB84D] transition-colors"
                >
                  Norrington
                </a>
              </span>
              <span className="text-[11px] text-[#8A93A6] -mt-1 font-medium hidden sm:inline">
                Foco e descanso
              </span>
            </div>
          </div>

          {/* Controls: Sound Toggle & How it works */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <Button
              variant="ghost"
              size="icon"
              type="button"
              onClick={toggleSound}
              aria-label={isMuted ? 'Ativar som dos alarmes' : 'Silenciar alarmes'}
              className="text-[#8A93A6] hover:text-[#F2F4F8] hover:bg-[#1A1D24] rounded-xl w-10 h-10 transition-colors"
              title={isMuted ? 'Som desativado' : 'Som ativado'}
            >
              {isMuted ? (
                <VolumeX className="w-5 h-5 text-[#8A93A6]" aria-hidden="true" />
              ) : (
                <Volume2 className="w-5 h-5 text-[#2EC4B6]" aria-hidden="true" />
              )}
            </Button>

            <Button
              variant="ghost"
              size="icon"
              type="button"
              onClick={() => setModalOpen(true)}
              aria-label="Como funciona o Pomodoro"
              className="text-[#8A93A6] hover:text-[#F2F4F8] hover:bg-[#1A1D24] rounded-xl w-10 h-10 transition-colors"
              title="Como funciona"
            >
              <Info className="w-5 h-5" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main id="main-timer" tabIndex={-1} className="flex-1 flex flex-col focus:outline-none">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="w-full border-t border-[#2A2F3A]/60 py-4 px-4 text-center text-xs text-[#8A93A6]">
        <div className="max-w-4xl mx-auto flex items-center justify-center gap-1.5 flex-wrap">
          <span>
            {PROJECT_NAME} by{' '}
            <a
              href={HYPERION_URL}
              {...externalLinkProps}
              className="text-lime-400 motion-safe:[text-shadow:0_0_6px_rgba(163,230,53,0.45)] hover:text-lime-300 motion-safe:hover:[text-shadow:0_0_9px_rgba(163,230,53,0.6)] hover:underline underline-offset-2 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400 transition-colors"
            >
              Hyperion
            </a>
          </span>
        </div>
      </footer>

      {/* Info Modal */}
      <HowItWorksModal open={modalOpen} onOpenChange={setModalOpen} />
    </div>
  )
}
