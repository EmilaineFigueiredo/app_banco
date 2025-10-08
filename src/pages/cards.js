import { useState, useEffect } from 'react'
import Link from 'next/link'
import AdicionarCard from '@/components/AdicionarCard'
import EditarCard from '@/components/EditarCard'
import { carregarAPI, eliminarAPI } from '@/services/api'

export default function Produtos() {
  const [cartoes, setCartoes] = useState([])
  const [showAddModal, setShowAddModal] = useState(false)
  const [showEditModal, setShowEditModal] = useState(false)
  const [cartaoToEdit, setCartaoToEdit] = useState(null)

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

  async function eliminarCartao(id) {
    if (confirm('Tens a certeza que queres eliminar este cartão?')) {
      try {
        await eliminarAPI(id)
        setCartoes(cartoes.filter(c => c.id !== id))
      } catch (error) {
        alert('Erro ao eliminar cartão')
      }
    }
  }

  function handleEditCartao(cartao) {
    setCartaoToEdit(cartao)
    setShowEditModal(true)
  }

  function handleAddCartao(novoCartao) {
    // Se você quiser fazer via API ou apenas localmente:
    // Aqui apenas adiciona localmente. Se for API, chame sua rota de criação antes.
    setCartoes(prev => [...prev, novoCartao])
  }

  function handleSaveEdit(cartaoAtualizado) {
    setCartoes(prev =>
      prev.map(c => (c.id === cartaoAtualizado.id ? cartaoAtualizado : c))
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Meus Cartões</h1>
          <p className="text-gray-600">Gerencie seus cartões bancários</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {cartoes.map((cartao) => (
          <div
            key={cartao.id}
            className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow relative"
          >
            <h2 className="text-xl font-bold text-gray-800 mb-2">{cartao.nome}</h2>
            <p className="text-gray-600 mb-4">Número: {cartao.numero}</p>

            <div className="flex justify-between text-sm">
              <Link href={`/cartao/${cartao.id}`} className="text-blue-600 hover:underline">
                Ver
              </Link>
              <button onClick={() => handleEditCartao(cartao)} className="text-yellow-600 hover:underline">
                Editar
              </button>
              <button onClick={() => eliminarCartao(cartao.id)} className="text-red-600 hover:underline">
                Eliminar
              </button>
            </div>
          </div>
        ))}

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

      <EditarCard
        isOpen={showEditModal}
        onClose={() => setShowEditModal(false)}
        cartao={cartaoToEdit}
        onSave={(cartaoAtualizado) => {
          handleSaveEdit(cartaoAtualizado)
          setShowEditModal(false)
        }}
      />
    </div>
  )
}
