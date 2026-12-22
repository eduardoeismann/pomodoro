// Web Audio API sound generator for Pomodoro timer
// No external audio files needed; uses oscillators and gain nodes.

class SoundService {
  private ctx: AudioContext | null = null
  private continuousIntervalId: number | null = null
  private isMuted = false

  constructor() {
    // Restore mute preference from localStorage if available
    try {
      const savedMute = localStorage.getItem('pomodoro.soundMuted')
      if (savedMute !== null) {
        this.isMuted = savedMute === 'true'
      }
    } catch {
      // Ignore localStorage errors
    }
  }

  private getAudioContext(): AudioContext | null {
    if (typeof window === 'undefined') return null
    if (!this.ctx) {
      const AudioContextClass =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      if (AudioContextClass) {
        this.ctx = new AudioContextClass()
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {
        // May be blocked until next user gesture
      })
    }
    return this.ctx
  }

  public setMuted(muted: boolean): void {
    this.isMuted = muted
    try {
      localStorage.setItem('pomodoro.soundMuted', String(muted))
    } catch {
      // Ignore localStorage errors
    }
    if (muted) {
      this.stopContinuousAlarm()
    }
  }

  public getMuted(): boolean {
    return this.isMuted
  }

  /**
   * Short pleasant two-tone chime played once when work ends.
   */
  public playWorkEndBeep(): void {
    if (this.isMuted) return
    const ctx = this.getAudioContext()
    if (!ctx) return

    try {
      const now = ctx.currentTime
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()

      osc.type = 'sine'
      // Note 1: E5 (659.25 Hz)
      osc.frequency.setValueAtTime(659.25, now)
      // Note 2: A5 (880.00 Hz)
      osc.frequency.setValueAtTime(880, now + 0.14)

      gain.gain.setValueAtTime(0.0001, now)
      gain.gain.exponentialRampToValueAtTime(0.28, now + 0.02)
      gain.gain.setValueAtTime(0.22, now + 0.14)
      gain.gain.exponentialRampToValueAtTime(0.32, now + 0.16)
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.45)

      osc.connect(gain)
      gain.connect(ctx.destination)

      osc.start(now)
      osc.stop(now + 0.48)
    } catch {
      // Web audio playback error fallback
    }
  }

  /**
   * A single repetition chime used in the continuous loop for cycle completion.
   */
  private playCycleChimeBurst(): void {
    if (this.isMuted) return
    const ctx = this.getAudioContext()
    if (!ctx) return

    try {
      const now = ctx.currentTime

      // 3-tone ascending chord: G5 (783.99 Hz), B5 (987.77 Hz), D6 (1174.66 Hz)
      const freqs = [783.99, 987.77, 1174.66]
      const step = 0.12

      freqs.forEach((f, i) => {
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        const noteStart = now + i * step

        osc.type = 'triangle'
        osc.frequency.setValueAtTime(f, noteStart)

        gain.gain.setValueAtTime(0.0001, noteStart)
        gain.gain.exponentialRampToValueAtTime(0.25, noteStart + 0.02)
        gain.gain.exponentialRampToValueAtTime(0.0001, noteStart + 0.28)

        osc.connect(gain)
        gain.connect(ctx.destination)

        osc.start(noteStart)
        osc.stop(noteStart + 0.3)
      })
    } catch {
      // Ignore audio error
    }
  }

  /**
   * Starts playing continuous alarm until stopContinuousAlarm is called.
   */
  public startContinuousAlarm(): void {
    this.stopContinuousAlarm()
    if (this.isMuted) return

    this.playCycleChimeBurst()
    this.continuousIntervalId = window.setInterval(() => {
      if (this.isMuted) {
        this.stopContinuousAlarm()
        return
      }
      this.playCycleChimeBurst()
    }, 1100)
  }

  /**
   * Stops the continuous alarm.
   */
  public stopContinuousAlarm(): void {
    if (this.continuousIntervalId !== null) {
      clearInterval(this.continuousIntervalId)
      this.continuousIntervalId = null
    }
  }
}

export const soundService = new SoundService()
