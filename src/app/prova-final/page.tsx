'use client'

import { useState, useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { questoesProvaFinal, modulos } from '@/lib/modulos'

type Usuario = {
  id: number
  nome: string
  email: string
}

type Etapa = 'intro' | 'prova' | 'resultado'

export default function ProvaFinalPage() {
  const router = useRouter()
  const [usuario, setUsuario] = useState<Usuario | null>(null)
  const [etapa, setEtapa] = useState<Etapa>('intro')
  const [respostas, setRespostas] = useState<Record<number, number>>({})
  const [resultado, setResultado] = useState<{
    acertos: number
    total: number
    nota: number
    passou: boolean
    certificado?: { id: number }
  } | null>(null)
  const [enviando, setEnviando] = useState(false)
  const [questaoAtual, setQuestaoAtual] = useState(0)
  const timeoutRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    const dados = localStorage.getItem('conectatech_usuario')
    if (!dados) {
      router.push('/')
      return
    }
    setUsuario(JSON.parse(dados))
  }, [router])

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    }
  }, [])

  function selecionarOpcao(indiceQuestao: number, indiceOpcao: number) {
    setRespostas((prev) => ({ ...prev, [indiceQuestao]: indiceOpcao }))
    
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
    }

    if (indiceQuestao < questoesProvaFinal.length - 1) {
      timeoutRef.current = setTimeout(() => {
        setQuestaoAtual((prev) => Math.min(questoesProvaFinal.length - 1, prev + 1))
      }, 300)
    }
  }

  function mudarQuestao(novoIndice: number) {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
    }
    setQuestaoAtual(Math.max(0, Math.min(questoesProvaFinal.length - 1, novoIndice)))
  }

  async function handleEnviarProva() {
    if (!usuario) return
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
    }
    setEnviando(true)

    const acertos = questoesProvaFinal.reduce((total, questao, index) => {
      return respostas[index] === questao.correta ? total + 1 : total
    }, 0)

    const nota = (acertos / questoesProvaFinal.length) * 100
    const passou = nota >= 60

    if (passou) {
      const certId = usuario.id || Math.floor(100000 + Math.random() * 900000)
      const novoCertificado = {
        id: certId,
        notaFinal: nota,
        emitidoEm: new Date().toISOString(),
        usuario: usuario,
      }

      // Salvar certificado no localStorage
      localStorage.setItem(`conectatech_certificado_${usuario.id}`, JSON.stringify(novoCertificado))
      localStorage.setItem('conectatech_certificado', JSON.stringify(novoCertificado))

      // Garantir que todos os 6 módulos fiquem como concluídos
      const todosConcluidos = modulos.map((m) => ({ moduloId: m.id, concluido: true }))
      localStorage.setItem(`conectatech_progresso_${usuario.id}`, JSON.stringify(todosConcluidos))
      localStorage.setItem('conectatech_progresso', JSON.stringify(todosConcluidos))

      setResultado({
        acertos,
        total: questoesProvaFinal.length,
        nota,
        passou: true,
        certificado: { id: certId },
      })
    } else {
      setResultado({
        acertos,
        total: questoesProvaFinal.length,
        nota,
        passou: false,
      })
    }

    setEtapa('resultado')
    setEnviando(false)
  }

  const todasRespondidas = questoesProvaFinal.every((_, index) => respostas[index] !== undefined)
  const respondidas = Object.keys(respostas).length
  const questaoSegura = questoesProvaFinal[Math.min(questaoAtual, questoesProvaFinal.length - 1)] ?? questoesProvaFinal[0]

  if (!usuario) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-sky-500 border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Header */}
      <header className="sticky top-0 z-50 glass border-b border-slate-800">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/modulos" id="btn-voltar-modulos-prova" className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors text-sm">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Módulos
          </Link>
          <h1 className="text-white font-semibold">Prova Final</h1>
          {etapa === 'prova' && (
            <span className="text-slate-400 text-sm">
              {respondidas}/{questoesProvaFinal.length}
            </span>
          )}
          {etapa !== 'prova' && <div />}
        </div>
        {etapa === 'prova' && (
          <div className="max-w-4xl mx-auto px-4 pb-3">
            <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full transition-all duration-300"
                style={{ width: `${(respondidas / questoesProvaFinal.length) * 100}%` }}
              />
            </div>
          </div>
        )}
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* INTRO */}
        {etapa === 'intro' && (
          <div className="text-center max-w-2xl mx-auto">
            <div className="text-8xl mb-6">📋</div>
            <h2 className="text-3xl font-bold text-white mb-4">Prova Final</h2>
            <p className="text-slate-400 text-lg mb-6 leading-relaxed">
              Esta é a prova integradora que testa seus conhecimentos sobre todos os 6 módulos de hardware.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8">
              {[
                { icon: '❓', valor: '20', label: 'Questões' },
                { icon: '✅', valor: '60%', label: 'Nota mínima' },
                { icon: '🏆', valor: '1x', label: 'Tentativas' },
                { icon: '📚', valor: '6', label: 'Módulos cobertos' },
                { icon: '⏱️', valor: 'Livre', label: 'Tempo' },
                { icon: '🎓', valor: '8h', label: 'Certificado' },
              ].map((item) => (
                <div key={item.label} className="glass rounded-xl p-4 text-center">
                  <div className="text-2xl mb-1">{item.icon}</div>
                  <div className="text-xl font-bold text-white">{item.valor}</div>
                  <div className="text-slate-500 text-xs">{item.label}</div>
                </div>
              ))}
            </div>

            <div className="glass rounded-xl p-4 mb-8 text-left">
              <p className="text-yellow-400 font-semibold mb-2">⚠️ Atenção:</p>
              <ul className="text-slate-400 text-sm space-y-1">
                <li>• Responda todas as 20 questões antes de enviar</li>
                <li>• Você precisa acertar pelo menos 12 questões (60%)</li>
                <li>• Ao enviar, não será possível alterar as respostas</li>
                <li>• O certificado é gerado automaticamente ao passar</li>
              </ul>
            </div>

            <button
              id="btn-iniciar-prova"
              onClick={() => {
                setQuestaoAtual(0)
                setEtapa('prova')
              }}
              className="px-12 py-4 bg-gradient-to-r from-yellow-500 to-orange-500 text-white font-bold text-lg rounded-xl hover:from-yellow-400 hover:to-orange-400 transition-all duration-300 transform hover:scale-[1.02] shadow-lg shadow-yellow-500/25"
            >
              ✍️ Iniciar Prova
            </button>
          </div>
        )}

        {/* PROVA */}
        {etapa === 'prova' && (
          <div>
            {/* Navegação rápida */}
            <div className="flex flex-wrap gap-2 mb-6">
              {questoesProvaFinal.map((_, i) => (
                <button
                  key={i}
                  onClick={() => mudarQuestao(i)}
                  className={`w-9 h-9 rounded-lg text-sm font-medium transition-colors ${
                    questaoAtual === i
                      ? 'bg-sky-500 text-white'
                      : respostas[i] !== undefined
                      ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                      : 'bg-slate-800 text-slate-500 hover:text-white'
                  }`}
                >
                  {i + 1}
                </button>
              ))}
            </div>

            {/* Questão atual */}
            <div className="glass rounded-2xl p-6 mb-6">
              <div className="flex items-center gap-2 mb-4">
                <span className="bg-sky-500/20 text-sky-400 text-sm font-bold px-3 py-1 rounded-full border border-sky-500/30">
                  Questão {questaoAtual + 1} de {questoesProvaFinal.length}
                </span>
              </div>
              <h3 className="text-white text-lg font-semibold mb-5 leading-relaxed">
                {questaoSegura.pergunta}
              </h3>
              <div className="space-y-3">
                {questaoSegura.alternativas.map((alt, aIndex) => (
                  <button
                    key={aIndex}
                    id={`prova-questao-${questaoAtual + 1}-opcao-${aIndex + 1}`}
                    onClick={() => selecionarOpcao(questaoAtual, aIndex)}
                    className={`w-full text-left px-4 py-3 rounded-xl border transition-all duration-200 ${
                      respostas[questaoAtual] === aIndex
                        ? 'border-sky-500 bg-sky-500/20 text-white'
                        : 'border-slate-700 bg-slate-800/50 text-slate-300 hover:border-slate-600 hover:text-white'
                    }`}
                  >
                    <span className="font-medium text-sky-400 mr-3">{String.fromCharCode(65 + aIndex)}.</span>
                    {alt}
                  </button>
                ))}
              </div>
            </div>

            {/* Navegação entre questões */}
            <div className="flex items-center justify-between gap-4">
              <button
                onClick={() => mudarQuestao(questaoAtual - 1)}
                disabled={questaoAtual === 0}
                className="px-6 py-3 border border-slate-700 text-slate-300 rounded-xl hover:border-slate-600 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              >
                ← Anterior
              </button>

              {questaoAtual < questoesProvaFinal.length - 1 ? (
                <button
                  onClick={() => mudarQuestao(questaoAtual + 1)}
                  className="px-6 py-3 border border-slate-700 text-slate-300 rounded-xl hover:border-sky-500 hover:text-sky-400 transition-colors"
                >
                  Próxima →
                </button>
              ) : (
                <button
                  id="btn-enviar-prova"
                  onClick={handleEnviarProva}
                  disabled={!todasRespondidas || enviando}
                  className="px-8 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold rounded-xl hover:from-green-400 hover:to-emerald-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-green-500/25"
                >
                  {enviando ? 'Enviando...' : `Enviar Prova (${respondidas}/${questoesProvaFinal.length})`}
                </button>
              )}
            </div>
          </div>
        )}

        {/* RESULTADO */}
        {etapa === 'resultado' && resultado && (
          <div className="text-center max-w-2xl mx-auto">
            <div
              className={`inline-flex items-center justify-center w-28 h-28 rounded-full text-6xl mb-6 ${
                resultado.passou
                  ? 'bg-green-500/20 border-2 border-green-500'
                  : 'bg-red-500/20 border-2 border-red-500'
              }`}
            >
              {resultado.passou ? '🏆' : '📚'}
            </div>

            <h2 className="text-4xl font-bold text-white mb-3">
              {resultado.passou ? 'Aprovado!' : 'Não Aprovado'}
            </h2>

            <p className="text-slate-400 text-lg mb-8">
              {resultado.passou
                ? 'Parabéns! Você demonstrou excelente conhecimento em hardware!'
                : 'Revise os módulos e tente novamente.'}
            </p>

            {/* Score card */}
            <div className={`glass rounded-2xl p-8 mb-8 ${resultado.passou ? 'border-green-500/30' : 'border-red-500/30'} border`}>
              <div className={`text-6xl font-bold mb-2 ${resultado.passou ? 'text-green-400' : 'text-red-400'}`}>
                {Math.round(resultado.nota)}
              </div>
              <div className="text-slate-400 mb-4">pontos de 100</div>
              <div className="flex justify-center gap-8">
                <div className="text-center">
                  <div className="text-2xl font-bold text-white">{resultado.acertos}</div>
                  <div className="text-slate-500 text-sm">acertos</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-slate-500">{resultado.total - resultado.acertos}</div>
                  <div className="text-slate-500 text-sm">erros</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-white">{resultado.total}</div>
                  <div className="text-slate-500 text-sm">total</div>
                </div>
              </div>
            </div>

            {resultado.passou && resultado.certificado && (
              <div className="bg-green-500/10 border border-green-500/30 rounded-2xl p-6 mb-8">
                <div className="text-3xl mb-2">🎓</div>
                <h3 className="text-green-400 font-bold text-lg mb-1">Certificado Gerado!</h3>
                <p className="text-slate-400 text-sm">
                  Seu certificado de conclusão está disponível para download.
                </p>
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                href="/modulos"
                className="px-6 py-3 border border-slate-700 text-slate-300 rounded-xl hover:border-slate-600 hover:text-white transition-colors inline-block"
              >
                ← Voltar aos Módulos
              </Link>
              {resultado.passou && (
                <Link
                  href="/certificado"
                  id="btn-ver-certificado"
                  className="px-8 py-3 bg-gradient-to-r from-yellow-500 to-orange-500 text-white font-semibold rounded-xl hover:from-yellow-400 hover:to-orange-400 transition-all inline-block shadow-lg shadow-yellow-500/25"
                >
                  🏆 Ver Certificado
                </Link>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
