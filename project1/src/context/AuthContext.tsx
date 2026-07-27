// Landing-side auth context. Landing is otherwise anonymous — this exists
// only to consume the SSO handoff from the dashboard: after a user signs in
// on dashboard.afrikajournals.org, the dashboard redirects back to landing
// with `#access=<jwt>&refresh=<jwt>` in the URL fragment. We parse the
// fragment on first mount, store the tokens under the same localStorage key
// the dashboard uses (`authTokens`), then strip the fragment.
//
// The tokens are then usable by any future landing-side signed-in feature
// (submit-journal-dialog, personalized picks, etc.). Refresh uses the
// existing /api/token/refresh endpoint (proxied by landing nginx to Django).
import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from 'react'

export interface Tokens {
  access: string
  refresh: string
}

export interface AuthUser {
  user_id?: number
  user_name?: string
  email?: string
  roles?: string[]
  is_staff?: boolean
  approved?: boolean
  exp?: number
  [k: string]: unknown
}

interface AuthContextValue {
  tokens: Tokens | null
  user: AuthUser | null
  signOut: () => void
  isAuthenticated: boolean
}

const AuthContext = createContext<AuthContextValue>({
  tokens: null,
  user: null,
  signOut: () => {},
  isAuthenticated: false,
})

function decodeJwt(token: string): AuthUser | null {
  try {
    const parts = token.split('.')
    if (parts.length < 2) return null
    let payload = parts[1].replace(/-/g, '+').replace(/_/g, '/')
    // pad base64 to a multiple of 4
    while (payload.length % 4) payload += '='
    return JSON.parse(atob(payload)) as AuthUser
  } catch {
    return null
  }
}

function isExpired(token: string): boolean {
  const p = decodeJwt(token)
  if (!p || typeof p.exp !== 'number') return true
  return p.exp < Math.floor(Date.now() / 1000)
}

function consumeFragmentTokens(): Tokens | null {
  if (typeof window === 'undefined' || !window.location.hash) return null
  const raw = window.location.hash.startsWith('#')
    ? window.location.hash.slice(1)
    : window.location.hash
  const params = new URLSearchParams(raw)
  const access = params.get('access')
  const refresh = params.get('refresh')
  if (!access || !refresh) return null
  // strip the fragment from history so tokens don't linger in the URL bar
  const url = new URL(window.location.href)
  url.hash = ''
  window.history.replaceState({}, '', url.toString())
  return { access, refresh }
}

function readInitialTokens(): Tokens | null {
  const fromFragment = consumeFragmentTokens()
  if (fromFragment) {
    localStorage.setItem('authTokens', JSON.stringify(fromFragment))
    return fromFragment
  }
  try {
    const stored = localStorage.getItem('authTokens')
    if (!stored) return null
    const parsed = JSON.parse(stored)
    if (parsed && parsed.access && parsed.refresh) return parsed as Tokens
    return null
  } catch {
    return null
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [tokens, setTokens] = useState<Tokens | null>(() => readInitialTokens())
  const [user, setUser] = useState<AuthUser | null>(() =>
    tokens?.access ? decodeJwt(tokens.access) : null
  )

  useEffect(() => {
    if (!tokens?.access) {
      setUser(null)
      return
    }
    if (!isExpired(tokens.access)) {
      setUser(decodeJwt(tokens.access))
      return
    }
    // access expired — attempt refresh once; on failure clear session
    let cancelled = false
    ;(async () => {
      try {
        const res = await fetch('/api/token/refresh', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ refresh: tokens.refresh }),
        })
        if (!res.ok) throw new Error(`refresh HTTP ${res.status}`)
        const data = await res.json()
        if (cancelled) return
        const next: Tokens = {
          access: data.access,
          refresh: data.refresh ?? tokens.refresh,
        }
        localStorage.setItem('authTokens', JSON.stringify(next))
        setTokens(next)
        setUser(decodeJwt(next.access))
      } catch {
        if (cancelled) return
        localStorage.removeItem('authTokens')
        setTokens(null)
        setUser(null)
      }
    })()
    return () => {
      cancelled = true
    }
  }, [tokens?.access, tokens?.refresh])

  const signOut = () => {
    localStorage.removeItem('authTokens')
    setTokens(null)
    setUser(null)
  }

  return (
    <AuthContext.Provider
      value={{ tokens, user, signOut, isAuthenticated: !!user }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}

// Build a dashboard sign-in URL that will bounce the user back to this
// landing page with tokens in the fragment after successful sign-in.
export function signInHref(dashboardOrigin = 'https://dashboard.afrikajournals.org') {
  const ret =
    typeof window !== 'undefined'
      ? window.location.origin + window.location.pathname + window.location.search
      : ''
  return `${dashboardOrigin}/sign-in?return=${encodeURIComponent(ret)}`
}
