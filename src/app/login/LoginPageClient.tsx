'use client'

import { useState } from 'react'
import { signIn } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import { Mail, Lock, Eye, EyeOff, AlertCircle, Zap } from 'lucide-react'

export function LoginPageClient() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email || !senha) {
      setError('Preencha o e-mail e a senha.')
      return
    }
    setLoading(true)
    setError('')

    try {
      const result = await signIn('credentials', {
        email,
        senha,
        redirect: false,
      })

      if (result?.error) {
        setError('E-mail ou senha incorretos. Tente novamente.')
      } else {
        router.push('/')
        router.refresh()
      }
    } catch {
      setError('Erro ao conectar. Tente novamente.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex" style={{ background: '#F8FAFC' }}>
      {/* Left panel — branding */}
      <div
        className="hidden lg:flex lg:w-[46%] flex-col justify-between p-14 relative overflow-hidden"
        style={{ background: 'linear-gradient(145deg, #0A1F4E 0%, #0F2D6B 40%, #1E4BAE 100%)' }}
      >
        {/* Decorative circles */}
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-[0.06]"
          style={{ background: 'white', transform: 'translate(40%, -40%)' }} />
        <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full opacity-[0.06]"
          style={{ background: 'white', transform: 'translate(-30%, 30%)' }} />
        <div className="absolute top-1/2 right-0 w-48 h-48 rounded-full opacity-[0.04]"
          style={{ background: '#F97316', transform: 'translate(60%, -50%)' }} />

        {/* Logo */}
        <div className="relative mb-10">
          <div className="relative bg-white rounded-3xl shadow-2xl overflow-hidden flex items-center justify-center" style={{ width: '360px', height: '140px' }}>
            <Image 
              src="/logo.png" 
              alt="JTC Engenharia" 
              fill
              className="object-contain scale-[2.2]" 
              priority 
            />
          </div>
        </div>

        {/* Center content */}
        <div className="relative">
          <div className="w-12 h-1 rounded-full mb-6" style={{ background: '#F97316' }} />
          <h2 className="text-white font-bold leading-tight mb-4"
            style={{ fontSize: 36, fontFamily: 'Playfair Display, serif' }}>
            Gerador de Propostas Comerciais
          </h2>
          <p className="text-white/60 text-base leading-relaxed max-w-xs">
            Crie propostas técnico-comerciais elegantes, padronizadas e prontas para envio ao cliente em minutos.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mt-10">
            {[
              { label: 'Propostas', value: '500+' },
              { label: 'Clientes', value: '150+' },
              { label: 'Aprovação', value: '94%' },
            ].map((stat) => (
              <div key={stat.label} className="p-4 rounded-2xl" style={{ background: 'rgba(255,255,255,0.06)' }}>
                <p className="text-white font-bold text-2xl">{stat.value}</p>
                <p className="text-white/40 text-xs mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom */}
        <div className="relative">
          <div className="flex items-center gap-2 text-white/30 text-xs">
            <Zap className="w-3 h-3" />
            <span>Sistema interno JTC Engenharia — Acesso restrito</span>
          </div>
        </div>
      </div>

      {/* Right panel — login form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center mb-10 justify-center bg-white p-4 rounded-2xl shadow-sm border border-slate-100 overflow-hidden h-20">
            <Image src="/logo.png" alt="JTC Engenharia" width={240} height={80} className="object-contain w-auto h-full scale-[2.2]" priority />
          </div>

          <h1 className="text-3xl font-bold text-jtc-navy mb-2">Bem-vindo de volta</h1>
          <p className="text-slate-500 mb-8">Acesse o sistema com suas credenciais</p>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2" htmlFor="login-email">
                E-mail
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  id="login-email"
                  type="email"
                  placeholder="seu@email.com.br"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                  className="w-full h-12 pl-11 pr-4 rounded-xl border-2 border-slate-200 bg-white text-slate-800 text-sm placeholder:text-slate-300 focus:outline-none focus:border-jtc-blue transition-all"
                />
              </div>
            </div>

            {/* Senha */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2" htmlFor="login-senha">
                Senha
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  id="login-senha"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={senha}
                  onChange={(e) => setSenha(e.target.value)}
                  autoComplete="current-password"
                  className="w-full h-12 pl-11 pr-12 rounded-xl border-2 border-slate-200 bg-white text-slate-800 text-sm placeholder:text-slate-300 focus:outline-none focus:border-jtc-blue transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                  id="toggle-senha"
                  tabIndex={-1}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Error message */}
            {error && (
              <div className="flex items-center gap-3 p-4 rounded-xl bg-red-50 border border-red-200 animate-fade-in">
                <AlertCircle className="w-4 h-4 text-red-500 flex-shrink-0" />
                <p className="text-sm text-red-600">{error}</p>
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              id="btn-entrar"
              className="w-full h-12 rounded-xl font-semibold text-sm text-white transition-all flex items-center justify-center gap-2 disabled:opacity-60"
              style={{ background: loading ? '#94a3b8' : 'linear-gradient(135deg, #F97316, #EA6C0A)' }}
            >
              {loading ? (
                <>
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Entrando...
                </>
              ) : (
                'Entrar no Sistema'
              )}
            </button>
          </form>

          {/* Demo credentials */}
          <div className="mt-8 p-4 rounded-xl border border-dashed border-slate-200 bg-slate-50">
            <p className="text-xs font-semibold text-slate-500 mb-2 uppercase tracking-wide">Acesso de demonstração</p>
            <div className="space-y-1">
              <p className="text-xs text-slate-600">
                <span className="font-medium">E-mail:</span>{' '}
                <button
                  type="button"
                  onClick={() => setEmail('admin@jtcengenharia.com.br')}
                  className="text-jtc-blue hover:underline font-mono"
                  id="btn-demo-email"
                >
                  admin@jtcengenharia.com.br
                </button>
              </p>
              <p className="text-xs text-slate-600">
                <span className="font-medium">Senha:</span>{' '}
                <button
                  type="button"
                  onClick={() => setSenha('jtc2024')}
                  className="text-jtc-blue hover:underline font-mono"
                  id="btn-demo-senha"
                >
                  jtc2024
                </button>
              </p>
            </div>
          </div>

          <p className="text-center text-xs text-slate-400 mt-6">
            Sistema interno · JTC Engenharia © {new Date().getFullYear()}
          </p>
        </div>
      </div>
    </div>
  )
}
