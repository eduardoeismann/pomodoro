/* 404 Page - Página não encontrada */
import { useLocation, Link } from 'react-router-dom'
import { useEffect } from 'react'
import { ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { PROJECT_NAME } from '@/lib/branding'

const NotFound = () => {
  const location = useLocation()

  useEffect(() => {
    document.title = `Página não encontrada — ${PROJECT_NAME}`
    console.error('404 Error: Rota inexistente:', location.pathname)
  }, [location.pathname])

  return (
    <main className="min-h-dvh flex items-center justify-center bg-[#101216] text-[#F2F4F8] p-4">
      <div className="text-center max-w-md p-8 rounded-3xl bg-[#1A1D24] border border-[#2A2F3A] shadow-2xl">
        <span className="text-5xl mb-4 block" role="img" aria-label="Tomate">
          🍅
        </span>
        <h1 className="text-5xl font-bold mb-2 text-[#E6533C]">404</h1>
        <p className="text-lg font-semibold text-[#F2F4F8] mb-2">Página não encontrada</p>
        <p className="text-sm text-[#8A93A6] mb-6">
          A página que você tentou acessar não existe ou foi movida.
        </p>
        <Button
          asChild
          className="bg-[#E6533C] hover:bg-[#CC4531] text-white font-semibold rounded-xl h-11 px-6 gap-2"
        >
          <Link to="/">
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Voltar ao {PROJECT_NAME}</span>
          </Link>
        </Button>
      </div>
    </main>
  )
}

export default NotFound
