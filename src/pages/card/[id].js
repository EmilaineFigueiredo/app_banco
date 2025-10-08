import { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import Link from 'next/link'
import { carregarPorIdAPI } from '@/services/api'

export default function Detalhes() {
  const router = useRouter()
  const { id } = router.query
  const [cartao, setCartao] = useState(null)

  useEffect(() => {
    const carregarCartao = async () => {
      if (!id) return
      
      try {
        const data = await carregarPorIdAPI(id)
        setCartao(data)
      } catch (error) {
        console.error(error)
        alert('Erro ao carregar')
      }
    }
    
    carregarCartao()
  }, [id])

  if (!cartao) return <div className="text-center">Cartão não encontrado</div>

  return (
    <div className="bg-white rounded-lg shadow-md p-6 text-sm">
      <Link href="/cards" className="text-black hover:underline mb-4 inline-block">
        ← Voltar a página de cartões
      </Link>

      <div className="max-w-2xl mx-auto text-center">
        <h1 className="text-2xl font-bold text-gray-700 mb-4">{cartao.nome}</h1>
        <p className="text-xl font-bold text-gray-600 mb-6">{cartao.numero}</p>
        
        <div className="bg-gray-50 rounded-lg p-4 mb-6">
          <p className="text-gray-700">ID do Cartão: <span className="font-semibold">{cartao.id}</span></p>
        </div>
      </div>
    </div>
  )
}
