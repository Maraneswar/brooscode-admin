import { useState } from 'react'
import { Flag, AlertTriangle, MessageSquare } from 'lucide-react'
import { mockChats } from '../../data/mockData'
import { formatDateTime } from '../../lib/utils'
import toast from 'react-hot-toast'

export default function ChatsPage() {
  const [chats] = useState(mockChats)
  const [search, setSearch] = useState('')
  const [selectedChat, setSelectedChat] = useState<string | null>(null)

  const filtered = chats.filter(c =>
    c.agentName.toLowerCase().includes(search.toLowerCase()) ||
    c.seekerName.toLowerCase().includes(search.toLowerCase())
  )

  const activeChat = chats.find(c => c.id === selectedChat)

  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold text-white">Chat Monitoring</h1><p className="text-sm text-slate-400 mt-1">Monitor agent-seeker conversations</p></div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-220px)]">
        {/* Conversation List */}
        <div className="glass-card rounded-2xl overflow-hidden flex flex-col">
          <div className="p-4 border-b border-white/5">
            <div className="relative">
              <input type="text" value={search} onChange={e => setSearch(e.target.value)} className="input-field px-4 py-2" placeholder="Search conversations..." />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto">
            {filtered.map(chat => (
              <button key={chat.id} onClick={() => setSelectedChat(chat.id)}
                className={`w-full p-4 text-left border-b border-white/5 hover:bg-white/5 transition-all ${selectedChat === chat.id ? 'bg-blue-500/10 border-l-2 border-l-blue-500' : ''}`}>
                <div className="flex items-center justify-between mb-1">
                  <p className="text-sm font-semibold text-white">{chat.agentName} ↔ {chat.seekerName}</p>
                  {chat.flaggedCount > 0 && <span className="px-2 py-0.5 rounded-full bg-red-500/15 text-red-400 text-[10px] font-bold border border-red-500/20">{chat.flaggedCount} flagged</span>}
                </div>
                <p className="text-xs text-slate-400 truncate">{chat.lastMessage}</p>
                <p className="text-[10px] text-slate-600 mt-1">{formatDateTime(chat.lastMessageTime)}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Chat Messages */}
        <div className="lg:col-span-2 glass-card rounded-2xl overflow-hidden flex flex-col">
          {activeChat ? (
            <>
              <div className="p-4 border-b border-white/5 flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-white">{activeChat.agentName} ↔ {activeChat.seekerName}</p>
                  <p className="text-xs text-slate-500">{activeChat.messageCount} messages</p>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => toast.success('User warned')} className="btn btn-ghost btn-sm">Warn User</button>
                  <button onClick={() => toast.success('Agent suspended')} className="btn btn-danger btn-sm">Suspend Agent</button>
                </div>
              </div>
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {activeChat.messages.map(msg => (
                  <div key={msg.id} className={`flex ${msg.senderType === 'agent' ? 'justify-start' : 'justify-end'}`}>
                    <div className={`max-w-[70%] p-3 rounded-2xl ${msg.flagged ? 'bg-red-500/15 border border-red-500/20' : msg.senderType === 'agent' ? 'bg-white/5 border border-white/10' : 'bg-blue-500/20 border border-blue-500/20'}`}>
                      <div className="flex items-center gap-2 mb-1">
                        <p className="text-xs font-semibold text-slate-300">{msg.senderName}</p>
                        <span className="text-[10px] text-slate-600">{msg.senderType}</span>
                        {msg.flagged && <AlertTriangle size={12} className="text-red-400" />}
                      </div>
                      <p className="text-sm text-slate-200">{msg.message}</p>
                      <div className="flex items-center justify-between mt-2">
                        <p className="text-[10px] text-slate-600">{formatDateTime(msg.timestamp)}</p>
                        {!msg.flagged && <button onClick={() => toast.success('Message flagged')} className="text-slate-600 hover:text-amber-400 transition-colors"><Flag size={12} /></button>}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center"><MessageSquare size={48} className="text-slate-700 mx-auto mb-3" /><p className="text-slate-500">Select a conversation to monitor</p></div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
