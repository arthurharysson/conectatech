'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { modulos } from '@/lib/modulos'

type Usuario = {
  id: number
  nome: string
  email: string
}

type ProgressoItem = {
  moduloId: number
  concluido: boolean
}

type ResultadoItem = {
  moduloId: number
  acertos: number
  total: number
}

const icones = ['💻', '🔧', '💾', '🖥️', '🎮', '🛠️']

export default function ModulosPage() {
  const router = useRouter()
  const [usuario, setUsuario] = useState<Usuario | null>(null)
  const [progresso, setProgresso] = useState<ProgressoItem[]>([])
  const [resultados, setResultados] = useState<ResultadoItem[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const dados = localStorage.getItem('conectatech_usuario')
    if (!dados) {
      router.push('/')
      return
    }
    const user: Usuario = JSON.parse(dados)
    setUsuario(user)

    // Buscar progresso no localStorage
    try {
      const storedProgresso = localStorage.getItem(`conectatech_progresso_${user.id}`) || localStorage.getItem('conectatech_progresso')
      const storedResultados = localStorage.getItem(`conectatech_resultados_${user.id}`) || localStorage.getItem('conectatech_resultados')

      if (storedProgresso) {
        setProgresso(JSON.parse(storedProgresso))
      }
      if (storedResultados) {
        setResultados(JSON.parse(storedResultados))
      }
    } catch (e) {
      console.error('Erro ao carregar dados do localStorage:', e)
    } finally {
      setLoading(false)
    }
  }, [router])

  function isModuloDesbloqueado(moduloId: number): boolean {
    if (moduloId === 1) return true
    const anterior = progresso.find((p) => p.moduloId === moduloId - 1)
    return anterior?.concluido === true
  }

  function isModuloConcluido(moduloId: number): boolean {
    return progresso.find((p) => p.moduloId === moduloId)?.concluido === true
  }

  function getNotaModulo(moduloId: number): string | null {
    const r = resultados.find((r) => r.moduloId === moduloId)
    if (!r) return null
    return `${r.acertos}/${r.total}`
  }

  const totalConcluidos = modulos.filter((m) => isModuloConcluido(m.id)).length
  const percentual = Math.round((totalConcluidos / modulos.length) * 100)
  const todosModulosConcluidos = totalConcluidos === modulos.length

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-sky-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-slate-400">Carregando módulos...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Header */}
      <header className="sticky top-0 z-50 glass border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-sky-400 to-indigo-600 flex items-center justify-center">
              <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18"
                />
              </svg>
            </div>
            <span className="text-white font-bold">
              Conecta<span className="gradient-text">Tech</span>
            </span>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-slate-400 text-sm hidden sm:block">
              Olá, <span className="text-white font-medium">{usuario?.nome.split(' ')[0]}</span>
            </span>
            <button
              id="btn-sair"
              onClick={() => {
                localStorage.removeItem('conectatech_usuario')
                router.push('/')
              }}
              className="text-slate-500 hover:text-white text-sm transition-colors"
            >
              Sair
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* Progress overview */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-2xl font-bold text-white mb-1">Seus Módulos</h1>
              <p className="text-slate-400 text-sm">
                {totalConcluidos} de {modulos.length} módulos concluídos
              </p>
            </div>
            <div className="text-right">
              <span className="text-3xl font-bold gradient-text">{percentual}%</span>
              <p className="text-slate-500 text-xs">completo</p>
            </div>
          </div>
          <div className="w-full h-3 bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-sky-500 to-indigo-600 rounded-full transition-all duration-700"
              style={{ width: `${percentual}%` }}
            />
          </div>
        </div>

        {/* Módulos grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {modulos.map((modulo, index) => {
            const desbloqueado = isModuloDesbloqueado(modulo.id)
            const concluido = isModuloConcluido(modulo.id)
            const nota = getNotaModulo(modulo.id)

            return (
              <div
                key={modulo.id}
                className={`relative rounded-2xl border transition-all duration-300 overflow-hidden ${
                  desbloqueado
                    ? concluido
                      ? 'border-green-500/30 bg-green-500/5 hover:border-green-400/50'
                      : 'border-slate-700 bg-slate-900 hover:border-sky-500/50 hover:shadow-lg hover:shadow-sky-500/10'
                    : 'border-slate-800 bg-slate-900/50 opacity-60 cursor-not-allowed'
                }`}
              >
                {/* Status badge */}
                <div className="absolute top-4 right-4">
                  {concluido ? (
                    <span className="flex items-center gap-1 bg-green-500/20 text-green-400 text-xs px-2 py-1 rounded-full border border-green-500/30">
                      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                      Concluído
                    </span>
                  ) : !desbloqueado ? (
                    <span className="flex items-center gap-1 bg-slate-700/50 text-slate-500 text-xs px-2 py-1 rounded-full">
                      🔒 Bloqueado
                    </span>
                  ) : (
                    <span className="bg-sky-500/20 text-sky-400 text-xs px-2 py-1 rounded-full border border-sky-500/30">
                      Disponível
                    </span>
                  )}
                </div>

                <div className="p-6">
                  {/* Icon + number */}
                  <div className="flex items-center gap-3 mb-4">
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl ${
                        concluido
                          ? 'bg-green-500/20'
                          : desbloqueado
                          ? 'bg-sky-500/20'
                          : 'bg-slate-700/50'
                      }`}
                    >
                      {icones[index]}
                    </div>
                    <span className="text-slate-500 text-sm font-medium">Módulo {modulo.id}</span>
                  </div>

                  <h2 className="text-white font-semibold text-lg mb-2 leading-tight">{modulo.titulo}</h2>
                  <p className="text-slate-400 text-sm leading-relaxed mb-4 line-clamp-2">{modulo.descricao}</p>

                  {/* Score */}
                  {nota && (
                    <div className="mb-4 bg-slate-800/50 rounded-lg px-3 py-2 flex items-center justify-between">
                      <span className="text-slate-400 text-xs">Nota do quiz</span>
                      <span className="text-green-400 text-sm font-semibold">{nota} acertos</span>
                    </div>
                  )}

                  {/* Action */}
                  {desbloqueado ? (
                    <Link
                      href={`/modulos/${modulo.id}`}
                      id={`btn-modulo-${modulo.id}`}
                      className={`block w-full text-center py-2.5 px-4 rounded-xl font-medium text-sm transition-all duration-200 ${
                        concluido
                          ? 'bg-green-500/20 text-green-400 hover:bg-green-500/30 border border-green-500/30'
                          : 'bg-gradient-to-r from-sky-500 to-indigo-600 text-white hover:from-sky-400 hover:to-indigo-500 shadow-md shadow-sky-500/20'
                      }`}
                    >
                      {concluido ? '🔄 Revisar Módulo' : '▶ Iniciar Módulo'}
                    </Link>
                  ) : (
                    <div className="w-full text-center py-2.5 px-4 rounded-xl font-medium text-sm bg-slate-800/50 text-slate-600">
                      🔒 Conclua o módulo anterior
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>

        {/* Prova Final e Certificado */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Prova Final */}
          <div
            className={`rounded-2xl border p-6 transition-all duration-300 ${
              todosModulosConcluidos
                ? 'border-yellow-500/30 bg-yellow-500/5 hover:border-yellow-400/50'
                : 'border-slate-800 bg-slate-900/50 opacity-60'
            }`}
          >
            <div className="flex items-center gap-3 mb-4">
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl ${
                  todosModulosConcluidos ? 'bg-yellow-500/20' : 'bg-slate-700/50'
                }`}
              >
                📋
              </div>
              <div>
                <h3 className="text-white font-semibold">Prova Final</h3>
                <p className="text-slate-500 text-xs">20 questões — nota mínima 60</p>
              </div>
            </div>
            <p className="text-slate-400 text-sm mb-4">
              Teste seus conhecimentos sobre todos os módulos de hardware.
            </p>
            {todosModulosConcluidos ? (
              <Link
                href="/prova-final"
                id="btn-prova-final"
                className="block w-full text-center py-2.5 px-4 rounded-xl font-medium text-sm bg-gradient-to-r from-yellow-500 to-orange-500 text-white hover:from-yellow-400 hover:to-orange-400 shadow-md shadow-yellow-500/20 transition-all"
              >
                ✍️ Fazer a Prova Final
              </Link>
            ) : (
              <div className="w-full text-center py-2.5 px-4 rounded-xl font-medium text-sm bg-slate-800/50 text-slate-600">
                🔒 Conclua todos os módulos
              </div>
            )}
          </div>

          {/* Certificado */}
          <div className={`rounded-2xl border p-6 transition-all duration-300 border-slate-800 bg-slate-900/50`}>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl bg-slate-700/50">
                🏆
              </div>
              <div>
                <h3 className="text-white font-semibold">Certificado Digital</h3>
                <p className="text-slate-500 text-xs">8 horas de capacitação</p>
              </div>
            </div>
            <p className="text-slate-400 text-sm mb-4">
              Emita seu certificado após concluir a prova com nota mínima de 60 pontos.
            </p>
            <Link
              href="/certificado"
              id="btn-certificado"
              className="block w-full text-center py-2.5 px-4 rounded-xl font-medium text-sm bg-slate-800/70 text-slate-400 hover:bg-slate-700/70 hover:text-slate-300 border border-slate-700 transition-all"
            >
              🎓 Ver Certificado
            </Link>
          </div>
        </div>
      </main>
    </div>
  )
}
