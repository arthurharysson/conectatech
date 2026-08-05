import { prisma } from '@/lib/prisma'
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

    // Verificar se já existe usuário com esse email
    let usuario = await prisma.usuario.findUnique({
      where: { email: email.toLowerCase().trim() },
    })

    if (!usuario) {
      // Criar novo usuário
      usuario = await prisma.usuario.create({
        data: {
          nome: nome.trim(),
          email: email.toLowerCase().trim(),
        },
      })
    }

    return Response.json({ usuario })
  } catch (error) {
    console.error('Erro ao criar usuário:', error)
    return Response.json({ erro: 'Erro interno do servidor.' }, { status: 500 })
  }
}
