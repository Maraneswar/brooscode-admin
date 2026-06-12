export interface Listing {
  id: string
  title: string
  description: string
  price: number
  bhk: number
  area: number
  floor: number
  buildingAge: number
  propertyType: 'Apartment' | 'Villa' | 'Plot' | 'Commercial' | 'PG' | 'Builder Floor'
  transactionType: 'Sale' | 'Rent' | 'Lease'
  address: string
  locality: string
  city: string
  latitude: number
  longitude: number
  images: string[]
  video?: string
  floorPlan?: string
  tourLink?: string
  amenities: string[]
  status: 'pending' | 'approved' | 'rejected' | 'revision' | 'suspended' | 'published'
  agentId: string
  agentName: string
  createdAt: string
  updatedAt: string
}

export interface Agent {
  id: string
  name: string
  email: string
  phone: string
  company: string
  licenseNumber: string
  avatar: string
  verificationStatus: 'pending' | 'verified' | 'rejected' | 'suspended'
  activeListings: number
  totalListings: number
  views: number
  inquiries: number
  conversionRate: number
  responseTime: string
  fraudFlags: number
  status: 'active' | 'suspended' | 'deactivated'
  joinedAt: string
}

export interface Seeker {
  id: string
  name: string
  email: string
  phone: string
  avatar: string
  registrationDate: string
  favoritesCount: number
  viewingRequests: number
  status: 'active' | 'blocked'
  savedProperties: string[]
}

export interface ViewingRequest {
  id: string
  propertyId: string
  propertyTitle: string
  seekerId: string
  seekerName: string
  agentId: string
  agentName: string
  date: string
  time: string
  status: 'pending' | 'approved' | 'rejected' | 'rescheduled' | 'completed' | 'cancelled'
  notes?: string
}

export interface ChatMessage {
  id: string
  senderId: string
  senderName: string
  senderType: 'agent' | 'seeker'
  receiverId: string
  receiverName: string
  message: string
  timestamp: string
  flagged: boolean
}

export interface ChatConversation {
  id: string
  agentId: string
  agentName: string
  seekerId: string
  seekerName: string
  lastMessage: string
  lastMessageTime: string
  messageCount: number
  flaggedCount: number
  messages: ChatMessage[]
}

export interface FraudCase {
  id: string
  listingId?: string
  listingTitle?: string
  agentId: string
  agentName: string
  reason: 'fake_property' | 'duplicate_property' | 'misleading_info' | 'fake_agent' | 'spam_activity'
  reportDate: string
  status: 'open' | 'investigating' | 'resolved' | 'dismissed'
  reportedBy: string
  description: string
}

export interface Notification {
  id: string
  title: string
  message: string
  type: 'property_alert' | 'maintenance' | 'marketing' | 'system'
  target: 'all' | 'agents' | 'seekers' | 'specific'
  status: 'draft' | 'scheduled' | 'sent' | 'failed'
  scheduledAt?: string
  sentAt?: string
  deliveredCount?: number
  targetCount?: number
}

export interface RevenueRecord {
  id: string
  agentName: string
  plan: 'basic' | 'premium' | 'enterprise'
  amount: number
  startDate: string
  endDate: string
  status: 'active' | 'expired' | 'cancelled'
}

export interface DashboardStats {
  totalListings: number
  activeListings: number
  pendingListings: number
  rejectedListings: number
  totalAgents: number
  totalSeekers: number
  totalViewingRequests: number
  newListingsThisWeek: number
}

export interface ActivityItem {
  id: string
  type: 'agent_registration' | 'listing_submission' | 'fraud_report' | 'viewing_request'
  title: string
  description: string
  timestamp: string
  icon: string
}
