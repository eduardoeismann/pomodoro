import React from 'react'

export const InfoSection: React.FC = () => {
  return (
    <section
      aria-labelledby="como-funciona-heading"
      className="w-full max-w-[480px] mx-auto mt-6 sm:mt-8 pt-4"
    >
      <div className="flex items-center justify-between mb-3 px-1">
        <h2
          id="como-funciona-heading"
          className="text-xs uppercase tracking-wider font-semibold text-[#8A93A6]"
        >
          Como funciona o ciclo
        </h2>
        <span className="text-[11px] text-[#8A93A6]/80 font-mono">1 ciclo completo</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        {/* Step 1 */}
        <div className="flex sm:flex-col items-center sm:items-start gap-3 sm:gap-2 p-3.5 rounded-2xl bg-[#1A1D24]/80 border border-[#2A2F3A]/80 shadow-sm">
          <div className="w-8 h-8 rounded-xl bg-[#E6533C]/15 text-[#E6533C] flex items-center justify-center text-base shrink-0">
            🍅
          </div>
          <div>
            <span className="text-xs font-bold text-[#F2F4F8] block">1. Trabalhe</span>
            <p className="text-[11px] text-[#8A93A6] mt-0.5 leading-snug">
              O tempo de trabalho começa a contar até 00:00.
            </p>
          </div>
        </div>

        {/* Step 2 */}
        <div className="flex sm:flex-col items-center sm:items-start gap-3 sm:gap-2 p-3.5 rounded-2xl bg-[#1A1D24]/80 border border-[#2A2F3A]/80 shadow-sm">
          <div className="w-8 h-8 rounded-xl bg-[#FFB84D]/15 text-[#FFB84D] flex items-center justify-center text-base shrink-0">
            🔔
          </div>
          <div>
            <span className="text-xs font-bold text-[#F2F4F8] block">2. Uma vez</span>
            <p className="text-[11px] text-[#8A93A6] mt-0.5 leading-snug">
              Ao chegar a 0, um alarme toca apenas uma vez.
            </p>
          </div>
        </div>

        {/* Step 3 */}
        <div className="flex sm:flex-col items-center sm:items-start gap-3 sm:gap-2 p-3.5 rounded-2xl bg-[#1A1D24]/80 border border-[#2A2F3A]/80 shadow-sm">
          <div className="w-8 h-8 rounded-xl bg-[#2EC4B6]/15 text-[#2EC4B6] flex items-center justify-center text-base shrink-0">
            ☕
          </div>
          <div>
            <span className="text-xs font-bold text-[#F2F4F8] block">3. Descanse</span>
            <p className="text-[11px] text-[#8A93A6] mt-0.5 leading-snug">
              Descanso inicia só; ao chegar a 0, alarme toca até desligar.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
