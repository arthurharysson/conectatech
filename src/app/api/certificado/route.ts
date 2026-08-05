import { prisma } from '@/lib/prisma'
import { modulos } from '@/lib/modulos'
import { NextRequest } from 'next/server'

// GET: verificar se usuário tem certificado
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const usuarioId = searchParams.get('usuarioId')

  if (!usuarioId) {
    return Response.json({ erro: 'usuarioId é obrigatório.' }, { status: 400 })
  }

  const certificado = await prisma.certificado.findUnique({
    where: { usuarioId: parseInt(usuarioId) },
    include: { usuario: true },
  })

  return Response.json({ certificado })
}

// POST: gerar certificado
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { usuarioId, acertos, total } = body

    if (!usuarioId || acertos === undefined || !total) {
      return Response.json({ erro: 'Dados incompletos.' }, { status: 400 })
    }

    const notaFinal = (acertos / total) * 100

    if (notaFinal < 60) {
      return Response.json(
        { erro: 'Nota insuficiente. É necessário pelo menos 60 pontos para receber o certificado.' },
        { status: 400 }
      )
    }

    // Verificar se todos os módulos foram concluídos
    const progressos = await prisma.progresso.findMany({
      where: { usuarioId: parseInt(usuarioId) },
    })

    const modulosConcluidos = progressos.filter((p) => p.concluido).map((p) => p.moduloId)
    const todosModulos = modulos.map((m) => m.id)
    const todosConcluidos = todosModulos.every((id) => modulosConcluidos.includes(id))

    if (!todosConcluidos) {
      return Response.json(
        { erro: 'Você precisa concluir todos os módulos antes de receber o certificado.' },
        { status: 400 }
      )
    }

    const certificado = await prisma.certificado.upsert({
      where: { usuarioId: parseInt(usuarioId) },
      update: { notaFinal },
      create: {
        usuarioId: parseInt(usuarioId),
        notaFinal,
      },
      include: { usuario: true },
    })

    return Response.json({ certificado })
  } catch (error) {
    console.error('Erro ao gerar certificado:', error)
    return Response.json({ erro: 'Erro interno do servidor.' }, { status: 500 })
  }
}
