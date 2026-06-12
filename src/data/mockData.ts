import type { DashboardStats, Listing, Agent, Seeker, ViewingRequest, FraudCase, ChatConversation, Notification, RevenueRecord, ActivityItem } from '../types'

export const dashboardStats: DashboardStats = {
  totalListings: 2847,
  activeListings: 1923,
  pendingListings: 342,
  rejectedListings: 128,
  totalAgents: 456,
  totalSeekers: 12840,
  totalViewingRequests: 3291,
  newListingsThisWeek: 87,
}

export const recentActivities: ActivityItem[] = [
  { id: '1', type: 'agent_registration', title: 'New Agent Registered', description: 'Rahul Sharma from PropSquare Realty joined the platform', timestamp: '2026-06-10T09:30:00Z', icon: '👨‍💼' },
  { id: '2', type: 'listing_submission', title: 'New Listing Submitted', description: '3 BHK Apartment in Bandra West submitted for review', timestamp: '2026-06-10T09:15:00Z', icon: '🏠' },
  { id: '3', type: 'fraud_report', title: 'Fraud Report Filed', description: 'Duplicate listing reported for property #LST-2847', timestamp: '2026-06-10T08:45:00Z', icon: '🚨' },
  { id: '4', type: 'viewing_request', title: 'Viewing Request', description: 'Priya Patel requested viewing for Villa in Juhu', timestamp: '2026-06-10T08:30:00Z', icon: '📅' },
  { id: '5', type: 'listing_submission', title: 'New Listing Submitted', description: '2 BHK in Andheri East submitted by Agent Vikram', timestamp: '2026-06-10T08:00:00Z', icon: '🏠' },
  { id: '6', type: 'agent_registration', title: 'New Agent Registered', description: 'Neha Gupta from Skyline Properties joined', timestamp: '2026-06-10T07:45:00Z', icon: '👨‍💼' },
]

