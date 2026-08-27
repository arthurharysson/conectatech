'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

type Usuario = {
  id: number
  nome: string
  email: string
}

type Certificado = {
  id: number
  notaFinal: number
  emitidoEm: string
  usuario: Usuario
}

export default function CertificadoPage() {
  const router = useRouter()
  const [usuario, setUsuario] = useState<Usuario | null>(null)
  const [certificado, setCertificado] = useState<Certificado | null>(null)
  const [loading, setLoading] = useState(true)
  const [naoEncontrado, setNaoEncontrado] = useState(false)

  useEffect(() => {
    const dados = localStorage.getItem('conectatech_usuario')
    if (!dados) {
      router.push('/')
      return
    }
    const user: Usuario = JSON.parse(dados)
    setUsuario(user)

    try {
      const certData =
        localStorage.getItem(`conectatech_certificado_${user.id}`) ||
        localStorage.getItem('conectatech_certificado')

      if (certData) {
        const parsed = JSON.parse(certData)
        setCertificado(parsed)
      } else {
        setNaoEncontrado(true)
      }
    } catch {
      setNaoEncontrado(true)
    } finally {
      setLoading(false)
    }
  }, [router])

  function handleImprimir() {
    window.print()
  }

  function formatarData(dataISO: string): string {
    const data = new Date(dataISO)
    return data.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    })
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-sky-500 border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Header — oculto na impressão */}
      <header className="sticky top-0 z-50 glass border-b border-slate-800 no-print">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/modulos" className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors text-sm">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Módulos
          </Link>
          <h1 className="text-white font-semibold">Certificado Digital</h1>
          <div />
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        {naoEncontrado ? (
          /* Sem certificado */
          <div className="text-center max-w-md mx-auto py-16 no-print">
            <div className="text-7xl mb-6">🔒</div>
            <h2 className="text-2xl font-bold text-white mb-3">Certificado não disponível</h2>
            <p className="text-slate-400 mb-6 leading-relaxed">
              Você ainda não completou a Prova Final ou não atingiu a nota mínima de 60 pontos.
            </p>
            <div className="space-y-3">
              <Link
                href="/prova-final"
                className="block w-full py-3 px-6 bg-gradient-to-r from-yellow-500 to-orange-500 text-white font-semibold rounded-xl hover:from-yellow-400 hover:to-orange-400 transition-all text-center"
              >
                ✍️ Fazer a Prova Final
              </Link>
              <Link
                href="/modulos"
                className="block w-full py-3 px-6 border border-slate-700 text-slate-300 rounded-xl hover:border-slate-600 hover:text-white transition-colors text-center"
              >
                ← Voltar aos Módulos
              </Link>
            </div>
          </div>
        ) : (
          <>
            {/* Botões de ação — ocultos na impressão */}
            <div className="flex gap-3 mb-6 no-print">
              <button
                id="btn-imprimir-certificado"
                onClick={handleImprimir}
                className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-sky-500 to-indigo-600 text-white font-semibold rounded-xl hover:from-sky-400 hover:to-indigo-500 transition-all shadow-lg shadow-sky-500/25"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"
                  />
                </svg>
                Imprimir / Salvar PDF
              </button>
            </div>

            {/* CERTIFICADO — aparece na impressão */}
            <div
              id="certificado"
              className="certificado-container bg-white rounded-2xl overflow-hidden shadow-2xl"
              style={{ fontFamily: 'Georgia, serif' }}
            >
              {/* Borda decorativa */}
              <div className="h-3 bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-800" />

              <div className="p-12 text-center" style={{ color: '#1e293b' }}>
                {/* Logo / Instituição */}
                <div className="mb-8">
                  <div className="flex items-center justify-center gap-3 mb-4">
                    <div
                      style={{
                        width: 48,
                        height: 48,
                        borderRadius: 12,
                        background: 'linear-gradient(135deg, #0ea5e9, #6366f1)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <svg width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth={2}>
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18"
                        />
                      </svg>
                    </div>
                    <div>
                      <span style={{ fontSize: 28, fontWeight: 700, color: '#0ea5e9', fontFamily: 'Georgia, serif' }}>
                        Conecta
                      </span>
                      <span style={{ fontSize: 28, fontWeight: 700, color: '#6366f1', fontFamily: 'Georgia, serif' }}>
                        Tech
                      </span>
                    </div>
                  </div>
                  <p style={{ color: '#64748b', fontSize: 14, letterSpacing: 2 }}>
                    PLATAFORMA DE CAPACITAÇÃO EM HARDWARE
                  </p>
                </div>

                {/* Título */}
                <div className="mb-8">
                  <div
                    style={{
                      display: 'inline-block',
                      border: '1px solid #e2e8f0',
                      borderRadius: 8,
                      padding: '4px 24px',
                      marginBottom: 16,
                    }}
                  >
                    <p style={{ color: '#94a3b8', fontSize: 12, letterSpacing: 3, textTransform: 'uppercase' }}>
                      Certificado de Conclusão
                    </p>
                  </div>
                  <h2
                    style={{
                      fontSize: 42,
                      fontWeight: 700,
                      color: '#1e293b',
                      lineHeight: 1.1,
                      fontFamily: 'Georgia, serif',
                    }}
                  >
                    CERTIFICAMOS
                  </h2>
                  <p style={{ color: '#64748b', fontSize: 16, marginTop: 8 }}>que o(a) participante</p>
                </div>

                {/* Nome do aluno */}
                <div
                  style={{
                    borderBottom: '2px solid #0ea5e9',
                    display: 'inline-block',
                    paddingBottom: 8,
                    marginBottom: 24,
                  }}
                >
                  <h3
                    style={{
                      fontSize: 36,
                      fontWeight: 700,
                      color: '#0f172a',
                      fontFamily: 'Georgia, serif',
                    }}
                  >
                    {certificado?.usuario.nome || usuario?.nome}
                  </h3>
                </div>

                {/* Texto do certificado */}
                <p
                  style={{
                    color: '#475569',
                    fontSize: 16,
                    lineHeight: 1.8,
                    maxWidth: 600,
                    margin: '0 auto 32px',
                  }}
                >
                  concluiu com êxito o curso de{' '}
                  <strong style={{ color: '#1e293b' }}>Hardware e Componentes de Computadores</strong>,
                  oferecido pela plataforma ConectaTech como parte da Atividade Extensionista II do
                  CST em Análise e Desenvolvimento de Sistemas — UNINTER 2026,
                  com carga horária de <strong style={{ color: '#1e293b' }}>8 (oito) horas</strong>.
                </p>

                {/* Nota e data */}
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'center',
                    gap: 48,
                    marginBottom: 40,
                  }}
                >
                  <div
                    style={{
                      background: 'linear-gradient(135deg, #f0fdf4, #dcfce7)',
                      border: '1px solid #86efac',
                      borderRadius: 12,
                      padding: '16px 32px',
                      textAlign: 'center',
                    }}
                  >
                    <div style={{ fontSize: 32, fontWeight: 700, color: '#16a34a' }}>
                      {certificado ? Math.round(certificado.notaFinal) : '--'}
                    </div>
                    <div style={{ fontSize: 12, color: '#64748b', marginTop: 4 }}>
                      PONTOS (de 100)
                    </div>
                  </div>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: 14, color: '#64748b', marginBottom: 4 }}>Emitido em</div>
                    <div style={{ fontSize: 16, fontWeight: 600, color: '#1e293b' }}>
                      {certificado ? formatarData(certificado.emitidoEm) : '—'}
                    </div>
                  </div>
                </div>

                {/* Assinaturas */}
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'center',
                    gap: 64,
                    marginBottom: 32,
                  }}
                >
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ borderTop: '1px solid #94a3b8', width: 180, marginBottom: 8 }} />
                    <div style={{ fontSize: 13, fontWeight: 600, color: '#1e293b' }}>
                      Arthur Harysson Matos Silva
                    </div>
                    <div style={{ fontSize: 11, color: '#64748b' }}>Desenvolvedor — RU: 5226465</div>
                    <div style={{ fontSize: 11, color: '#64748b' }}>CST em ADS — UNINTER</div>
                  </div>
                </div>

                {/* Código de verificação */}
                <div
                  style={{
                    background: '#f8fafc',
                    borderRadius: 8,
                    padding: '8px 16px',
                    display: 'inline-block',
                    border: '1px solid #e2e8f0',
                  }}
                >
                  <p style={{ fontSize: 11, color: '#94a3b8' }}>
                    Código de verificação: CT-{certificado?.id?.toString().padStart(6, '0') || '------'} |
                    Juazeiro do Norte, CE — 2026
                  </p>
                </div>
              </div>

              {/* Borda inferior */}
              <div className="h-3 bg-gradient-to-r from-blue-800 via-indigo-600 to-blue-600" />
            </div>
          </>
        )}
      </main>
    </div>
  )
}
