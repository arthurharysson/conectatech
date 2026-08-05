import { prisma } from '@/lib/prisma'
import { NextRequest } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { usuarioId, moduloId, acertos, total } = body

    if (!usuarioId || !moduloId || acertos === undefined || !total) {
      return Response.json({ erro: 'Dados incompletos.' }, { status: 400 })
    }

    const resultado = await prisma.resultadoQuiz.upsert({
      where: {
        usuarioId_moduloId: {
          usuarioId: parseInt(usuarioId),
          moduloId: parseInt(moduloId),
        },
      },
      update: {
        acertos: parseInt(acertos),
        total: parseInt(total),
      },
      create: {
        usuarioId: parseInt(usuarioId),
        moduloId: parseInt(moduloId),
        acertos: parseInt(acertos),
        total: parseInt(total),
      },
    })

    // Verificar se passou (60%)
    const passou = acertos / total >= 0.6

    if (passou) {
      // Marcar módulo como concluído
      await prisma.progresso.upsert({
        where: {
          usuarioId_moduloId: {
            usuarioId: parseInt(usuarioId),
            moduloId: parseInt(moduloId),
          },
        },
        update: { concluido: true },
        create: {
          usuarioId: parseInt(usuarioId),
          moduloId: parseInt(moduloId),
          concluido: true,
        },
      })
    }

    return Response.json({ resultado, passou })
  } catch (error) {
    console.error('Erro ao salvar quiz:', error)
    return Response.json({ erro: 'Erro interno do servidor.' }, { status: 500 })
  }
}