export const mockListings: Listing[] = [
  { id: 'LST-001', title: 'Luxury 3 BHK Sea-View Apartment', description: 'Premium apartment with panoramic sea views', price: 45000000, bhk: 3, area: 1850, floor: 12, buildingAge: 2, propertyType: 'Apartment', transactionType: 'Sale', address: '42 Marine Drive, Bandra West', locality: 'Bandra West', city: 'Mumbai', latitude: 19.0596, longitude: 72.8295, images: [], amenities: ['Swimming Pool', 'Gym', 'Parking', 'Security'], status: 'pending', agentId: 'AGT-001', agentName: 'Rahul Sharma', createdAt: '2026-06-09T10:00:00Z', updatedAt: '2026-06-09T10:00:00Z' },
  { id: 'LST-002', title: 'Modern 2 BHK in Powai', description: 'Well-connected flat near Hiranandani', price: 18500000, bhk: 2, area: 1100, floor: 8, buildingAge: 5, propertyType: 'Apartment', transactionType: 'Sale', address: '15 Lake View Road, Powai', locality: 'Powai', city: 'Mumbai', latitude: 19.1176, longitude: 72.9060, images: [], amenities: ['Gym', 'Parking', 'Garden'], status: 'approved', agentId: 'AGT-002', agentName: 'Priya Mehta', createdAt: '2026-06-08T14:00:00Z', updatedAt: '2026-06-08T16:00:00Z' },
  { id: 'LST-003', title: 'Spacious Villa in Juhu', description: 'Independent villa with private garden', price: 120000000, bhk: 5, area: 4500, floor: 0, buildingAge: 8, propertyType: 'Villa', transactionType: 'Sale', address: '7 Juhu Tara Road', locality: 'Juhu', city: 'Mumbai', latitude: 19.0883, longitude: 72.8264, images: [], amenities: ['Private Pool', 'Garden', 'Staff Quarters'], status: 'published', agentId: 'AGT-003', agentName: 'Vikram Singh', createdAt: '2026-06-05T09:00:00Z', updatedAt: '2026-06-06T11:00:00Z' },
  { id: 'LST-004', title: 'Commercial Office Space', description: 'Premium office in BKC business district', price: 75000, bhk: 0, area: 2200, floor: 15, buildingAge: 1, propertyType: 'Commercial', transactionType: 'Rent', address: 'BKC Tower, G Block', locality: 'BKC', city: 'Mumbai', latitude: 19.0660, longitude: 72.8690, images: [], amenities: ['AC', 'Parking', 'Elevator', 'Security'], status: 'approved', agentId: 'AGT-001', agentName: 'Rahul Sharma', createdAt: '2026-06-07T08:00:00Z', updatedAt: '2026-06-07T12:00:00Z' },
  { id: 'LST-005', title: '1 BHK Starter Apartment', description: 'Affordable apartment for young professionals', price: 5500000, bhk: 1, area: 550, floor: 3, buildingAge: 12, propertyType: 'Apartment', transactionType: 'Sale', address: '22 Station Road, Thane', locality: 'Thane West', city: 'Mumbai', latitude: 19.2183, longitude: 72.9781, images: [], amenities: ['Parking', 'Security'], status: 'rejected', agentId: 'AGT-004', agentName: 'Anita Desai', createdAt: '2026-06-04T11:00:00Z', updatedAt: '2026-06-05T09:00:00Z' },
  { id: 'LST-006', title: '4 BHK Penthouse Worli', description: 'Ultra-luxury penthouse with terrace', price: 85000000, bhk: 4, area: 3200, floor: 25, buildingAge: 0, propertyType: 'Apartment', transactionType: 'Sale', address: 'Worli Sea Face Tower', locality: 'Worli', city: 'Mumbai', latitude: 19.0176, longitude: 72.8150, images: [], amenities: ['Private Terrace', 'Jacuzzi', 'Home Theater'], status: 'pending', agentId: 'AGT-002', agentName: 'Priya Mehta', createdAt: '2026-06-10T06:00:00Z', updatedAt: '2026-06-10T06:00:00Z' },
  { id: 'LST-007', title: 'Builder Floor in Andheri', description: 'Independent floor with modern amenities', price: 22000000, bhk: 3, area: 1400, floor: 2, buildingAge: 3, propertyType: 'Builder Floor', transactionType: 'Sale', address: 'Lokhandwala Complex', locality: 'Andheri West', city: 'Mumbai', latitude: 19.1368, longitude: 72.8270, images: [], amenities: ['Modular Kitchen', 'Parking'], status: 'revision', agentId: 'AGT-005', agentName: 'Suresh Kumar', createdAt: '2026-06-03T15:00:00Z', updatedAt: '2026-06-08T10:00:00Z' },
  { id: 'LST-008', title: 'PG Accommodation Malad', description: 'Shared PG with all facilities', price: 12000, bhk: 0, area: 200, floor: 1, buildingAge: 7, propertyType: 'PG', transactionType: 'Rent', address: 'Link Road, Malad West', locality: 'Malad West', city: 'Mumbai', latitude: 19.1867, longitude: 72.8488, images: [], amenities: ['WiFi', 'Food', 'Laundry'], status: 'approved', agentId: 'AGT-006', agentName: 'Deepak Jain', createdAt: '2026-06-02T10:00:00Z', updatedAt: '2026-06-02T14:00:00Z' },
]

export const mockAgents: Agent[] = [
  { id: 'AGT-001', name: 'Rahul Sharma', email: 'rahul@propsquare.com', phone: '+91 98765 43210', company: 'PropSquare Realty', licenseNumber: 'MH-REA-2024-001', avatar: '', verificationStatus: 'verified', activeListings: 12, totalListings: 45, views: 15420, inquiries: 342, conversionRate: 8.2, responseTime: '< 30 min', fraudFlags: 0, status: 'active', joinedAt: '2024-01-15T00:00:00Z' },
  { id: 'AGT-002', name: 'Priya Mehta', email: 'priya@skylineprop.com', phone: '+91 87654 32109', company: 'Skyline Properties', licenseNumber: 'MH-REA-2024-002', avatar: '', verificationStatus: 'verified', activeListings: 8, totalListings: 32, views: 12300, inquiries: 218, conversionRate: 6.5, responseTime: '< 1 hr', fraudFlags: 0, status: 'active', joinedAt: '2024-03-20T00:00:00Z' },
  { id: 'AGT-003', name: 'Vikram Singh', email: 'vikram@luxhomes.com', phone: '+91 76543 21098', company: 'Lux Homes', licenseNumber: 'MH-REA-2024-003', avatar: '', verificationStatus: 'verified', activeListings: 15, totalListings: 67, views: 28900, inquiries: 512, conversionRate: 12.1, responseTime: '< 15 min', fraudFlags: 0, status: 'active', joinedAt: '2023-11-05T00:00:00Z' },
  { id: 'AGT-004', name: 'Anita Desai', email: 'anita@homefind.com', phone: '+91 65432 10987', company: 'HomeFind India', licenseNumber: 'MH-REA-2024-004', avatar: '', verificationStatus: 'pending', activeListings: 3, totalListings: 8, views: 2100, inquiries: 45, conversionRate: 3.2, responseTime: '< 2 hr', fraudFlags: 1, status: 'active', joinedAt: '2026-05-10T00:00:00Z' },
  { id: 'AGT-005', name: 'Suresh Kumar', email: 'suresh@realpro.com', phone: '+91 54321 09876', company: 'Real Pro Estates', licenseNumber: 'MH-REA-2024-005', avatar: '', verificationStatus: 'rejected', activeListings: 0, totalListings: 5, views: 890, inquiries: 12, conversionRate: 1.1, responseTime: '> 4 hr', fraudFlags: 3, status: 'suspended', joinedAt: '2026-04-01T00:00:00Z' },
  { id: 'AGT-006', name: 'Deepak Jain', email: 'deepak@cityhomes.com', phone: '+91 43210 98765', company: 'City Homes', licenseNumber: 'MH-REA-2024-006', avatar: '', verificationStatus: 'verified', activeListings: 6, totalListings: 22, views: 8700, inquiries: 156, conversionRate: 5.8, responseTime: '< 45 min', fraudFlags: 0, status: 'active', joinedAt: '2024-06-15T00:00:00Z' },
]

