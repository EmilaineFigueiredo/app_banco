export async function carregarAPI() {
  try {
    const response = await fetch('/api/cards')
    
    if (!response.ok) {
      console.error('Erro na resposta:', response.status, response.statusText)
      throw new Error('Erro ao carregar cartões')
    }
    
    const data = await response.json()
    return data

  } catch (error) {
    console.error('Erro ao carregar cartões:', error)
    throw error
  }
}

// Carregar produto por ID
export async function carregarPorIdAPI(id) {
  try {
    const response = await fetch(`/api/card/${id}`)
    
    if (!response.ok) {
      console.error('Erro na resposta:', response.status, response.statusText)
      throw new Error('Erro ao carregar')
    }
    
    const data = await response.json()
    return data

  } catch (error) {
    console.error('Erro ao carregar:', error)
    throw error
  }
}

// Adicionar novo produto
export async function adicionarAPI(dados) {
  try {
    const response = await fetch('/api/cards', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(dados)
    })

    if (!response.ok) {
      console.error('Erro na resposta:', response.status, response.statusText)
      throw new Error('Erro ao adicionar')
    }
    
    const resultado = await response.json()
    return resultado

  } catch (error) {
    console.error('Erro ao adicionar:', error)
    throw error
  }
}

// Atualizar produto existente
export async function atualizarAPI(id, dados) {
  try {
    const response = await fetch(`/api/card/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(dados)
    })

    if (!response.ok) {
      console.error('Erro na resposta:', response.status, response.statusText)
      throw new Error('Erro ao atualizar produto')
    }
    
    const resultado = await response.json()
    return resultado

  } catch (error) {
    console.error('Erro ao atualizar produto:', error)
    throw error
  }
}

// Eliminar produto
export async function eliminarAPI(id) {
  try {
    const response = await fetch(`/api/card/${id}`, { 
      method: 'DELETE' 
    })
    
    if (!response.ok) {
      console.error('Erro na resposta:', response.status, response.statusText)
      throw new Error('Erro ao eliminar produto')
    }

    return true

  } catch (error) {
    console.error('Erro ao eliminar produto:', error)
    throw error
  }
}
