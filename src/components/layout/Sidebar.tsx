'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useSession, signOut } from 'next-auth/react'
import Image from 'next/image'
import {
  LayoutDashboard,
  Users,
  FileText,
  Briefcase,
  History,
  Settings,
  Plus,
  ChevronRight,
  LogOut,
} from 'lucide-react'
import { cn } from '@/lib/utils'

const navigation = [
  {
    label: 'Principal',
    items: [
      { name: 'Dashboard', href: '/', icon: LayoutDashboard },
      { name: 'Propostas', href: '/propostas', icon: FileText },
      { name: 'Clientes', href: '/clientes', icon: Users },
      { name: 'Serviços', href: '/servicos', icon: Briefcase },
    ],
  },
  {
    label: 'Gestão',
    items: [
      { name: 'Histórico', href: '/historico', icon: History },
      { name: 'Configurações', href: '/configuracoes', icon: Settings },
    ],
  },
]

export function Sidebar() {
  const pathname = usePathname()
  const { data: session } = useSession()

  const userInitials = session?.user?.name
    ? session.user.name.split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase()
    : 'JTC'

  return (
    <aside
      className="w-64 flex-shrink-0 flex flex-col h-full"
      style={{
        background: 'linear-gradient(180deg, #0F2D6B 0%, #1a3a7a 60%, #0F2D6B 100%)',
        boxShadow: '4px 0 24px rgba(15, 45, 107, 0.25)',
      }}
    >
      {/* Logo Oficial */}
      <div className="px-6 py-6 border-b border-white/10 flex justify-center">
        <div className="relative bg-white rounded-2xl w-full shadow-lg overflow-hidden flex items-center justify-center h-24 transition-transform hover:scale-[1.02]">
          <Image 
            src="/logo.png" 
            alt="JTC Engenharia" 
            fill
            className="object-contain scale-[2.2]" 
            priority
          />
        </div>
      </div>

      {/* Nova Proposta CTA */}
      <div className="px-4 pt-5 pb-2">
        <Link
          href="/propostas/nova"
          className="flex items-center gap-2.5 w-full px-4 py-3 rounded-xl text-sm font-semibold text-white transition-all duration-200 group"
          style={{ background: 'linear-gradient(135deg, #F97316, #EA6C0A)' }}
          id="sidebar-nova-proposta"
        >
          <Plus className="w-4 h-4 group-hover:rotate-90 transition-transform duration-200" />
          Nova Proposta
          <ChevronRight className="w-4 h-4 ml-auto opacity-70" />
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-2 overflow-y-auto">
        {navigation.map((group) => (
          <div key={group.label} className="mb-6">
            <p className="text-white/30 text-[10px] font-semibold uppercase tracking-widest px-3 mb-2">
              {group.label}
            </p>
            <ul className="space-y-1">
              {group.items.map((item) => {
                const isActive =
                  item.href === '/'
                    ? pathname === '/'
                    : pathname.startsWith(item.href)
                return (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className={cn(
                        'sidebar-item',
                        isActive ? 'sidebar-item-active' : 'sidebar-item-inactive'
                      )}
                      id={`sidebar-${item.name.toLowerCase()}`}
                    >
                      <item.icon
                        className={cn(
                          'flex-shrink-0',
                          isActive ? 'text-white' : 'text-white/60'
                        )}
                        style={{ width: 18, height: 18 }}
                      />
                      <span>{item.name}</span>
                      {isActive && (
                        <span className="ml-auto w-1.5 h-1.5 rounded-full bg-orange-400" />
                      )}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </nav>

      {/* User Footer */}
      <div className="px-4 py-4 border-t border-white/10">
        <div className="flex items-center gap-3 px-3 mb-3">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-jtc-orange to-orange-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
            {userInitials}
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-white text-xs font-semibold truncate">
              {session?.user?.name || 'JTC Engenharia'}
            </p>
            <p className="text-white/40 text-[10px] truncate">
              {session?.user?.email || 'sistema interno'}
            </p>
          </div>
        </div>
        <button
          onClick={() => signOut({ callbackUrl: '/login' })}
          className="flex items-center gap-2 w-full px-3 py-2 rounded-lg text-white/50 hover:text-white hover:bg-white/10 transition-all text-xs"
          id="btn-sair"
        >
          <LogOut className="w-3.5 h-3.5" />
          Sair do sistema
        </button>
      </div>
    </aside>
  )
}