export const mockSeekers: Seeker[] = [
  { id: 'USR-001', name: 'Amit Patel', email: 'amit.patel@gmail.com', phone: '+91 99887 76655', avatar: '', registrationDate: '2026-01-15T00:00:00Z', favoritesCount: 12, viewingRequests: 5, status: 'active', savedProperties: ['LST-001', 'LST-003'] },
  { id: 'USR-002', name: 'Sneha Reddy', email: 'sneha.r@yahoo.com', phone: '+91 88776 65544', avatar: '', registrationDate: '2026-02-20T00:00:00Z', favoritesCount: 8, viewingRequests: 3, status: 'active', savedProperties: ['LST-002'] },
  { id: 'USR-003', name: 'Karan Malhotra', email: 'karan.m@outlook.com', phone: '+91 77665 54433', avatar: '', registrationDate: '2026-03-10T00:00:00Z', favoritesCount: 25, viewingRequests: 10, status: 'active', savedProperties: ['LST-001', 'LST-004', 'LST-006'] },
  { id: 'USR-004', name: 'Divya Nair', email: 'divya.nair@gmail.com', phone: '+91 66554 43322', avatar: '', registrationDate: '2026-04-05T00:00:00Z', favoritesCount: 4, viewingRequests: 2, status: 'blocked', savedProperties: [] },
  { id: 'USR-005', name: 'Rohit Saxena', email: 'rohit.s@gmail.com', phone: '+91 55443 32211', avatar: '', registrationDate: '2026-05-01T00:00:00Z', favoritesCount: 18, viewingRequests: 7, status: 'active', savedProperties: ['LST-002', 'LST-007'] },
]

export const mockViewingRequests: ViewingRequest[] = [
  { id: 'VR-001', propertyId: 'LST-001', propertyTitle: 'Luxury 3 BHK Sea-View Apartment', seekerId: 'USR-001', seekerName: 'Amit Patel', agentId: 'AGT-001', agentName: 'Rahul Sharma', date: '2026-06-12', time: '10:00 AM', status: 'pending' },
  { id: 'VR-002', propertyId: 'LST-003', propertyTitle: 'Spacious Villa in Juhu', seekerId: 'USR-003', seekerName: 'Karan Malhotra', agentId: 'AGT-003', agentName: 'Vikram Singh', date: '2026-06-11', time: '2:00 PM', status: 'approved' },
  { id: 'VR-003', propertyId: 'LST-002', propertyTitle: 'Modern 2 BHK in Powai', seekerId: 'USR-002', seekerName: 'Sneha Reddy', agentId: 'AGT-002', agentName: 'Priya Mehta', date: '2026-06-10', time: '11:30 AM', status: 'completed' },
  { id: 'VR-004', propertyId: 'LST-004', propertyTitle: 'Commercial Office Space', seekerId: 'USR-005', seekerName: 'Rohit Saxena', agentId: 'AGT-001', agentName: 'Rahul Sharma', date: '2026-06-13', time: '3:00 PM', status: 'rescheduled' },
  { id: 'VR-005', propertyId: 'LST-006', propertyTitle: '4 BHK Penthouse Worli', seekerId: 'USR-003', seekerName: 'Karan Malhotra', agentId: 'AGT-002', agentName: 'Priya Mehta', date: '2026-06-14', time: '4:00 PM', status: 'pending' },
  { id: 'VR-006', propertyId: 'LST-001', propertyTitle: 'Luxury 3 BHK Sea-View Apartment', seekerId: 'USR-005', seekerName: 'Rohit Saxena', agentId: 'AGT-001', agentName: 'Rahul Sharma', date: '2026-06-09', time: '10:00 AM', status: 'cancelled' },
]

