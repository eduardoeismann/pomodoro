import React from 'react'
import { Play, Pause, Square, BellOff, RotateCcw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { PomodoroPhase } from '@/hooks/usePomodoro'

interface TimerControlsProps {
  phase: PomodoroPhase
  isPaused: boolean
  onStart: () => void
  onPause: () => void
  onResume: () => void
  onStop: () => void
  onTurnOffAlarm: () => void
}

export const TimerControls: React.FC<TimerControlsProps> = ({
  phase,
  isPaused,
  onStart,
  onPause,
  onResume,
  onStop,
  onTurnOffAlarm,
}) => {
  // When cycle is complete, the continuous alarm is ringing
  if (phase === 'cycle_complete') {
    return (
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full max-w-sm mx-auto pt-2">
        <Button
          type="button"
          onClick={onTurnOffAlarm}
          className="w-full sm:w-auto flex-1 min-h-12 sm:min-h-14 bg-[#FFB84D] hover:bg-[#F0A534] text-[#101216] font-bold text-base rounded-2xl shadow-lg transition-transform active:scale-95 animate-ring-glow gap-2.5 px-6"
          aria-label="Desligar alarme sonoro e reiniciar"
        >
          <BellOff className="w-5 h-5" aria-hidden="true" />
          <span>Desligar alarme</span>
        </Button>

        <Button
          type="button"
          variant="ghost"
          onClick={onStop}
          className="w-full sm:w-auto min-h-12 sm:min-h-14 text-[#8A93A6] hover:text-[#F2F4F8] hover:bg-[#2A2F3A]/50 rounded-2xl px-5 transition-colors gap-2"
          aria-label="Reiniciar para início"
        >
          <RotateCcw className="w-4 h-4" aria-hidden="true" />
          <span>Voltar ao início</span>
        </Button>
      </div>
    )
  }

  // Idle state: only primary "Iniciar!" button
  if (phase === 'idle') {
    return (
      <div className="flex items-center justify-center w-full max-w-xs mx-auto pt-2">
        <Button
          type="button"
          onClick={onStart}
          className="w-full min-h-12 sm:min-h-14 bg-[#E6533C] hover:bg-[#CC4531] text-white font-bold text-lg rounded-2xl shadow-xl shadow-[#E6533C]/20 transition-transform active:scale-95 gap-2.5"
          aria-label="Iniciar ciclo Pomodoro"
        >
          <Play className="w-5 h-5 fill-current" aria-hidden="true" />
          <span>Iniciar!</span>
        </Button>
      </div>
    )
  }

  // Running work or rest: "Pausar" / "Continuar" + "Parar" (ghost)
  return (
    <div className="flex items-center justify-center gap-3 w-full max-w-xs mx-auto pt-2">
      {isPaused ? (
        <Button
          type="button"
          onClick={onResume}
          className="flex-1 min-h-12 sm:min-h-14 bg-[#2EC4B6] hover:bg-[#26A89C] text-[#101216] font-bold text-base rounded-2xl shadow-lg transition-transform active:scale-95 gap-2"
          aria-label="Continuar contagem do cronômetro"
        >
          <Play className="w-5 h-5 fill-current" aria-hidden="true" />
          <span>Continuar</span>
        </Button>
      ) : (
        <Button
          type="button"
          onClick={onPause}
          className="flex-1 min-h-12 sm:min-h-14 bg-[#1A1D24] hover:bg-[#2A2F3A] border border-[#2A2F3A] text-[#F2F4F8] font-bold text-base rounded-2xl shadow-md transition-transform active:scale-95 gap-2"
          aria-label="Pausar cronômetro"
        >
          <Pause className="w-5 h-5" aria-hidden="true" />
          <span>Pausar</span>
        </Button>
      )}

      <Button
        type="button"
        variant="ghost"
        onClick={onStop}
        className="min-h-12 sm:min-h-14 px-5 text-[#8A93A6] hover:text-[#E6533C] hover:bg-[#E6533C]/10 border border-[#2A2F3A] rounded-2xl transition-colors gap-2"
        aria-label="Parar cronômetro e reiniciar"
      >
        <Square className="w-4 h-4 fill-current" aria-hidden="true" />
        <span>Parar</span>
      </Button>
    </div>
  )
}
