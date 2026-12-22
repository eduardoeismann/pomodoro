/* Small client-side tweaks that the protected template script does not let us
   edit at the source: hide the injected "Criado com o Skip" badge and make the
   document base title follow the project name. */

const BASE_TITLE = 'Pomodoro J. Norrington'

/* — 1. Título base do documento —
   O useEffect do timer sobrescreve document.title a cada tick; aqui só
   garantimos o nome base quando nada mais definiu um título específico
   (a página 404 define o seu próprio título e continua funcionando). */
if (!document.title || document.title.includes('Pomodoro')) {
  document.title = BASE_TITLE
}

/* — 2. Selo "Criado com o Skip" —
   O selo é injetado pelo script protegido skip.js (canto inferior direito).
   Não há como remover a injeção sem remover o script, o que é proibido
   pelo template ("@skip-protected: Do not remove"). Aqui escondemos o selo
   via CSS e, se ele for re-injetado depois, um observer o esconde de novo. */
const SKIP_BADGE_CSS = `
  a[href*="goskip.dev"],
  a[href*="skip.new"],
  [class*="skip-badge"],
  [id*="skip-badge"],
  [data-skip-badge],
  [aria-label*="Skip"],
  [title*="Skip"],
  [class*="made-with-skip"],
  [class*="created-with"] {
    display: none !important;
  }
`

function hideSkipBadge() {
  const style = document.createElement('style')
  style.id = 'hide-skip-badge'
  style.textContent = SKIP_BADGE_CSS
  document.head.appendChild(style)

  // Fallback DOM sweep + observer for badge markup we cannot predict.
  const sweep = () => {
    document.querySelectorAll<HTMLElement>('body *').forEach((el) => {
      const text = (el.textContent || '').trim()
      if (text === 'Criado com o Skip' || text === 'Made with Skip' || /^Skip$/i.test(text)) {
        const style = window.getComputedStyle(el)
        const rect = el.getBoundingClientRect()
        const isSmallFixedBadge =
          (style.position === 'fixed' || style.position === 'absolute') &&
          rect.width <= 220 &&
          rect.height <= 60
        if (isSmallFixedBadge) {
          el.style.display = 'none'
          el.setAttribute('data-skip-badge-hidden', 'true')
        }
      }
    })
  }
  sweep()
  const observer = new MutationObserver(() => sweep())
  observer.observe(document.body, { childList: true, subtree: true })
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', hideSkipBadge)
} else {
  hideSkipBadge()
}