export const mockFraudCases: FraudCase[] = [
  { id: 'FRD-001', listingId: 'LST-005', listingTitle: '1 BHK Starter Apartment', agentId: 'AGT-004', agentName: 'Anita Desai', reason: 'misleading_info', reportDate: '2026-06-08T14:00:00Z', status: 'investigating', reportedBy: 'USR-001', description: 'Listed area does not match actual property. Photos appear to be from a different apartment.' },
  { id: 'FRD-002', listingId: undefined, listingTitle: undefined, agentId: 'AGT-005', agentName: 'Suresh Kumar', reason: 'fake_agent', reportDate: '2026-06-07T09:00:00Z', status: 'open', reportedBy: 'USR-003', description: 'Agent license number appears to be invalid. Multiple complaints from seekers.' },
  { id: 'FRD-003', listingId: 'LST-007', listingTitle: 'Builder Floor in Andheri', agentId: 'AGT-005', agentName: 'Suresh Kumar', reason: 'duplicate_property', reportDate: '2026-06-06T16:00:00Z', status: 'resolved', reportedBy: 'System', description: 'This listing appears to be a duplicate of LST-002 with modified details.' },
  { id: 'FRD-004', listingId: 'LST-008', listingTitle: 'PG Accommodation Malad', agentId: 'AGT-006', agentName: 'Deepak Jain', reason: 'spam_activity', reportDate: '2026-06-05T11:00:00Z', status: 'dismissed', reportedBy: 'USR-002', description: 'Multiple similar PG listings posted in short duration - verified as legitimate properties.' },
]

export const mockChats: ChatConversation[] = [
  { id: 'CHAT-001', agentId: 'AGT-001', agentName: 'Rahul Sharma', seekerId: 'USR-001', seekerName: 'Amit Patel', lastMessage: 'The property is available for viewing this weekend.', lastMessageTime: '2026-06-10T09:00:00Z', messageCount: 24, flaggedCount: 0, messages: [
    { id: 'm1', senderId: 'USR-001', senderName: 'Amit Patel', senderType: 'seeker', receiverId: 'AGT-001', receiverName: 'Rahul Sharma', message: 'Hi, I am interested in the 3 BHK apartment in Bandra.', timestamp: '2026-06-10T08:30:00Z', flagged: false },
    { id: 'm2', senderId: 'AGT-001', senderName: 'Rahul Sharma', senderType: 'agent', receiverId: 'USR-001', receiverName: 'Amit Patel', message: 'The property is available for viewing this weekend.', timestamp: '2026-06-10T09:00:00Z', flagged: false },
  ]},
  { id: 'CHAT-002', agentId: 'AGT-005', agentName: 'Suresh Kumar', seekerId: 'USR-003', seekerName: 'Karan Malhotra', lastMessage: 'Send money directly to my account for booking.', lastMessageTime: '2026-06-09T15:00:00Z', messageCount: 8, flaggedCount: 2, messages: [
    { id: 'm3', senderId: 'AGT-005', senderName: 'Suresh Kumar', senderType: 'agent', receiverId: 'USR-003', receiverName: 'Karan Malhotra', message: 'This property will be sold soon. You need to pay advance immediately.', timestamp: '2026-06-09T14:30:00Z', flagged: true },
    { id: 'm4', senderId: 'AGT-005', senderName: 'Suresh Kumar', senderType: 'agent', receiverId: 'USR-003', receiverName: 'Karan Malhotra', message: 'Send money directly to my account for booking.', timestamp: '2026-06-09T15:00:00Z', flagged: true },
  ]},
]

