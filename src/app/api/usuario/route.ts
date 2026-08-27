import { NextRequest } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { nome, email } = body

    if (!nome || !email) {
      return Response.json({ erro: 'Nome e email são obrigatórios.' }, { status: 400 })
    }

    if (nome.trim().length < 3) {
      return Response.json({ erro: 'Nome deve ter pelo menos 3 caracteres.' }, { status: 400 })
    }

    const nomeFormatado = nome.trim()
    const emailFormatado = email.toLowerCase().trim()

    const usuario = {
      id: Math.floor(100000 + Math.random() * 900000),
      nome: nomeFormatado,
      email: emailFormatado,
      createdAt: new Date().toISOString(),
    }

    return Response.json({ usuario })
  } catch (error) {
    console.error('Erro na rota usuario:', error)
    return Response.json({ erro: 'Erro interno do servidor.' }, { status: 500 })
  }
}
