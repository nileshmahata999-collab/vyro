
import { useState } from 'react'
import { supabase } from '../lib/supabase'

interface AuthProps {
  onAuthSuccess: () => void
}

export default function Auth({ onAuthSuccess }: AuthProps) {
  const [isLogin, setIsLogin] = useState(true)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  const handleAuth = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    setMessage('')

    try {
      if (isLogin) {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        })

        if (error) throw error

        onAuthSuccess()
      } else {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              full_name: name,
            },
            emailRedirectTo: window.location.origin,
          },
        })

        if (error) throw error

        if (data.session) {
          onAuthSuccess()
        } else {
          setMessage('Account created! Please check your email to verify your account.')
        }
      }
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : 'Something went wrong. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#faf9f6] flex items-center justify-center px-5 py-12">
      <div className="w-full max-w-md bg-white p-8 md:p-12 shadow-sm">

        <div className="text-center mb-10">
          <h1 className="text-4xl font-black tracking-tight">
            VYRO<span className="text-[#a65d42]">.</span>
          </h1>

          <p className="mt-3 text-xs uppercase tracking-[0.2em] text-gray-500">
            Move Beyond Ordinary
          </p>
        </div>

        <h2 className="text-2xl font-semibold text-center">
          {isLogin ? 'Welcome Back' : 'Create Your Account'}
        </h2>

        <p className="text-sm text-gray-500 text-center mt-2 mb-8">
          {isLogin
            ? 'Sign in to continue your journey.'
            : 'Join VYRO and discover your style.'}
        </p>

        <form onSubmit={handleAuth} className="space-y-5">

          {!isLogin && (
            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full border border-gray-300 px-4 py-4 outline-none focus:border-[#a65d42]"
            />
          )}

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full border border-gray-300 px-4 py-4 outline-none focus:border-[#a65d42]"
          />

          <input
            type="password"
            placeholder="Password (minimum 6 characters)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            minLength={6}
            required
            className="w-full border border-gray-300 px-4 py-4 outline-none focus:border-[#a65d42]"
          />

          {isLogin && (
            <div className="text-right">
              <button
                type="button"
                onClick={async () => {
                  if (!email) {
                    setMessage('Enter your email address first.')
                    return
                  }

                  const { error } =
                    await supabase.auth.resetPasswordForEmail(email, {
                      redirectTo: `${window.location.origin}/reset-password`,
                    })

                  setMessage(
                    error
                      ? error.message
                      : 'Password reset instructions sent to your email.'
                  )
                }}
                className="text-xs text-gray-600 hover:text-[#a65d42]"
              >
                Forgot Password?
              </button>
            </div>
          )}

          {message && (
            <p className="text-sm text-center text-[#a65d42]">
              {message}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#171717] text-white py-4 text-xs font-bold uppercase tracking-[0.2em] hover:bg-[#a65d42] disabled:opacity-50"
          >
            {loading
              ? 'Please wait...'
              : isLogin
                ? 'Sign In'
                : 'Create Account'}
          </button>
        </form>

        <div className="mt-8 text-center text-sm text-gray-600">
          {isLogin
            ? "Don't have an account?"
            : 'Already have an account?'}

          <button
            onClick={() => {
              setIsLogin(!isLogin)
              setMessage('')
            }}
            className="ml-2 font-semibold text-[#a65d42]"
          >
            {isLogin ? 'Register' : 'Login'}
          </button>
        </div>

      </div>
    </div>
  )
}
