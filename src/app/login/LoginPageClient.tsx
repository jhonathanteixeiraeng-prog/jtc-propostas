'use client'

import { useState } from 'react'
import { signIn } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import { Mail, Lock, AlertCircle } from 'lucide-react'

export function LoginPageClient() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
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

  // Geometric background pattern mimicking the image
  const bgSvg = `data:image/svg+xml,%3Csvg width='100%25' height='100%25' xmlns='http://www.w3.org/2000/svg'%3E%3Cdefs%3E%3Cpattern id='pattern' width='200' height='200' patternUnits='userSpaceOnUse'%3E%3Cpath d='M-50 150 L50 50 L150 150 L250 50 M-50 50 L50 150 L150 50 L250 150 M50 -50 L50 250 M150 -50 L150 250 M-50 100 L250 100' fill='none' stroke='%23e2e8f0' stroke-width='0.5' /%3E%3C/pattern%3E%3C/defs%3E%3Crect width='100%25' height='100%25' fill='%23f8fafc' /%3E%3Crect width='100%25' height='100%25' fill='url(%23pattern)' /%3E%3C/svg%3E`

  return (
    <div 
      className="min-h-screen flex items-center justify-center p-4 relative font-sans"
      style={{
        backgroundImage: `url("${bgSvg}")`,
        backgroundSize: 'cover'
      }}
    >
      <div 
        className="w-full max-w-[380px] bg-white rounded-md relative z-10 flex flex-col overflow-hidden"
        style={{
          boxShadow: '0 20px 40px -10px rgba(0,0,0,0.1), 0 0 10px rgba(0,0,0,0.02)'
        }}
      >
        <div className="p-8 pb-6 flex flex-col items-center">
          {/* Logo */}
          <div className="mb-6 w-full flex justify-center">
            <Image 
              src="/logo.png" 
              alt="JTC Engenharia" 
              width={220} 
              height={70} 
              className="object-contain h-[70px] w-auto" 
              priority 
            />
          </div>

          <h2 className="text-xl sm:text-2xl font-normal text-gray-800 mb-6 font-serif">
            Welcome Back
          </h2>

          <form onSubmit={handleSubmit} className="w-full space-y-4">
            {/* Email */}
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                <Mail className="w-4 h-4" />
              </span>
              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                className="w-full h-11 pl-10 pr-4 rounded bg-white text-gray-700 text-sm border border-gray-300 placeholder:text-gray-400 focus:outline-none focus:border-[#EA6C0A] focus:ring-1 focus:ring-[#EA6C0A] transition-all font-light"
              />
            </div>

            {/* Password */}
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                <Lock className="w-4 h-4" />
              </span>
              <input
                type="password"
                placeholder="Password"
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
                autoComplete="current-password"
                className="w-full h-11 pl-10 pr-4 rounded bg-white text-gray-700 text-sm border border-gray-300 placeholder:text-gray-400 focus:outline-none focus:border-[#EA6C0A] focus:ring-1 focus:ring-[#EA6C0A] transition-all font-light"
              />
            </div>

            {/* Error message */}
            {error && (
              <div className="flex items-center gap-2 p-3 rounded bg-red-50 border border-red-100 animate-fade-in">
                <AlertCircle className="w-4 h-4 text-red-500 flex-shrink-0" />
                <p className="text-xs text-red-600">{error}</p>
              </div>
            )}

            <div className="flex justify-center w-full py-1">
              <button 
                type="button" 
                className="text-sm font-medium transition-colors"
                style={{ color: '#c25a07' }}
              >
                Forgot Password?
              </button>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full h-11 rounded font-medium text-sm text-white transition-colors flex items-center justify-center gap-2 disabled:opacity-70"
              style={{ backgroundColor: '#EA6C0A' }}
            >
              {loading ? (
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                'LOGIN'
              )}
            </button>
          </form>

          {/* Development Help - optional demo credentials */}
          <div className="mt-8 pt-4 w-full text-center border-t border-gray-50">
             <p className="text-[10px] text-gray-400">
               Demo: <button onClick={() => { setEmail('admin@jtcengenharia.com.br'); setSenha('jtc2024'); }} className="underline hover:text-gray-600">admin@jtcengenharia.com.br / jtc2024</button>
             </p>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-[#f8fafc] border-t border-gray-200 py-3 flex justify-center items-center gap-3 text-xs text-gray-600 font-medium">
          <button type="button" className="hover:text-gray-800 transition-colors">Terms of Service</button>
          <span className="text-gray-300">|</span>
          <button type="button" className="hover:text-gray-800 transition-colors">Support</button>
        </div>
      </div>
    </div>
  )
}

