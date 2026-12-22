import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Bell, Coffee, Flame, CheckCircle2 } from 'lucide-react'

interface HowItWorksModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function HowItWorksModal({ open, onOpenChange }: HowItWorksModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-[#1A1D24] text-[#F2F4F8] border-[#2A2F3A] max-w-md w-[calc(100vw-2rem)] rounded-2xl p-6 sm:p-7 shadow-2xl">
        <DialogHeader className="text-left space-y-2">
          <div className="flex items-center gap-2.5">
            <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-[#E6533C]/15 text-[#E6533C] text-lg select-none">
              🍅
            </span>
            <DialogTitle className="text-xl font-bold text-[#F2F4F8]">
              Como funciona o Pomodoro
            </DialogTitle>
          </div>
          <DialogDescription className="text-sm text-[#8A93A6]">
            A técnica Pomodoro organiza seu dia em blocos focados de trabalho intercalados por
            pausas revigorantes.
          </DialogDescription>
        </DialogHeader>

        <div className="my-3 space-y-3.5">
          <div className="flex items-start gap-3 p-3.5 rounded-xl bg-[#101216]/60 border border-[#2A2F3A]/80">
            <div className="w-8 h-8 rounded-lg bg-[#E6533C]/20 text-[#E6533C] flex items-center justify-center shrink-0 mt-0.5">
              <Flame className="w-4 h-4" aria-hidden="true" />
            </div>
            <div>
              <p className="text-sm font-semibold text-[#F2F4F8]">
                1. Bloco de Trabalho (foco total)
              </p>
              <p className="text-xs text-[#8A93A6] mt-0.5 leading-relaxed">
                O contador regressivo corre do tempo definido (padrão 50 min) até 00:00 sem
                distrações.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3.5 rounded-xl bg-[#101216]/60 border border-[#2A2F3A]/80">
            <div className="w-8 h-8 rounded-lg bg-[#FFB84D]/20 text-[#FFB84D] flex items-center justify-center shrink-0 mt-0.5">
              <Bell className="w-4 h-4" aria-hidden="true" />
            </div>
            <div>
              <p className="text-sm font-semibold text-[#F2F4F8]">2. Alarme Único de Transição</p>
              <p className="text-xs text-[#8A93A6] mt-0.5 leading-relaxed">
                Ao bater 00:00, um alarme suave soa{' '}
                <strong className="text-[#FFB84D] font-medium">apenas uma vez</strong> e o tempo de
                descanso se inicia imediatamente sozinho.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3.5 rounded-xl bg-[#101216]/60 border border-[#2A2F3A]/80">
            <div className="w-8 h-8 rounded-lg bg-[#2EC4B6]/20 text-[#2EC4B6] flex items-center justify-center shrink-0 mt-0.5">
              <Coffee className="w-4 h-4" aria-hidden="true" />
            </div>
            <div>
              <p className="text-sm font-semibold text-[#F2F4F8]">3. Intervalo de Descanso</p>
              <p className="text-xs text-[#8A93A6] mt-0.5 leading-relaxed">
                O descanso (padrão 10 min) corre até 00:00 para você respirar, tomar água ou
                alongar.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3.5 rounded-xl bg-[#101216]/60 border border-[#2A2F3A]/80">
            <div className="w-8 h-8 rounded-lg bg-[#FFB84D]/20 text-[#FFB84D] flex items-center justify-center shrink-0 mt-0.5">
              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
            </div>
            <div>
              <p className="text-sm font-semibold text-[#F2F4F8]">4. Conclusão do Ciclo</p>
              <p className="text-xs text-[#8A93A6] mt-0.5 leading-relaxed">
                Quando o descanso atinge zero, um alarme contínuo toca{' '}
                <strong className="text-[#FFB84D] font-medium">até você desligar</strong> com o
                botão &quot;Desligar alarme&quot;.
              </p>
            </div>
          </div>
        </div>

        <div className="pt-2">
          <Button
            type="button"
            onClick={() => onOpenChange(false)}
            className="w-full bg-[#E6533C] hover:bg-[#CC4531] text-[#F2F4F8] font-semibold h-11 rounded-xl transition-transform active:scale-[0.98]"
          >
            Entendi, vamos lá!
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
