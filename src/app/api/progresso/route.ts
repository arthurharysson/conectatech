import { prisma } from '@/lib/prisma'
import { NextRequest } from 'next/server'

// GET: buscar progresso do usuário
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const usuarioId = searchParams.get('usuarioId')

  if (!usuarioId) {
    return Response.json({ erro: 'usuarioId é obrigatório.' }, { status: 400 })
  }

  const progresso = await prisma.progresso.findMany({
    where: { usuarioId: parseInt(usuarioId) },
  })

  const resultados = await prisma.resultadoQuiz.findMany({
    where: { usuarioId: parseInt(usuarioId) },
  })

  return Response.json({ progresso, resultados })
}

// POST: salvar progresso de módulo
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { usuarioId, moduloId, concluido } = body

    if (!usuarioId || !moduloId) {
      return Response.json({ erro: 'usuarioId e moduloId são obrigatórios.' }, { status: 400 })
    }

    const progresso = await prisma.progresso.upsert({
      where: {
        usuarioId_moduloId: {
          usuarioId: parseInt(usuarioId),
          moduloId: parseInt(moduloId),
        },
      },
      update: { concluido: Boolean(concluido) },
      create: {
        usuarioId: parseInt(usuarioId),
        moduloId: parseInt(moduloId),
        concluido: Boolean(concluido),
      },
    })

    return Response.json({ progresso })
  } catch (error) {
    console.error('Erro ao salvar progresso:', error)
    return Response.json({ erro: 'Erro interno do servidor.' }, { status: 500 })
  }
}
