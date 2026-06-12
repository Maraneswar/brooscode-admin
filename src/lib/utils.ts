import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatCurrency(amount: number): string {
  if (amount >= 10000000) return `₹${(amount / 10000000).toFixed(1)} Cr`
  if (amount >= 100000) return `₹${(amount / 100000).toFixed(1)} L`
  if (amount >= 1000) return `₹${(amount / 1000).toFixed(1)} K`
  return `₹${amount}`
}

export function formatDate(date: string): string {
  return new Date(date).toLocaleDateString('en-IN', {
    day: '2-digit', month: 'short', year: 'numeric',
  })
}

export function formatDateTime(date: string): string {
  return new Date(date).toLocaleString('en-IN', {
    day: '2-digit', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  })
}

export function getStatusColor(status: string): string {
  const colors: Record<string, string> = {
    active: 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/20',
    approved: 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/20',
    published: 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/20',
    verified: 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/20',
    completed: 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/20',
    resolved: 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/20',
    pending: 'bg-amber-500/15 text-amber-400 border border-amber-500/20',
    investigating: 'bg-amber-500/15 text-amber-400 border border-amber-500/20',
    scheduled: 'bg-amber-500/15 text-amber-400 border border-amber-500/20',
    revision: 'bg-blue-500/15 text-blue-400 border border-blue-500/20',
    rescheduled: 'bg-blue-500/15 text-blue-400 border border-blue-500/20',
    draft: 'bg-slate-500/15 text-slate-400 border border-slate-500/20',
    rejected: 'bg-red-500/15 text-red-400 border border-red-500/20',
    suspended: 'bg-red-500/15 text-red-400 border border-red-500/20',
    blocked: 'bg-red-500/15 text-red-400 border border-red-500/20',
    cancelled: 'bg-red-500/15 text-red-400 border border-red-500/20',
    deactivated: 'bg-slate-500/15 text-slate-400 border border-slate-500/20',
    open: 'bg-orange-500/15 text-orange-400 border border-orange-500/20',
    dismissed: 'bg-slate-500/15 text-slate-400 border border-slate-500/20',
    sent: 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/20',
    failed: 'bg-red-500/15 text-red-400 border border-red-500/20',
    expired: 'bg-slate-500/15 text-slate-400 border border-slate-500/20',
  }
  return colors[status] || 'bg-slate-500/15 text-slate-400 border border-slate-500/20'
}

export function getInitials(name: string): string {
  return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
}
