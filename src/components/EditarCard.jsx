import { useState, useEffect } from 'react'
import { atualizarAPI } from '@/services/api'

export default function EditarProduto({ isOpen, onClose, onSuccess, cartao }) {
  const [formData, setFormData] = useState({
    nome: '',
    numero: ''
  })

  useEffect(() => {
    if (cartao) {
      setFormData({
        nome: cartao.nome || '',
        numero: cartao.numero?.toString() || ''
      })
    }
  }, [cartao])

    function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  async function handleSubmit(e) {
    e.preventDefault()

    try {
      await atualizarAPI(cartao.id, formData)
      alert('Cartão atualizado com sucesso!')
      onSuccess()
      onClose()
    } catch (error) {
      alert('Erro ao atualizar cartão')
    }
  }

  function handleClose() {
    setFormData({ nome: '', numero: '' })
    onClose()
  }

  if (!isOpen || !cartao) return null

  return (
    <div className="fixed inset-0 bg-white bg-opacity-30 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4 max-h-[90vh] overflow-y-auto shadow-2xl border border-gray-200">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Editar Cartão</h2>
          <button onClick={handleClose} className="text-gray-400 hover:text-gray-600 text-2xl">
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="nome" className="block text-sm font-medium text-gray-700 mb-2">
              Nome do Banco
            </label>
            <input type="text" id="nome" name="nome" value={formData.nome} onChange={handleChange} required className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>

          <div>
            <label htmlFor="numero" className="block text-sm font-medium text-gray-700 mb-2">
              Número do cartão
            </label>
            <input
              type="text"
              id="numero"
              name="numero"
              value={formData.numero}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="flex space-x-3 pt-4">
            <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex-1">
              Atualizar
            </button>

            <button type="button" onClick={handleClose} className="bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-700 flex-1">
              Cancelar
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
