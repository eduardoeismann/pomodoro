import React from 'react'
import { usePomodoro } from '@/hooks/usePomodoro'
import { ProgressRing } from '@/components/ProgressRing'
import { TimeStepper } from '@/components/TimeStepper'
import { TimerControls } from '@/components/TimerControls'
import { InfoSection } from '@/components/InfoSection'

const Index: React.FC = () => {
  const {
    phase,
    isPaused,
    settings,
    time,
    progressRatio,
    isUrgent,
    updateWorkMinutes,
    updateRestMinutes,
    start,
    pause,
    resume,
    stop,
    turnOffAlarm,
  } = usePomodoro()

  // Determine colors, badge label and status message based on current state
  let phaseColor = '#E6533C' // default tomato
  let phaseBadgeText = 'Pronto para começar'
  let phaseBadgeBg = 'bg-[#E6533C]/15 border-[#E6533C]/30 text-[#E6533C]'
  let statusMessage: string | null = null

  if (phase === 'work') {
    phaseColor = '#E6533C'
    phaseBadgeText = isPaused ? 'Hora de trabalhar (pausado)' : 'Hora de trabalhar'
    phaseBadgeBg = 'bg-[#E6533C]/20 border-[#E6533C]/50 text-[#E6533C]'
    statusMessage = isPaused
      ? 'Contagem pausada — clique em Continuar para retomar'
      : 'Foco total nas suas tarefas importantes'
  } else if (phase === 'rest') {
    phaseColor = '#2EC4B6'
    phaseBadgeText = isPaused ? 'Hora de descansar (pausado)' : 'Hora de descansar'
    phaseBadgeBg = 'bg-[#2EC4B6]/20 border-[#2EC4B6]/50 text-[#2EC4B6]'
    statusMessage = isPaused
      ? 'Descanso pausado — clique em Continuar'
      : 'Intervalo de descanso — relaxe a mente e respire!'
  } else if (phase === 'cycle_complete') {
    phaseColor = '#FFB84D'
    phaseBadgeText = 'Ciclo concluído!'
    phaseBadgeBg = 'bg-[#FFB84D]/25 border-[#FFB84D]/60 text-[#FFB84D] animate-pulse'
    statusMessage = 'Excelente! Pressione o botão para desligar o alarme.'
  }

  const isRunningOrPaused = phase === 'work' || phase === 'rest'

  return (
    <div className="flex-1 flex flex-col justify-center items-center px-4 py-6 sm:py-10 max-w-2xl mx-auto w-full relative">
      {/* Background ambient light matching the phase color */}
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 sm:w-[480px] h-80 sm:h-[480px] rounded-full blur-[110px] pointer-events-none opacity-20 transition-colors duration-1000"
        style={{ backgroundColor: phaseColor }}
        aria-hidden="true"
      />

      {/* Screen reader live announcement for phase changes */}
      <p role="status" className="sr-only">
        Fase atual: {phaseBadgeText}. Tempo restante: {time.minutes} minutos e {time.seconds}{' '}
        segundos.
      </p>

      {/* Main Timer Card */}
      <div className="relative w-full max-w-[480px] bg-[#1A1D24] border border-[#2A2F3A] rounded-[28px] sm:rounded-[32px] p-6 sm:p-9 shadow-[0_20px_60px_rgba(0,0,0,0.55)] flex flex-col items-center">
        {/* Phase Indicator Badge */}
        <div className="mb-2">
          <span
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold border transition-colors duration-300 select-none ${phaseBadgeBg}`}
          >
            <span
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: phaseColor }}
              aria-hidden="true"
            />
            {phaseBadgeText}
          </span>
        </div>

        {/* Accessible Main Heading */}
        <h1 className="sr-only">Relógio Pomodoro</h1>

        {/* Circular Progress Ring with Giant Tabular Clock */}
        <ProgressRing
          progressRatio={progressRatio}
          phaseColor={phaseColor}
          isUrgent={isUrgent}
          isComplete={phase === 'cycle_complete'}
        >
          <div className="flex flex-col items-center justify-center text-center">
            <span
              className="text-[4.2rem] sm:text-[6.2rem] font-bold tracking-tight tabular-nums leading-none select-all text-[#F2F4F8]"
              style={{
                letterSpacing: '-0.03em',
                textShadow: isUrgent ? `0 0 20px ${phaseColor}88` : undefined,
              }}
            >
              {time.formatted}
            </span>
            <span className="text-xs sm:text-sm font-medium text-[#8A93A6] mt-2 select-none">
              {phase === 'work'
                ? 'minutos de foco'
                : phase === 'rest'
                  ? 'minutos de pausa'
                  : 'tempo restante'}
            </span>
          </div>
        </ProgressRing>

        {/* Status Line (hidden when there is nothing to say) */}
        {statusMessage && (
          <p className="text-center text-xs sm:text-sm text-[#8A93A6] min-h-5 mb-5 px-2 select-none">
            {statusMessage}
          </p>
        )}

        {/* Primary Controls */}
        <TimerControls
          phase={phase}
          isPaused={isPaused}
          onStart={start}
          onPause={pause}
          onResume={resume}
          onStop={stop}
          onTurnOffAlarm={turnOffAlarm}
        />

        {/* Divider */}
        <div className="w-full border-t border-[#2A2F3A]/70 my-6" aria-hidden="true" />

        {/* Settings Steppers (Disabled while timer is running or paused) */}
        <div className="w-full">
          <div className="flex items-center justify-between mb-2.5 px-0.5">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#8A93A6]">
              Configurar tempos
            </span>
            {isRunningOrPaused && (
              <span className="text-[11px] text-[#FFB84D] font-medium select-none">
                Bloqueado durante o ciclo
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full">
            <TimeStepper
              id="work-minutes-input"
              label="Tempo de trabalho"
              value={settings.workMinutes}
              onChange={updateWorkMinutes}
              disabled={isRunningOrPaused || phase === 'cycle_complete'}
              colorAccent="#E6533C"
              min={1}
              max={120}
            />

            <TimeStepper
              id="rest-minutes-input"
              label="Tempo de descanso"
              value={settings.restMinutes}
              onChange={updateRestMinutes}
              disabled={isRunningOrPaused || phase === 'cycle_complete'}
              colorAccent="#2EC4B6"
              min={1}
              max={120}
            />
          </div>
        </div>
      </div>

      {/* Como funciona compact info section */}
      <InfoSection />
    </div>
  )
}

export default Index
