import React from 'react'
import { Minus, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface TimeStepperProps {
  id: string
  label: string
  value: number
  onChange: (value: number) => void
  disabled?: boolean
  min?: number
  max?: number
  colorAccent?: string
}

export const TimeStepper: React.FC<TimeStepperProps> = ({
  id,
  label,
  value,
  onChange,
  disabled = false,
  min = 1,
  max = 120,
  colorAccent = '#E6533C',
}) => {
  const handleDecrement = () => {
    if (disabled || value <= min) return
    onChange(value - 1)
  }

  const handleIncrement = () => {
    if (disabled || value >= max) return
    onChange(value + 1)
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = parseInt(e.target.value, 10)
    if (isNaN(raw)) return
    const clamped = Math.min(max, Math.max(min, raw))
    onChange(clamped)
  }

  return (
    <div
      className={`flex flex-col gap-1.5 p-3 rounded-xl bg-[#101216]/70 border border-[#2A2F3A] transition-opacity duration-200 ${
        disabled ? 'opacity-40 pointer-events-none' : 'opacity-100'
      }`}
    >
      <label
        htmlFor={id}
        className="text-xs font-medium text-[#8A93A6] flex items-center justify-between"
      >
        <span>{label}</span>
        <span className="text-[11px] font-mono text-[#8A93A6]/80">
          {min}–{max}m
        </span>
      </label>

      <div className="flex items-center justify-between gap-1.5 mt-0.5">
        <Button
          type="button"
          variant="outline"
          size="icon"
          onClick={handleDecrement}
          disabled={disabled || value <= min}
          aria-label={`Diminuir ${label}`}
          className="w-9 h-9 rounded-lg border-[#2A2F3A] bg-[#1A1D24] text-[#F2F4F8] hover:bg-[#2A2F3A] hover:text-white disabled:opacity-30 disabled:cursor-not-allowed shrink-0"
        >
          <Minus className="w-4 h-4" aria-hidden="true" />
        </Button>

        <div className="flex items-baseline justify-center gap-1 flex-1 text-center">
          <input
            id={id}
            type="number"
            inputMode="numeric"
            min={min}
            max={max}
            value={value}
            onChange={handleInputChange}
            disabled={disabled}
            aria-label={label}
            className="w-12 text-center font-bold text-lg tabular-nums bg-transparent text-[#F2F4F8] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#FFB84D] rounded-md p-0.5"
            style={{ color: !disabled ? colorAccent : undefined }}
          />
          <span className="text-xs text-[#8A93A6] font-medium select-none">min</span>
        </div>

        <Button
          type="button"
          variant="outline"
          size="icon"
          onClick={handleIncrement}
          disabled={disabled || value >= max}
          aria-label={`Aumentar ${label}`}
          className="w-9 h-9 rounded-lg border-[#2A2F3A] bg-[#1A1D24] text-[#F2F4F8] hover:bg-[#2A2F3A] hover:text-white disabled:opacity-30 disabled:cursor-not-allowed shrink-0"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
        </Button>
      </div>
    </div>
  )
}
