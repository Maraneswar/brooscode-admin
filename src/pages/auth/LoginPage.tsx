import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from '../../store'
import { loginStart, loginSuccess, loginFailure } from '../../store/slices/authSlice'
import { Eye, EyeOff, Mail, Lock } from 'lucide-react'
import toast from 'react-hot-toast'
import { apiService } from '../../lib/api'

export default function LoginPage() {
  const [email, setEmail] = useState('admin@broscode.com')
  const [password, setPassword] = useState('admin123')
  const [showPassword, setShowPassword] = useState(false)
  const [isSignUp, setIsSignUp] = useState(false)
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { loading } = useSelector((s: RootState) => s.auth)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    dispatch(loginStart())

    try {
      if (isSignUp) {
        // Sign Up Flow
        const authData = await apiService.signUp(email, password)
        localStorage.setItem('token', authData.idToken)
        
        // Sync Agent with backend database
        await apiService.syncAgent()
        
        // Fetch Agent Profile
        const profile = await apiService.getProfile()
        
        dispatch(loginSuccess({
          user: {
            id: profile.firebaseUid,
            name: profile.fullName || profile.displayName || 'Agent User',
            email: profile.email,
            role: 'admin',
            avatar: profile.profilePictureUrl,
          },
          token: authData.idToken,
        }))
        
        toast.success('Registration successful! Welcome to Nestfind.')
        navigate('/dashboard')
      } else {
        // Sign In Flow
        const authData = await apiService.signIn(email, password)
        localStorage.setItem('token', authData.idToken)
        
        // Sync Agent with backend database
        await apiService.syncAgent()
        
        // Fetch Agent Profile
        const profile = await apiService.getProfile()
        
        dispatch(loginSuccess({
          user: {
            id: profile.firebaseUid,
            name: profile.fullName || profile.displayName || 'Agent User',
            email: profile.email,
            role: 'admin',
            avatar: profile.profilePictureUrl,
          },
          token: authData.idToken,
        }))
        
        toast.success(`Welcome back, ${profile.fullName || profile.displayName || 'Agent'}!`)
        navigate('/dashboard')
      }
    } catch (err: any) {
      console.error(err)
      
      // Developer fallback for testing/demo purposes when VITE_FIREBASE_API_KEY is not configured
      const isDevFallback = (!import.meta.env.VITE_FIREBASE_API_KEY || err.response?.data?.error?.message === 'API_KEY_INVALID') &&
                            email === 'admin@broscode.com' && password === 'admin123'
      
      if (isDevFallback) {
        toast.success('Logging in with Mock Developer Credentials (Firebase key not configured)')
        dispatch(loginSuccess({
          user: { id: 'mock-admin', name: 'Admin User', email, role: 'super_admin' },
          token: 'mock-jwt-token-' + Date.now(),
        }))
        navigate('/dashboard')
        return
      }
      
      dispatch(loginFailure())
      const firebaseError = err.response?.data?.error?.message
      let errorMsg = err.message || 'Authentication failed'
      
      if (firebaseError === 'EMAIL_EXISTS') {
        errorMsg = 'This email is already registered.'
      } else if (firebaseError === 'INVALID_LOGIN_CREDENTIALS' || firebaseError === 'INVALID_PASSWORD' || firebaseError === 'EMAIL_NOT_FOUND') {
        errorMsg = 'Invalid email or password.'
      } else if (firebaseError === 'API_KEY_INVALID') {
        errorMsg = 'Invalid Firebase API Key configured. Please contact the administrator.'
      }
      
      toast.error(errorMsg)
    }
  }

  return (
    <div className="min-h-screen bg-dark-950 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '3s' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/5 rounded-full blur-3xl" />

      <div className="w-full max-w-md relative z-10">
        {/* Logo */}
        <div className="text-center mb-8 animate-fade-in">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-2xl mx-auto mb-4 shadow-lg shadow-blue-500/20">
            B
          </div>
          <h1 className="text-3xl font-bold text-white mb-1">Nestfind Admin Portal</h1>
          <p className="text-slate-400 text-sm">
            {isSignUp ? 'Create a new agent account' : 'Sign in to your admin dashboard'}
          </p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="glass-card p-8 space-y-5 animate-fade-in" style={{ animationDelay: '100ms' }}>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Email Address</label>
            <div className="relative">
              <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="input-field pl-10"
                placeholder="email@example.com"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Password</label>
            <div className="relative">
              <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={e => setPassword(e.target.value)}
                className="input-field pl-10 pr-10"
                placeholder="••••••••"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300"
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          {!isSignUp && (
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 rounded border-slate-600 bg-dark-900 text-blue-500 focus:ring-blue-500/20" />
                <span className="text-slate-400">Remember me</span>
              </label>
              <Link to="/forgot-password" className="text-blue-400 hover:text-blue-300 font-medium transition-colors">
                Forgot Password?
              </Link>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="btn btn-primary w-full py-3 text-base disabled:opacity-50"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              isSignUp ? 'Create Account' : 'Sign In'
            )}
          </button>

          <div className="text-center text-sm text-slate-400 pt-2 border-t border-white/5">
            {isSignUp ? (
              <>
                Already have an account?{' '}
                <button
                  type="button"
                  onClick={() => setIsSignUp(false)}
                  className="text-blue-400 hover:text-blue-300 font-semibold animate-pulse"
                >
                  Sign In
                </button>
              </>
            ) : (
              <>
                Don't have an account?{' '}
                <button
                  type="button"
                  onClick={() => setIsSignUp(true)}
                  className="text-blue-400 hover:text-blue-300 font-semibold animate-pulse"
                >
                  Register as Agent
                </button>
              </>
            )}
          </div>
        </form>
      </div>
    </div>
  )
}
