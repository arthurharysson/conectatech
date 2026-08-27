'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { modulos } from '@/lib/modulos'

type Usuario = {
  id: number
  nome: string
  email: string
}

type Etapa = 'video' | 'fotos' | 'quiz' | 'resultado'

export default function ModuloPage(props: PageProps<'/modulos/[id]'>) {
  const router = useRouter()
  const [id, setId] = useState<number>(0)
  const [usuario, setUsuario] = useState<Usuario | null>(null)
  const [etapa, setEtapa] = useState<Etapa>('video')
  const [respostas, setRespostas] = useState<Record<number, number>>({})
  const [resultado, setResultado] = useState<{ acertos: number; total: number; passou: boolean } | null>(null)
  const [enviando, setEnviando] = useState(false)
  const [fotoAtual, setFotoAtual] = useState(0)

  useEffect(() => {
    const init = async () => {
      const resolvedParams = await props.params
      const moduloId = parseInt(resolvedParams.id)
      setId(moduloId)

      const dados = localStorage.getItem('conectatech_usuario')
      if (!dados) {
        router.push('/')
        return
      }
      setUsuario(JSON.parse(dados))
    }
    init()
  }, [props.params, router])

  const modulo = modulos.find((m) => m.id === id)

  if (!modulo || !usuario) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-sky-500 border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  async function handleEnviarQuiz() {
    if (!modulo || !usuario) return
    setEnviando(true)

    const acertos = modulo.quiz.reduce((total, questao, index) => {
      return respostas[index] === questao.correta ? total + 1 : total
    }, 0)

    const passou = acertos / modulo.quiz.length >= 0.6

    try {
      const userKey = usuario.id

      // 1. Salvar progresso no localStorage
      let progressoList = []
      try {
        const stored = localStorage.getItem(`conectatech_progresso_${userKey}`) || localStorage.getItem('conectatech_progresso')
        if (stored) progressoList = JSON.parse(stored)
      } catch {}

      // Atualiza ou insere o status do módulo
      progressoList = progressoList.filter((p: { moduloId: number }) => p.moduloId !== modulo.id)
      progressoList.push({ moduloId: modulo.id, concluido: passou })
      localStorage.setItem(`conectatech_progresso_${userKey}`, JSON.stringify(progressoList))
      localStorage.setItem('conectatech_progresso', JSON.stringify(progressoList))

      // 2. Salvar resultados do quiz no localStorage
      let resultadosList = []
      try {
        const storedRes = localStorage.getItem(`conectatech_resultados_${userKey}`) || localStorage.getItem('conectatech_resultados')
        if (storedRes) resultadosList = JSON.parse(storedRes)
      } catch {}

      resultadosList = resultadosList.filter((r: { moduloId: number }) => r.moduloId !== modulo.id)
      resultadosList.push({ moduloId: modulo.id, acertos, total: modulo.quiz.length })
      localStorage.setItem(`conectatech_resultados_${userKey}`, JSON.stringify(resultadosList))
      localStorage.setItem('conectatech_resultados', JSON.stringify(resultadosList))

      setResultado({ acertos, total: modulo.quiz.length, passou })
      setEtapa('resultado')
    } catch (e) {
      console.error('Erro ao salvar quiz:', e)
      setResultado({ acertos, total: modulo.quiz.length, passou })
      setEtapa('resultado')
    } finally {
      setEnviando(false)
    }
  }

  const todasRespondidas = modulo.quiz.every((_, index) => respostas[index] !== undefined)
  const progressoEtapa = etapa === 'video' ? 33 : etapa === 'fotos' ? 66 : 100

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Header */}
      <header className="sticky top-0 z-50 glass border-b border-slate-800">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-3">
            <Link href="/modulos" id="btn-voltar-modulos" className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors text-sm">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Módulos
            </Link>
            <h1 className="text-white font-semibold text-sm sm:text-base">{modulo.titulo}</h1>
            <span className="text-slate-500 text-sm">Módulo {modulo.id}/6</span>
          </div>

          {/* Progress steps */}
          <div className="flex items-center gap-2">
            {(['video', 'fotos', 'quiz'] as Etapa[]).map((e, i) => (
              <div key={e} className="flex items-center gap-2 flex-1">
                <div
                  className={`flex items-center gap-1 text-xs font-medium transition-colors ${
                    etapa === e || (etapa === 'resultado' && i === 2)
                      ? 'text-sky-400'
                      : progressoEtapa > (i + 1) * 33
                      ? 'text-green-400'
                      : 'text-slate-600'
                  }`}
                >
                  <div
                    className={`w-5 h-5 rounded-full flex items-center justify-center text-xs ${
                      etapa === e || (etapa === 'resultado' && i === 2)
                        ? 'bg-sky-500 text-white'
                        : progressoEtapa > (i + 1) * 33
                        ? 'bg-green-500 text-white'
                        : 'bg-slate-700 text-slate-500'
                    }`}
                  >
                    {i + 1}
                  </div>
                  <span className="hidden sm:inline capitalize">{e === 'video' ? 'Vídeo' : e === 'fotos' ? 'Fotos' : 'Quiz'}</span>
                </div>
                {i < 2 && <div className={`flex-1 h-0.5 ${progressoEtapa > (i + 1) * 33 ? 'bg-green-500' : 'bg-slate-700'}`} />}
              </div>
            ))}
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* ETAPA: VÍDEO */}
        {etapa === 'video' && (
          <div>
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-white mb-2">{modulo.titulo}</h2>
              <p className="text-slate-400">{modulo.descricao}</p>
            </div>

            <div className="relative rounded-2xl overflow-hidden mb-6 bg-slate-900 border border-slate-700">
              <div className="aspect-video">
                <iframe
                  src={`${modulo.videoUrl}?rel=0&showinfo=0`}
                  title={`Vídeo: ${modulo.titulo}`}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>

            <div className="glass rounded-xl p-4 mb-6 flex items-start gap-3">
              <span className="text-blue-400 text-xl mt-0.5">💡</span>
              <p className="text-slate-300 text-sm leading-relaxed">
                <span className="font-semibold text-white">Dica:</span> Assista ao vídeo completo antes de avançar. As
                perguntas do quiz serão baseadas no conteúdo apresentado.
              </p>
            </div>

            <button
              id="btn-avancar-fotos"
              onClick={() => setEtapa('fotos')}
              className="w-full sm:w-auto px-8 py-3 bg-gradient-to-r from-sky-500 to-indigo-600 text-white font-semibold rounded-xl hover:from-sky-400 hover:to-indigo-500 transition-all duration-300 transform hover:scale-[1.02] shadow-lg shadow-sky-500/25"
            >
              Próximo: Ver Fotos →
            </button>
          </div>
        )}

        {/* ETAPA: FOTOS */}
        {etapa === 'fotos' && (
          <div>
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-white mb-2">Galeria de Imagens</h2>
              <p className="text-slate-400">Observe os componentes de hardware do módulo {modulo.id}.</p>
            </div>

            {modulo.fotos.length > 0 ? (
              <div className="mb-6">
                <div className="relative rounded-2xl overflow-hidden bg-slate-900 border border-slate-700 aspect-video mb-4">
                  <Image
                    src={modulo.fotos[fotoAtual]}
                    alt={`Foto ${fotoAtual + 1} do módulo ${modulo.titulo}`}
                    fill
                    className="object-cover"
                    onError={(e) => {
                      // Fallback para placeholder se imagem não existir
                      const target = e.target as HTMLImageElement
                      target.src = `https://placehold.co/800x450/1e293b/64748b?text=${encodeURIComponent(modulo.titulo)}`
                    }}
                  />
                  {modulo.fotos.length > 1 && (
                    <>
                      <button
                        onClick={() => setFotoAtual((prev) => Math.max(0, prev - 1))}
                        disabled={fotoAtual === 0}
                        className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 glass rounded-full flex items-center justify-center text-white disabled:opacity-30 hover:bg-white/20 transition-colors"
                      >
                        ‹
                      </button>
                      <button
                        onClick={() => setFotoAtual((prev) => Math.min(modulo.fotos.length - 1, prev + 1))}
                        disabled={fotoAtual === modulo.fotos.length - 1}
                        className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 glass rounded-full flex items-center justify-center text-white disabled:opacity-30 hover:bg-white/20 transition-colors"
                      >
                        ›
                      </button>
                    </>
                  )}
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                    {modulo.fotos.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setFotoAtual(i)}
                        className={`w-2 h-2 rounded-full transition-colors ${i === fotoAtual ? 'bg-white' : 'bg-white/30'}`}
                      />
                    ))}
                  </div>
                </div>
                <p className="text-center text-slate-500 text-sm">
                  Foto {fotoAtual + 1} de {modulo.fotos.length}
                </p>
              </div>
            ) : (
              <div className="rounded-2xl bg-slate-900 border border-slate-700 aspect-video flex items-center justify-center mb-6">
                <div className="text-center text-slate-500">
                  <div className="text-5xl mb-3">📸</div>
                  <p>Imagens do hardware em breve</p>
                </div>
              </div>
            )}

            <div className="flex gap-3">
              <button
                onClick={() => setEtapa('video')}
                className="px-6 py-3 border border-slate-700 text-slate-300 rounded-xl hover:border-slate-600 hover:text-white transition-colors"
              >
                ← Voltar ao Vídeo
              </button>
              <button
                id="btn-avancar-quiz"
                onClick={() => setEtapa('quiz')}
                className="flex-1 sm:flex-none px-8 py-3 bg-gradient-to-r from-sky-500 to-indigo-600 text-white font-semibold rounded-xl hover:from-sky-400 hover:to-indigo-500 transition-all duration-300 shadow-lg shadow-sky-500/25"
              >
                Próximo: Quiz →
              </button>
            </div>
          </div>
        )}

        {/* ETAPA: QUIZ */}
        {etapa === 'quiz' && (
          <div>
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-white mb-2">Quiz do Módulo</h2>
              <p className="text-slate-400">
                Responda as {modulo.quiz.length} perguntas abaixo. Você precisa acertar pelo menos 60% para
                concluir este módulo.
              </p>
            </div>

            <div className="space-y-6 mb-8">
              {modulo.quiz.map((questao, qIndex) => (
                <div
                  key={qIndex}
                  id={`questao-${qIndex + 1}`}
                  className="glass rounded-2xl p-6"
                >
                  <h3 className="text-white font-semibold mb-4 leading-relaxed">
                    <span className="text-sky-400 font-bold mr-2">{qIndex + 1}.</span>
                    {questao.pergunta}
                  </h3>
                  <div className="space-y-3">
                    {questao.alternativas.map((alt, aIndex) => (
                      <button
                        key={aIndex}
                        id={`questao-${qIndex + 1}-opcao-${aIndex + 1}`}
                        onClick={() => setRespostas((prev) => ({ ...prev, [qIndex]: aIndex }))}
                        className={`w-full text-left px-4 py-3 rounded-xl border transition-all duration-200 ${
                          respostas[qIndex] === aIndex
                            ? 'border-sky-500 bg-sky-500/20 text-white'
                            : 'border-slate-700 bg-slate-800/50 text-slate-300 hover:border-slate-600 hover:text-white'
                        }`}
                      >
                        <span className="font-medium text-sky-400 mr-3">
                          {String.fromCharCode(65 + aIndex)}.
                        </span>
                        {alt}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between gap-4">
              <button
                onClick={() => setEtapa('fotos')}
                className="px-6 py-3 border border-slate-700 text-slate-300 rounded-xl hover:border-slate-600 hover:text-white transition-colors"
              >
                ← Voltar às Fotos
              </button>
              <div className="flex items-center gap-4">
                <span className="text-slate-500 text-sm">
                  {Object.keys(respostas).length}/{modulo.quiz.length} respondidas
                </span>
                <button
                  id="btn-enviar-quiz"
                  onClick={handleEnviarQuiz}
                  disabled={!todasRespondidas || enviando}
                  className="px-8 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold rounded-xl hover:from-green-400 hover:to-emerald-500 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-green-500/25"
                >
                  {enviando ? 'Enviando...' : 'Enviar Respostas ✓'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ETAPA: RESULTADO */}
        {etapa === 'resultado' && resultado && (
          <div className="text-center">
            <div
              className={`inline-flex items-center justify-center w-24 h-24 rounded-full text-5xl mb-6 ${
                resultado.passou ? 'bg-green-500/20 border-2 border-green-500' : 'bg-red-500/20 border-2 border-red-500'
              }`}
            >
              {resultado.passou ? '🎉' : '😔'}
            </div>

            <h2 className="text-3xl font-bold text-white mb-2">
              {resultado.passou ? 'Parabéns!' : 'Quase lá!'}
            </h2>
            <p className="text-slate-400 mb-6">
              {resultado.passou
                ? `Você acertou ${resultado.acertos} de ${resultado.total} questões e concluiu este módulo!`
                : `Você acertou ${resultado.acertos} de ${resultado.total} questões. Tente novamente!`}
            </p>

            <div
              className={`inline-block glass rounded-2xl px-8 py-6 mb-8 ${
                resultado.passou ? 'border border-green-500/30' : 'border border-red-500/30'
              }`}
            >
              <div
                className={`text-5xl font-bold mb-1 ${
                  resultado.passou ? 'text-green-400' : 'text-red-400'
                }`}
              >
                {resultado.acertos}/{resultado.total}
              </div>
              <div className="text-slate-400 text-sm">
                {Math.round((resultado.acertos / resultado.total) * 100)}% de acertos
              </div>
              {!resultado.passou && (
                <p className="text-slate-500 text-xs mt-2">Mínimo necessário: 60%</p>
              )}
            </div>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              {!resultado.passou && (
                <button
                  id="btn-tentar-novamente"
                  onClick={() => {
                    setRespostas({})
                    setResultado(null)
                    setEtapa('quiz')
                  }}
                  className="px-6 py-3 border border-slate-600 text-white rounded-xl hover:border-sky-500 transition-colors"
                >
                  🔄 Tentar Novamente
                </button>
              )}
              <Link
                href="/modulos"
                id="btn-voltar-lista"
                className="px-8 py-3 bg-gradient-to-r from-sky-500 to-indigo-600 text-white font-semibold rounded-xl hover:from-sky-400 hover:to-indigo-500 transition-all inline-block"
              >
                {resultado.passou ? '→ Próximo Módulo' : '← Voltar aos Módulos'}
              </Link>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
