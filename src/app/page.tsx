'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'

export default function Home() {
  const router = useRouter()
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [erro, setErro] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setErro('')

    const nomeFormatado = nome.trim()
    const emailFormatado = email.toLowerCase().trim()

    if (!nomeFormatado || !emailFormatado) {
      setErro('Por favor, preencha o nome e o e-mail.')
      setLoading(false)
      return
    }

    if (nomeFormatado.length < 3) {
      setErro('Nome deve ter pelo menos 3 caracteres.')
      setLoading(false)
      return
    }

    const usuario = {
      id: Math.floor(100000 + Math.random() * 900000),
      nome: nomeFormatado,
      email: emailFormatado,
    }

    // Salvar usuário no localStorage
    localStorage.setItem('conectatech_usuario', JSON.stringify(usuario))
    router.push('/modulos')
  }

  return (
    <main className="min-h-screen bg-slate-950 relative overflow-hidden">
      {/* Background decorativo */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 -left-40 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 right-1/3 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              'linear-gradient(rgba(14,165,233,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(14,165,233,0.3) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      <div className="relative z-10 flex flex-col lg:flex-row min-h-screen">
        {/* Left: Hero Section */}
        <div className="flex-1 flex flex-col justify-center px-8 lg:px-16 py-12 lg:py-0">
          {/* Logo */}
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-400 to-indigo-600 flex items-center justify-center pulse-glow">
              <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18"
                />
              </svg>
            </div>
            <span className="text-white font-bold text-xl tracking-wide">
              Conecta<span className="gradient-text">Tech</span>
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-white leading-tight mb-6">
            Aprenda{' '}
            <span className="gradient-text">Hardware</span>
            <br />
            do Zero ao
            <br />
            <span className="text-sky-400">Certificado</span>
          </h1>

          <p className="text-slate-400 text-lg lg:text-xl leading-relaxed mb-8 max-w-lg">
            Plataforma educativa com 6 módulos completos sobre componentes de computadores. Assista vídeos,
            responda quizzes e conquiste seu certificado digital.
          </p>

          {/* Stats */}
          <div className="flex flex-wrap gap-6 mb-10">
            {[
              { valor: '6', label: 'Módulos' },
              { valor: '8h', label: 'Conteúdo' },
              { valor: '100%', label: 'Gratuito' },
              { valor: '✓', label: 'Certificado' },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col">
                <span className="text-2xl font-bold text-sky-400">{stat.valor}</span>
                <span className="text-sm text-slate-500">{stat.label}</span>
              </div>
            ))}
          </div>

          {/* Image */}
          <div className="relative hidden lg:block w-full max-w-lg float">
            <div className="rounded-2xl overflow-hidden border border-slate-700/50 shadow-2xl shadow-sky-500/10">
              <Image
                src="/hero.png"
                alt="Componentes de hardware"
                width={600}
                height={300}
                className="w-full object-cover"
                priority
              />
            </div>
            <div className="absolute -bottom-4 -right-4 glass rounded-xl px-4 py-3">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                <span className="text-white text-sm font-medium">Plataforma Online</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Form */}
        <div className="lg:w-[480px] flex items-center justify-center px-6 lg:px-16 py-12 bg-slate-900/50">
          <div className="w-full max-w-md">
            <div className="glass rounded-2xl p-8">
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-white mb-2">Começar Agora</h2>
                <p className="text-slate-400 text-sm">
                  Informe seus dados para acessar os módulos. Nenhuma senha necessária.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5" id="form-cadastro">
                <div>
                  <label htmlFor="input-nome" className="block text-sm font-medium text-slate-300 mb-2">
                    Seu nome completo
                  </label>
                  <input
                    id="input-nome"
                    type="text"
                    value={nome}
                    onChange={(e) => setNome(e.target.value)}
                    required
                    minLength={3}
                    placeholder="Ex: João da Silva"
                    className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500 transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="input-email" className="block text-sm font-medium text-slate-300 mb-2">
                    Seu e-mail
                  </label>
                  <input
                    id="input-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    placeholder="Ex: joao@email.com"
                    className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500 transition-colors"
                  />
                </div>

                {erro && (
                  <div className="bg-red-500/10 border border-red-500/30 rounded-xl px-4 py-3">
                    <p className="text-red-400 text-sm">{erro}</p>
                  </div>
                )}

                <button
                  id="btn-entrar"
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 px-6 bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 text-white font-semibold rounded-xl transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none shadow-lg shadow-sky-500/25"
                >
                  {loading ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                        />
                      </svg>
                      Entrando...
                    </span>
                  ) : (
                    'Acessar os Módulos →'
                  )}
                </button>
              </form>

              <div className="mt-6 pt-6 border-t border-slate-700/50">
                <p className="text-slate-500 text-xs text-center">
                  🎓 Projeto Extensionista — UNINTER 2026
                  <br />
                  CST em Análise e Desenvolvimento de Sistemas
                </p>
              </div>
            </div>

            {/* Features */}
            <div className="mt-6 space-y-3">
              {[
                { icon: '🎬', text: 'Vídeos explicativos do YouTube' },
                { icon: '📝', text: 'Quizzes interativos por módulo' },
                { icon: '🏆', text: 'Certificado digital ao concluir' },
              ].map((feature) => (
                <div key={feature.text} className="flex items-center gap-3 text-slate-400 text-sm">
                  <span className="text-lg">{feature.icon}</span>
                  <span>{feature.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
