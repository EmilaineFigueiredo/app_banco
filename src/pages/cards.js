import { useState, useEffect } from 'react'
import Link from 'next/link'
import AdicionarCard from '@/components/AdicionarCard'
import { carregarAPI } from '@/services/api'

export default function Produtos() {
  const [cartoes, setCartoes] = useState([])
  const [showAddModal, setShowAddModal] = useState(false)

  useEffect(() => {
    carregarCartoes()
  }, [])

  async function carregarCartoes() {
    try {
      const data = await carregarAPI()
      setCartoes(data)
    } catch (error) {
      alert('Erro ao carregar cartões')
    }
  }

  function handleAddCartao(novoCartao) {
    setCartoes(prev => [...prev, novoCartao])
  }

  return (
    <div className="min-h-screen bg-gray-50 p-5">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-purple-900">Meus Cartões</h1>
          <p className="text-purple-600">Gerencie seus cartões bancários</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {cartoes.map((cartao, index) => {
          const bgColors = ['bg-purple-600', 'bg-blue-600', 'bg-orange-500', 'bg-teal-500']
          const bgColor = bgColors[index % bgColors.length]

          return (
            <Link href={`/card/${cartao.id}`}
              key={cartao.id}
              className={`${bgColor} rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow relative`}>
              <h2 className="text-1xl font-bold text-white mb-2">{cartao.nome}</h2>
              <p className="text-white mb-4">Número: {cartao.numero}</p>
            </Link>
          )
        })}

        {/* Cartão “+” para adicionar */}
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center justify-center border-2 border-dashed border-blue-400 rounded-xl text-blue-600 hover:bg-blue-50 transition-colors"
          style={{ minHeight: '150px' }}
        >
          <span className="text-4xl">+</span>
        </button>
      </div>
      {/* Modais */}
      <AdicionarCard
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        onAdd={(novoCartao) => {
          handleAddCartao(novoCartao)
          setShowAddModal(false)
        }}
      />
    </div>
  )
}