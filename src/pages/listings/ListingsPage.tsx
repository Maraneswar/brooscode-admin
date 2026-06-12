import { useState } from 'react'
import { Filter, Eye, Check, X, RotateCcw, Pause, Trash2, Building2 } from 'lucide-react'
import StatusBadge from '../../components/ui/StatusBadge'
import Modal from '../../components/ui/Modal'
import { mockListings } from '../../data/mockData'
import { formatCurrency, formatDate } from '../../lib/utils'
import type { Listing } from '../../types'
import toast from 'react-hot-toast'

export default function ListingsPage() {
  const [listings, setListings] = useState(mockListings)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [selectedListing, setSelectedListing] = useState<Listing | null>(null)
  const [showDetail, setShowDetail] = useState(false)

  const filtered = listings.filter(l => {
    const matchSearch = l.title.toLowerCase().includes(search.toLowerCase()) ||
      l.agentName.toLowerCase().includes(search.toLowerCase()) ||
      l.id.toLowerCase().includes(search.toLowerCase())
    const matchStatus = statusFilter === 'all' || l.status === statusFilter
    return matchSearch && matchStatus
  })

  const updateStatus = (id: string, status: Listing['status']) => {
    setListings(prev => prev.map(l => l.id === id ? { ...l, status } : l))
    toast.success(`Listing ${status}`)
  }

  const statuses = ['all', 'pending', 'approved', 'published', 'rejected', 'revision', 'suspended']

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Listing Management</h1>
          <p className="text-sm text-slate-400 mt-1">{filtered.length} listings found</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-md">
          <input type="text" value={search} onChange={e => setSearch(e.target.value)} className="input-field px-4" placeholder="Search listings..." />
        </div>
        <div className="flex gap-2 flex-wrap">
          {statuses.map(s => (
            <button key={s} onClick={() => setStatusFilter(s)}
              className={`px-3 py-2 rounded-lg text-xs font-semibold capitalize transition-all ${statusFilter === s ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30' : 'bg-white/5 text-slate-400 border border-white/10 hover:bg-white/10'
                }`}
            >{s}</button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="glass-card overflow-hidden rounded-2xl">
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Property</th>
                <th>Agent</th>
                <th>Price</th>
                <th>Type</th>
                <th>Locality</th>
                <th>Status</th>
                <th>Created</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((listing) => (
                <tr key={listing.id}>
                  <td className="font-mono text-xs text-slate-400">{listing.id}</td>
                  <td>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-white/10 flex items-center justify-center shrink-0">
                        <Building2 size={16} className="text-blue-400" />
                      </div>
                      <div>
                        <p className="font-medium text-white text-sm truncate max-w-[200px]">{listing.title}</p>
                        <p className="text-xs text-slate-500">{listing.bhk} BHK · {listing.area} sq.ft</p>
                      </div>
                    </div>
                  </td>
                  <td className="text-sm text-slate-300">{listing.agentName}</td>
                  <td className="text-sm font-semibold text-white">{formatCurrency(listing.price)}</td>
                  <td className="text-xs text-slate-400">{listing.propertyType}</td>
                  <td className="text-xs text-slate-400">{listing.locality}</td>
                  <td><StatusBadge status={listing.status} /></td>
                  <td className="text-xs text-slate-500">{formatDate(listing.createdAt)}</td>
                  <td>
                    <div className="flex items-center gap-1">
                      <button onClick={() => { setSelectedListing(listing); setShowDetail(true) }} className="p-1.5 rounded-lg hover:bg-white/10 text-slate-400 hover:text-blue-400 transition-all" title="View">
                        <Eye size={14} />
                      </button>
                      {listing.status === 'pending' && (
                        <>
                          <button onClick={() => updateStatus(listing.id, 'approved')} className="p-1.5 rounded-lg hover:bg-emerald-500/20 text-slate-400 hover:text-emerald-400 transition-all" title="Approve">
                            <Check size={14} />
                          </button>
                          <button onClick={() => updateStatus(listing.id, 'rejected')} className="p-1.5 rounded-lg hover:bg-red-500/20 text-slate-400 hover:text-red-400 transition-all" title="Reject">
                            <X size={14} />
                          </button>
                          <button onClick={() => updateStatus(listing.id, 'revision')} className="p-1.5 rounded-lg hover:bg-amber-500/20 text-slate-400 hover:text-amber-400 transition-all" title="Request Revision">
                            <RotateCcw size={14} />
                          </button>
                        </>
                      )}
                      {listing.status !== 'suspended' && listing.status !== 'rejected' && (
                        <button onClick={() => updateStatus(listing.id, 'suspended')} className="p-1.5 rounded-lg hover:bg-orange-500/20 text-slate-400 hover:text-orange-400 transition-all" title="Suspend">
                          <Pause size={14} />
                        </button>
                      )}
                      <button onClick={() => { setListings(prev => prev.filter(l => l.id !== listing.id)); toast.success('Listing deleted') }} className="p-1.5 rounded-lg hover:bg-red-500/20 text-slate-400 hover:text-red-400 transition-all" title="Delete">
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detail Modal */}
      <Modal isOpen={showDetail} onClose={() => setShowDetail(false)} title="Listing Details" size="xl">
        {selectedListing && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-white">{selectedListing.title}</h3>
                <p className="text-sm text-slate-400">{selectedListing.id} · {selectedListing.agentName}</p>
              </div>
              <StatusBadge status={selectedListing.status} />
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {[
                ['Price', formatCurrency(selectedListing.price)],
                ['BHK', selectedListing.bhk || 'N/A'],
                ['Area', `${selectedListing.area} sq.ft`],
                ['Floor', selectedListing.floor || 'Ground'],
                ['Building Age', `${selectedListing.buildingAge} yrs`],
                ['Type', selectedListing.propertyType],
                ['Transaction', selectedListing.transactionType],
                ['Locality', selectedListing.locality],
                ['City', selectedListing.city],
              ].map(([label, value]) => (
                <div key={String(label)} className="p-3 rounded-xl bg-white/5">
                  <p className="text-[10px] text-slate-500 uppercase tracking-wider mb-1">{label}</p>
                  <p className="text-sm font-semibold text-white">{String(value)}</p>
                </div>
              ))}
            </div>

            <div>
              <p className="text-xs text-slate-500 uppercase tracking-wider mb-2">Description</p>
              <p className="text-sm text-slate-300">{selectedListing.description}</p>
            </div>

            <div>
              <p className="text-xs text-slate-500 uppercase tracking-wider mb-2">Address</p>
              <p className="text-sm text-slate-300">{selectedListing.address}</p>
            </div>

            <div>
              <p className="text-xs text-slate-500 uppercase tracking-wider mb-2">Amenities</p>
              <div className="flex flex-wrap gap-2">
                {selectedListing.amenities.map(a => (
                  <span key={a} className="px-3 py-1 rounded-lg bg-blue-500/10 text-blue-400 text-xs font-medium border border-blue-500/20">{a}</span>
                ))}
              </div>
            </div>

            <div className="flex gap-2 pt-4 border-t border-white/10">
              {selectedListing.status === 'pending' && (
                <>
                  <button onClick={() => { updateStatus(selectedListing.id, 'approved'); setShowDetail(false) }} className="btn btn-success btn-sm">Approve</button>
                  <button onClick={() => { updateStatus(selectedListing.id, 'rejected'); setShowDetail(false) }} className="btn btn-danger btn-sm">Reject</button>
                  <button onClick={() => { updateStatus(selectedListing.id, 'revision'); setShowDetail(false) }} className="btn btn-ghost btn-sm">Request Revision</button>
                </>
              )}
              <button onClick={() => setShowDetail(false)} className="btn btn-ghost btn-sm ml-auto">Close</button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}