export const mockNotifications: Notification[] = [
  { id: 'NTF-001', title: 'New Properties in Bandra', message: 'Check out 15 new listings in Bandra West area with prices starting from ₹1.5 Cr.', type: 'property_alert', target: 'seekers', status: 'sent', sentAt: '2026-06-09T10:00:00Z', deliveredCount: 8420, targetCount: 12840 },
  { id: 'NTF-002', title: 'Platform Maintenance', message: 'Scheduled maintenance on June 15, 2026 from 2 AM to 4 AM IST.', type: 'maintenance', target: 'all', status: 'scheduled', scheduledAt: '2026-06-15T02:00:00Z', targetCount: 13296 },
  { id: 'NTF-003', title: 'Upgrade to Premium', message: 'Get 3x more visibility for your listings. Upgrade to Premium plan today!', type: 'marketing', target: 'agents', status: 'draft', targetCount: 456 },
  { id: 'NTF-004', title: 'New Feature: Virtual Tours', message: 'You can now add 360° virtual tour links to your property listings.', type: 'system', target: 'agents', status: 'sent', sentAt: '2026-06-08T09:00:00Z', deliveredCount: 412, targetCount: 456 },
]

export const mockRevenue: RevenueRecord[] = [
  { id: 'REV-001', agentName: 'Rahul Sharma', plan: 'premium', amount: 9999, startDate: '2026-06-01', endDate: '2026-12-01', status: 'active' },
  { id: 'REV-002', agentName: 'Vikram Singh', plan: 'enterprise', amount: 24999, startDate: '2026-05-15', endDate: '2027-05-15', status: 'active' },
  { id: 'REV-003', agentName: 'Priya Mehta', plan: 'premium', amount: 9999, startDate: '2026-04-01', endDate: '2026-10-01', status: 'active' },
  { id: 'REV-004', agentName: 'Deepak Jain', plan: 'basic', amount: 4999, startDate: '2026-01-01', endDate: '2026-07-01', status: 'active' },
  { id: 'REV-005', agentName: 'Suresh Kumar', plan: 'basic', amount: 4999, startDate: '2025-12-01', endDate: '2026-06-01', status: 'expired' },
]

export const listingGrowthData = [
  { month: 'Jan', listings: 180, active: 140 },
  { month: 'Feb', listings: 220, active: 175 },
  { month: 'Mar', listings: 310, active: 250 },
  { month: 'Apr', listings: 380, active: 310 },
  { month: 'May', listings: 450, active: 380 },
  { month: 'Jun', listings: 520, active: 440 },
]

export const userGrowthData = [
  { month: 'Jan', agents: 280, seekers: 6200 },
  { month: 'Feb', agents: 310, seekers: 7400 },
  { month: 'Mar', agents: 350, seekers: 8800 },
  { month: 'Apr', agents: 390, seekers: 10100 },
  { month: 'May', agents: 420, seekers: 11500 },
  { month: 'Jun', agents: 456, seekers: 12840 },
]

export const propertyTypeData = [
  { name: 'Apartment', value: 1420, color: '#C18A34' },
  { name: 'Villa', value: 380, color: '#F5B32E' },
  { name: 'Commercial', value: 290, color: '#627DAA' },
  { name: 'Plot', value: 420, color: '#97A0AD' },
  { name: 'Builder Floor', value: 210, color: '#D1D6DC' },
  { name: 'PG', value: 127, color: '#4C586B' },
]

export const topLocalitiesData = [
  { name: 'Bandra West', listings: 342, searches: 8900 },
  { name: 'Powai', listings: 289, searches: 7200 },
  { name: 'Andheri West', listings: 267, searches: 6800 },
  { name: 'Juhu', listings: 198, searches: 5400 },
  { name: 'Worli', listings: 176, searches: 4900 },
  { name: 'BKC', listings: 154, searches: 4200 },
  { name: 'Thane West', listings: 312, searches: 6100 },
  { name: 'Malad West', listings: 234, searches: 5600 },
  { name: 'Goregaon', listings: 189, searches: 4800 },
  { name: 'Dadar', listings: 145, searches: 3900 },
]

export const weeklySearchData = [
  { day: 'Mon', searches: 1240 },
  { day: 'Tue', searches: 1380 },
  { day: 'Wed', searches: 1520 },
  { day: 'Thu', searches: 1410 },
  { day: 'Fri', searches: 1680 },
  { day: 'Sat', searches: 2100 },
  { day: 'Sun', searches: 1890 },
]

export const revenueData = [
  { month: 'Jan', revenue: 245000 },
  { month: 'Feb', revenue: 312000 },
  { month: 'Mar', revenue: 389000 },
  { month: 'Apr', revenue: 420000 },
  { month: 'May', revenue: 478000 },
  { month: 'Jun', revenue: 534000 },
]
