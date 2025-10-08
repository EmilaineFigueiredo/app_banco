import { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import Link from 'next/link'
import { carregarPorIdAPI } from '@/services/api'
import { eliminarAPI } from '@/services/api'
import EditarCard from '@/components/EditarCard'

export default function Detalhes() {
  const router = useRouter()
  const { id } = router.query
  const [cartao, setCartao] = useState(null)
  const [cartaoToEdit, setCartaoToEdit] = useState(null)
  const [showEditModal, setShowEditModal] = useState(false)


  function handleEditCartao(cartao) {
    setCartaoToEdit(cartao)
    setShowEditModal(true)
  }

  function handleSaveEdit(cartaoAtualizado) {
    setCartoes(prev =>
      prev.map(c => (c.id === cartaoAtualizado.id ? cartaoAtualizado : c))
    )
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
        <p className="text-gray-700">ID do Cartão: <span className="font-semibold">{cartao.id}</span></p>

        <div className="flex justify-between text-sm">
          <button onClick={() => handleEditCartao(cartao)} className="text-black hover:text-yellow-300">
            Editar
          </button>
          <button onClick={() => eliminarCartao(cartao.id)} className="text-black hover:text-red-400">
            Eliminar
          </button>
        </div>
      </div>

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
