import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value)
}

export function formatDate(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(d)
}

export function formatDateLong(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date
  return new Intl.DateTimeFormat('pt-BR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(d)
}

export function statusLabel(status: string): string {
  const labels: Record<string, string> = {
    RASCUNHO: 'Rascunho',
    ENVIADA: 'Enviada',
    APROVADA: 'Aprovada',
    RECUSADA: 'Recusada',
    VENCIDA: 'Vencida',
  }
  return labels[status] || status
}

export function statusClass(status: string): string {
  const classes: Record<string, string> = {
    RASCUNHO: 'badge-rascunho',
    ENVIADA: 'badge-enviada',
    APROVADA: 'badge-aprovada',
    RECUSADA: 'badge-recusada',
    VENCIDA: 'badge-vencida',
  }
  return classes[status] || ''
}

export function generateProposalNumber(): string {
  const year = new Date().getFullYear()
  const num = Math.floor(Math.random() * 900) + 100
  return `JTC-${year}-${String(num).padStart(3, '0')}`
}
