import axios from 'axios'

// Load environment variables with fallback
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://rems.clqit.in'
const FIREBASE_API_KEY = import.meta.env.VITE_FIREBASE_API_KEY || ''

export interface AgentProfile {
  firebaseUid: string
  email: string
  emailVerified: boolean
  phoneNumber: string
  phoneVerified: boolean
  displayName: string
  providerId: string
  profilePictureUrl: string
  firebaseCreatedAt: string
  firebaseLastSignInAt: string
  fullName: string
  firstName: string
  lastName: string
  gender: string
  dateOfBirth: string
  nationality: string
  language: string
  timezone: string
  bio: string
  tagline: string
  agencyName: string
  agentLicenseNumber: string
  yearsOfExperience: number
  specialization: string
  designation: string
  city: string
  state: string
  country: string
  addressLine1: string
  addressLine2: string
  postalCode: string
  latitude: number
  longitude: number
  averageRating: number
  totalReviews: number
  activeListings: number
  totalListings: number
  soldProperties: number
  rentedProperties: number
  totalLeads: number
  kycVerified: boolean
  licenseVerified: boolean
  backgroundVerified: boolean
  emailNotificationsEnabled: boolean
  pushNotificationsEnabled: boolean
  chatNotificationsEnabled: boolean
  marketingNotificationsEnabled: boolean
  status: 'PENDING' | 'APPROVED' | 'REJECTED' | 'SUSPENDED'
  active: boolean
  deleted: boolean
  createdAt: string
  updatedAt: string
  lastActiveAt: string
}

export interface AuthResponse {
  idToken: string
  email: string
  refreshToken: string
  expiresIn: string
  localId: string
  registered?: boolean
}

// Backend API Client
export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request Interceptor to add Authorization header dynamically
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response Interceptor to handle authentication errors (e.g. expired tokens)
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Clear local storage and redirect to login if unauthorized
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      if (window.location.pathname !== '/login') {
        window.location.href = '/login'
      }
    }
    return Promise.reject(error)
  }
)

// API service functions
export const apiService = {
  /**
   * Signs in the user with password via Firebase Auth.
   */
  async signIn(email: string, password: string): Promise<AuthResponse> {
    const key = FIREBASE_API_KEY || 'AIzaSyFakeKeyForTestingPurposesOnly'
    const url = `https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${key}`
    const response = await axios.post<AuthResponse>(url, {
      email,
      password,
      returnSecureToken: true,
    })
    return response.data
  },

  /**
   * Signs up a new user with password via Firebase Auth.
   */
  async signUp(email: string, password: string): Promise<AuthResponse> {
    const key = FIREBASE_API_KEY || 'AIzaSyFakeKeyForTestingPurposesOnly'
    const url = `https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=${key}`
    const response = await axios.post<AuthResponse>(url, {
      email,
      password,
      returnSecureToken: true,
    })
    return response.data
  },

  /**
   * Synchronizes the Firebase agent user with the backend database.
   */
  async syncAgent(): Promise<{ success: boolean }> {
    const response = await apiClient.post('/api/v1/agents/auth/sync')
    return response.data
  },

  /**
   * Retrieves the current agent profile from the backend database.
   */
  async getProfile(): Promise<AgentProfile> {
    const response = await apiClient.get<AgentProfile>('/api/v1/agents/profile')
    return response.data
  },

  /**
   * Updates the entire agent profile.
   */
  async updateProfile(profile: Partial<AgentProfile>): Promise<AgentProfile> {
    const response = await apiClient.put<AgentProfile>('/api/v1/agents/profile', profile)
    return response.data
  },

  /**
   * Patches specific fields of the agent profile.
   */
  async patchProfile(profile: Partial<AgentProfile>): Promise<AgentProfile> {
    const response = await apiClient.patch<AgentProfile>('/api/v1/agents/profile', profile)
    return response.data
  },

  /**
   * Deletes the agent profile.
   */
  async deleteProfile(): Promise<void> {
    await apiClient.delete('/api/v1/agents/profile')
  },

  /**
   * Checks the health status of the database.
   */
  async checkDatabaseHealth(): Promise<{ status: string; timestamp?: string }> {
    const response = await apiClient.get('/api/v1/health/db')
    return response.data
  },
}
