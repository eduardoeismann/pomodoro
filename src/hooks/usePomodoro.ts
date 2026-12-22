import { useState, useEffect, useRef, useCallback } from 'react'
import { soundService } from '@/lib/sound'
import { PROJECT_NAME, BASE_TITLE } from '@/lib/branding'

export type PomodoroPhase = 'idle' | 'work' | 'rest' | 'cycle_complete'

export interface PomodoroSettings {
  workMinutes: number
  restMinutes: number
}

const STORAGE_KEYS = {
  WORK: 'pomodoro.workMinutes',
  REST: 'pomodoro.restMinutes',
}

const DEFAULT_WORK = 50
const DEFAULT_REST = 10
const MIN_MINUTES = 1
const MAX_MINUTES = 120

export function usePomodoro() {
  // Settings with localStorage persistence
  const [settings, setSettings] = useState<PomodoroSettings>(() => {
    try {
      const savedWork = localStorage.getItem(STORAGE_KEYS.WORK)
      const savedRest = localStorage.getItem(STORAGE_KEYS.REST)
      const work = savedWork
        ? Math.min(MAX_MINUTES, Math.max(MIN_MINUTES, parseInt(savedWork, 10) || DEFAULT_WORK))
        : DEFAULT_WORK
      const rest = savedRest
        ? Math.min(MAX_MINUTES, Math.max(MIN_MINUTES, parseInt(savedRest, 10) || DEFAULT_REST))
        : DEFAULT_REST
      return { workMinutes: work, restMinutes: rest }
    } catch {
      return { workMinutes: DEFAULT_WORK, restMinutes: DEFAULT_REST }
    }
  })

  // Phase state: 'idle' | 'work' | 'rest' | 'cycle_complete'
  const [phase, setPhase] = useState<PomodoroPhase>('idle')
  const [isPaused, setIsPaused] = useState<boolean>(false)

  // Seconds remaining in current phase
  const [remainingSeconds, setRemainingSeconds] = useState<number>(() => settings.workMinutes * 60)
  // Total seconds of the active phase (for progress calculation)
  const [totalPhaseSeconds, setTotalPhaseSeconds] = useState<number>(
    () => settings.workMinutes * 60,
  )

  // Ref trackers for background drift-free timing
  // targetEndTime: absolute timestamp (ms) when current countdown should reach 0
  const targetEndTimeRef = useRef<number | null>(null)
  // frozenRemainingMs: stores ms left when paused
  const frozenRemainingMsRef = useRef<number | null>(null)

  // Request notification permission once on user interaction
  const requestNotificationPermission = useCallback(() => {
    if (typeof window !== 'undefined' && 'Notification' in window) {
      if (Notification.permission === 'default') {
        Notification.requestPermission().catch(() => {})
      }
    }
  }, [])

  // Show browser notification helper
  const showNotification = useCallback((title: string, body: string) => {
    if (
      typeof window !== 'undefined' &&
      'Notification' in window &&
      Notification.permission === 'granted'
    ) {
      try {
        new Notification(title, {
          body,
          icon: '/og-image.png',
        })
      } catch {
        // Notification failure fallback
      }
    }
  }, [])

  // Sync remaining seconds when idle and settings change
  useEffect(() => {
    if (phase === 'idle') {
      setRemainingSeconds(settings.workMinutes * 60)
      setTotalPhaseSeconds(settings.workMinutes * 60)
    }
  }, [settings.workMinutes, phase])

  // Save settings changes
  const updateWorkMinutes = useCallback(
    (minutes: number) => {
      if (phase !== 'idle') return
      const clamped = Math.min(MAX_MINUTES, Math.max(MIN_MINUTES, Math.round(minutes)))
      setSettings((prev) => ({ ...prev, workMinutes: clamped }))
      try {
        localStorage.setItem(STORAGE_KEYS.WORK, String(clamped))
      } catch {
        // Ignore localStorage error
      }
    },
    [phase],
  )

  const updateRestMinutes = useCallback(
    (minutes: number) => {
      if (phase !== 'idle') return
      const clamped = Math.min(MAX_MINUTES, Math.max(MIN_MINUTES, Math.round(minutes)))
      setSettings((prev) => ({ ...prev, restMinutes: clamped }))
      try {
        localStorage.setItem(STORAGE_KEYS.REST, String(clamped))
      } catch {
        // Ignore localStorage error
      }
    },
    [phase],
  )

  // Update document.title based on phase and remaining time
  useEffect(() => {
    const mins = Math.floor(remainingSeconds / 60)
    const secs = remainingSeconds % 60
    const timeFormatted = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`

    if (phase === 'work') {
      document.title = `${timeFormatted} — Trabalho${isPaused ? ' (pausado)' : ''}`
    } else if (phase === 'rest') {
      document.title = `${timeFormatted} — Descanso${isPaused ? ' (pausado)' : ''}`
    } else if (phase === 'cycle_complete') {
      document.title = `🔔 Ciclo concluído! — ${PROJECT_NAME}`
    } else {
      document.title = BASE_TITLE
    }
  }, [remainingSeconds, phase, isPaused])

  // Core timer tick effect
  useEffect(() => {
    // Only tick when in 'work' or 'rest' and NOT paused
    if ((phase !== 'work' && phase !== 'rest') || isPaused) {
      return
    }

    const intervalId = window.setInterval(() => {
      if (!targetEndTimeRef.current) return

      const now = Date.now()
      const diffMs = targetEndTimeRef.current - now
      const diffSecs = Math.max(0, Math.ceil(diffMs / 1000))

      setRemainingSeconds(diffSecs)

      // Reached zero?
      if (diffMs <= 0) {
        if (phase === 'work') {
          // 1. Play short alarm once
          soundService.playWorkEndBeep()
          showNotification(
            'Tempo de trabalho concluído! 🔔',
            'Hora de descansar. O cronômetro de descanso já iniciou.',
          )

          // 2. Automatically transition to rest phase
          const restSecs = settings.restMinutes * 60
          setPhase('rest')
          setTotalPhaseSeconds(restSecs)
          setRemainingSeconds(restSecs)
          targetEndTimeRef.current = Date.now() + restSecs * 1000
          frozenRemainingMsRef.current = null
        } else if (phase === 'rest') {
          // 1. Play continuous alarm until user turns it off
          soundService.startContinuousAlarm()
          showNotification(
            'Descanso concluído! 🍅',
            'Ciclo finalizado. Clique em Desligar alarme para concluir.',
          )

          // 2. Transition to cycle_complete
          setPhase('cycle_complete')
          setRemainingSeconds(0)
          targetEndTimeRef.current = null
          frozenRemainingMsRef.current = null
        }
      }
    }, 200)

    return () => {
      clearInterval(intervalId)
    }
  }, [phase, isPaused, settings.restMinutes, showNotification])

  // Action: Iniciar! (from idle)
  const start = useCallback(() => {
    requestNotificationPermission()
    soundService.stopContinuousAlarm()

    const workSecs = settings.workMinutes * 60
    setPhase('work')
    setIsPaused(false)
    setTotalPhaseSeconds(workSecs)
    setRemainingSeconds(workSecs)
    targetEndTimeRef.current = Date.now() + workSecs * 1000
    frozenRemainingMsRef.current = null
  }, [settings.workMinutes, requestNotificationPermission])

  // Action: Pausar
  const pause = useCallback(() => {
    if ((phase !== 'work' && phase !== 'rest') || isPaused) return
    if (targetEndTimeRef.current) {
      frozenRemainingMsRef.current = Math.max(0, targetEndTimeRef.current - Date.now())
    }
    setIsPaused(true)
  }, [phase, isPaused])

  // Action: Continuar
  const resume = useCallback(() => {
    if ((phase !== 'work' && phase !== 'rest') || !isPaused) return
    const msLeft = frozenRemainingMsRef.current ?? remainingSeconds * 1000
    targetEndTimeRef.current = Date.now() + msLeft
    frozenRemainingMsRef.current = null
    setIsPaused(false)
  }, [phase, isPaused, remainingSeconds])

  // Action: Parar (cancel everything and return to idle)
  const stop = useCallback(() => {
    soundService.stopContinuousAlarm()
    targetEndTimeRef.current = null
    frozenRemainingMsRef.current = null
    setPhase('idle')
    setIsPaused(false)
    setRemainingSeconds(settings.workMinutes * 60)
    setTotalPhaseSeconds(settings.workMinutes * 60)
  }, [settings.workMinutes])

  // Action: Desligar alarme (when cycle_complete)
  const turnOffAlarm = useCallback(() => {
    soundService.stopContinuousAlarm()
    targetEndTimeRef.current = null
    frozenRemainingMsRef.current = null
    setPhase('idle')
    setIsPaused(false)
    setRemainingSeconds(settings.workMinutes * 60)
    setTotalPhaseSeconds(settings.workMinutes * 60)
  }, [settings.workMinutes])

  // Format mm:ss
  const formatTime = (totalSecs: number) => {
    const m = Math.floor(totalSecs / 60)
    const s = totalSecs % 60
    return {
      minutes: String(m).padStart(2, '0'),
      seconds: String(s).padStart(2, '0'),
      formatted: `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`,
    }
  }

  // Calculate progress ratio (0 to 1) of the current phase
  // At start of phase: elapsed = 0 -> progress = 0
  // At end of phase: elapsed = total -> progress = 1
  let progressRatio = 0
  if (phase === 'cycle_complete') {
    progressRatio = 1
  } else if (phase === 'idle') {
    progressRatio = 0
  } else if (totalPhaseSeconds > 0) {
    const elapsed = Math.max(0, totalPhaseSeconds - remainingSeconds)
    progressRatio = Math.min(1, Math.max(0, elapsed / totalPhaseSeconds))
  }

  // Is in urgency period (last 10 seconds of active work or rest)?
  const isUrgent =
    (phase === 'work' || phase === 'rest') &&
    remainingSeconds <= 10 &&
    remainingSeconds > 0 &&
    !isPaused

  return {
    phase,
    isPaused,
    settings,
    remainingSeconds,
    totalPhaseSeconds,
    progressRatio,
    isUrgent,
    time: formatTime(remainingSeconds),
    updateWorkMinutes,
    updateRestMinutes,
    start,
    pause,
    resume,
    stop,
    turnOffAlarm,
  }
}
